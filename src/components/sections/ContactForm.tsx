"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Check, ChevronDown } from "lucide-react";
import { PROJECT_TYPES, validateContact, type ContactErrors, type ContactValues } from "@/lib/validation";
import { site } from "@/data/site";
import Button from "@/components/ui/Button";

type Status = "idle" | "sending" | "success" | "error";

const empty: ContactValues = { name: "", email: "", projectType: "", budget: "", message: "" };

const control =
  "w-full border-0 border-b border-line bg-transparent py-3 text-lg text-fg placeholder:text-muted/40 transition-shadow focus:border-accent focus:shadow-[0_1px_0_0_var(--c-accent)] focus:outline-none";

function Field({
  id,
  label,
  optional,
  error,
  children,
}: {
  id: string;
  label: string;
  optional?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block font-tech text-sm text-muted">
        {label}
        {optional && <span className="ml-2 text-muted/60">(facultatif)</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-2 text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  );
}

export default function ContactForm() {
  const [values, setValues] = useState<ContactValues>(empty);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const mountedAt = useRef(0);

  useEffect(() => {
    mountedAt.current = Date.now();
  }, []);

  const set =
    (k: keyof ContactValues) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setValues((v) => ({ ...v, [k]: e.target.value }));
      if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
    };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;

    const result = validateContact(values);
    setErrors(result.errors);
    if (!result.ok) {
      const first = Object.keys(result.errors)[0];
      document.getElementById(`f-${first}`)?.focus();
      return;
    }

    setStatus("sending");
    setServerError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...result.values, website: honeypot, elapsed: Date.now() - mountedAt.current }),
      });
      const data = await res.json().catch(() => ({}));

      if (res.ok && data.ok) {
        setStatus("success");
        setValues(empty);
        return;
      }
      if (res.status === 422 && data.errors) {
        setErrors(data.errors);
        setStatus("idle");
        return;
      }
      setServerError(data.message ?? "Le message n'a pas pu être envoyé. Réessayez dans un instant.");
      setStatus("error");
    } catch {
      setServerError("Connexion impossible. Vérifiez votre réseau, puis réessayez.");
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <motion.div
        role="status"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex min-h-[26rem] flex-col items-start justify-center gap-6 border border-line p-8 sm:p-12"
      >
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.1 }}
          className="grid h-14 w-14 place-items-center rounded-full bg-accent text-on-accent"
        >
          <Check size={28} aria-hidden />
        </motion.span>
        <h3 className="font-display text-3xl font-bold sm:text-4xl">Message envoyé.</h3>
        <p className="max-w-md text-muted">Merci, votre message est bien arrivé. Je vous répondrai par e-mail.</p>
        <Button variant="ghost" icon="none" onClick={() => setStatus("idle")}>
          Envoyer un autre message
        </Button>
      </motion.div>
    );
  }

  const mailto = site.email
    ? `mailto:${site.email}?subject=${encodeURIComponent("Projet — " + (values.name || "Nouveau message"))}&body=${encodeURIComponent(values.message)}`
    : "";

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-8" aria-describedby={serverError ? "form-error" : undefined}>
      <div className="grid gap-8 sm:grid-cols-2">
        <Field id="f-name" label="Nom complet" error={errors.name}>
          <input
            id="f-name"
            name="name"
            autoComplete="name"
            value={values.name}
            onChange={set("name")}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "f-name-error" : undefined}
            className={control}
            placeholder="Votre nom"
          />
        </Field>
        <Field id="f-email" label="Adresse e-mail" error={errors.email}>
          <input
            id="f-email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={set("email")}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "f-email-error" : undefined}
            className={control}
            placeholder="nom@domaine.com"
          />
        </Field>
      </div>

      <div className="grid gap-8 sm:grid-cols-2">
        <Field id="f-projectType" label="Type de projet" error={errors.projectType}>
          <div className="relative">
            <select
              id="f-projectType"
              name="projectType"
              value={values.projectType}
              onChange={set("projectType")}
              aria-invalid={!!errors.projectType}
              aria-describedby={errors.projectType ? "f-projectType-error" : undefined}
              className={`${control} appearance-none pr-8 [&>option]:bg-panel [&>option]:text-fg`}
            >
              <option value="" disabled>
                Choisir…
              </option>
              {PROJECT_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
            <ChevronDown aria-hidden size={18} className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-muted" />
          </div>
        </Field>
        <Field id="f-budget" label="Budget indicatif" optional error={errors.budget}>
          <input
            id="f-budget"
            name="budget"
            value={values.budget}
            onChange={set("budget")}
            aria-invalid={!!errors.budget}
            aria-describedby={errors.budget ? "f-budget-error" : undefined}
            className={control}
            placeholder="Ex. 300 000 FCFA"
          />
        </Field>
      </div>

      <Field id="f-message" label="Description du projet" error={errors.message}>
        <textarea
          id="f-message"
          name="message"
          rows={5}
          value={values.message}
          onChange={set("message")}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "f-message-error" : undefined}
          className={`${control} resize-y`}
          placeholder="Contexte, objectifs, délais…"
        />
      </Field>

      {/* Champ piège anti-spam : invisible pour les humains */}
      <div aria-hidden className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label>
          Ne pas remplir
          <input tabIndex={-1} autoComplete="off" name="website" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
        </label>
      </div>

      {serverError && (
        <div id="form-error" role="alert" className="border border-danger/50 p-4 text-sm text-danger">
          {serverError}{" "}
          {mailto && (
            <a href={mailto} className="underline underline-offset-4">
              Écrire directement par e-mail
            </a>
          )}
        </div>
      )}

      <div>
        <Button type="submit" disabled={status === "sending"}>
          {status === "sending" ? "SENDING…" : "SEND MESSAGE"}
        </Button>
      </div>
    </form>
  );
}
