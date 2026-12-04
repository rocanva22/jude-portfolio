import { NextResponse } from "next/server";
import { validateContact } from "@/lib/validation";
import { allow } from "@/lib/rateLimit";

export const runtime = "nodejs";

const fail = (status: number, code: string, message: string, extra: Record<string, unknown> = {}) =>
  NextResponse.json({ ok: false, code, message, ...extra }, { status });

export async function POST(req: Request) {
  // Taille maximale raisonnable
  const raw = await req.text();
  if (raw.length > 10_000) return fail(413, "too_large", "Le message est trop volumineux.");

  let body: Record<string, unknown>;
  try {
    body = JSON.parse(raw);
  } catch {
    return fail(400, "bad_request", "Requête invalide.");
  }

  // 1) Champ piège : les robots le remplissent. On répond "ok" sans rien envoyer.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  // 2) Délai minimum entre l'affichage du formulaire et l'envoi
  const elapsed = Number(body.elapsed);
  if (!Number.isFinite(elapsed) || elapsed < 2500) {
    return fail(400, "too_fast", "Envoi trop rapide. Patientez quelques secondes puis réessayez.");
  }

  // 3) Limitation de fréquence par IP
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (!allow(ip)) {
    return fail(429, "rate_limited", "Trop de messages envoyés. Réessayez dans quelques minutes.");
  }

  // 4) Validation côté serveur
  const { ok, errors, values } = validateContact(body);
  if (!ok) return fail(422, "invalid", "Certains champs sont invalides.", { errors });

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>";

  const text = [
    `Nom : ${values.name}`,
    `E-mail : ${values.email}`,
    `Type de projet : ${values.projectType}`,
    `Budget indicatif : ${values.budget || "—"}`,
    "",
    values.message,
  ].join("\n");

  // Envoi non configuré
  if (!key || !to) {
    if (process.env.NODE_ENV !== "production") {
      console.log("[contact] Envoi non configuré — message reçu en local :\n" + text);
      return NextResponse.json({ ok: true });
    }
    return fail(
      501,
      "not_configured",
      "L'envoi par formulaire n'est pas encore activé. Contactez-moi directement par e-mail.",
    );
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: values.email,
        subject: `Nouveau message du portfolio — ${values.name.replace(/[\r\n]+/g, " ")}`,
        text,
      }),
    });
    if (!res.ok) {
      console.error("[contact] Resend error", res.status, await res.text());
      return fail(502, "send_failed", "Le message n'a pas pu être envoyé. Réessayez dans un instant.");
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[contact] network error", err);
    return fail(502, "send_failed", "Le message n'a pas pu être envoyé. Réessayez dans un instant.");
  }
}
