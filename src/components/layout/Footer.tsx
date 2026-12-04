import { navLinks, site } from "@/data/site";
import SocialLinks from "@/components/ui/SocialLinks";
import CurrentYear from "./CurrentYear";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line">
      <div className="container-x py-16 md:py-24">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="font-display text-[clamp(3.5rem,11vw,8rem)] font-bold leading-[0.85] tracking-tight">
              {site.name}
              <span className="text-accent">.</span>
            </p>
            <p className="mt-6 font-tech text-base text-fg">{site.title}</p>
            <p className="mt-2 font-tech text-sm text-muted">{site.signature.join(" ")}</p>
          </div>

          <nav aria-label="Navigation du pied de page" className="md:col-span-3">
            <p className="mb-5 font-tech text-sm text-muted">Navigation</p>
            <ul className="space-y-3">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="font-display text-xl transition-colors hover:text-glow">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <p className="mb-5 font-tech text-sm text-muted">Réseaux</p>
            <SocialLinks className="space-y-3" includeEmail />
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-line pt-6 font-tech text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CurrentYear /> {site.fullName}. Tous droits réservés.
          </p>
          <p>{site.location}</p>
        </div>
      </div>
    </footer>
  );
}
