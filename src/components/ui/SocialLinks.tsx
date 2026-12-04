import { ArrowUpRight } from "lucide-react";
import { site } from "@/data/site";
import { cn } from "@/lib/cn";

// Les liens non renseignés dans src/data/site.ts s'affichent en retrait et ne sont pas cliquables.
export default function SocialLinks({
  className,
  itemClassName,
  includeEmail = false,
}: {
  className?: string;
  itemClassName?: string;
  includeEmail?: boolean;
}) {
  const items = [
    ...(includeEmail
      ? [{ key: "email", label: "E-mail", href: site.email ? `mailto:${site.email}` : "" }]
      : []),
    ...site.socials,
  ];

  return (
    <ul className={className}>
      {items.map((s) => (
        <li key={s.key}>
          {s.href ? (
            <a
              href={s.href}
              target={s.href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noopener noreferrer"
              className={cn(
                "group inline-flex items-center gap-2 font-tech text-sm text-fg transition-colors hover:text-glow",
                itemClassName,
              )}
            >
              {s.label}
              <ArrowUpRight
                size={15}
                aria-hidden
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          ) : (
            <span
              className={cn("inline-flex items-center gap-2 font-tech text-sm text-muted/50", itemClassName)}
              title="Lien à renseigner dans src/data/site.ts"
            >
              {s.label}
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}
