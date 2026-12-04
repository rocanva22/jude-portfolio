"use client";

import Image from "next/image";
import { useId } from "react";
import type { CoverVariant } from "@/data/projects";

type Props = {
  variant: CoverVariant;
  title: string;
  image?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
};

// Couvertures génératives : une composition différente selon la nature du projet.
// Elles servent d'emplacement tant qu'aucune vraie image n'est fournie (champ "image" dans projects.ts).
export default function ProjectCover({ variant, title, image, sizes, priority, className }: Props) {
  const uid = useId().replace(/:/g, "");

  if (image) {
    return (
      <div className={`relative h-full w-full ${className ?? ""}`}>
        <Image src={image} alt={title} fill sizes={sizes ?? "(min-width: 768px) 50vw, 100vw"} priority={priority} className="object-cover" />
      </div>
    );
  }

  const common = {
    viewBox: "0 0 800 600",
    preserveAspectRatio: "xMidYMid slice" as const,
    className: `h-full w-full ${className ?? ""}`,
    role: "img" as const,
    "aria-label": `${title} — visuel provisoire`,
  };

  switch (variant) {
    case "web":
      return (
        <svg {...common}>
          <defs>
            <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" style={{ stopColor: "var(--c-panel)" }} />
              <stop offset="1" style={{ stopColor: "var(--c-base)" }} />
            </linearGradient>
          </defs>
          <rect width="800" height="600" fill={`url(#${uid}-bg)`} />
          <circle cx="640" cy="120" r="180" className="fill-accent" opacity="0.18" />
          <g transform="translate(110 90)">
            <rect width="580" height="420" rx="14" className="fill-base" stroke="var(--c-line)" />
            <rect width="580" height="38" rx="14" className="fill-panel" />
            <circle cx="22" cy="19" r="5" className="fill-muted" opacity="0.5" />
            <circle cx="40" cy="19" r="5" className="fill-muted" opacity="0.5" />
            <circle cx="58" cy="19" r="5" className="fill-muted" opacity="0.5" />
            <rect x="40" y="82" width="300" height="20" rx="4" className="fill-fg" />
            <rect x="40" y="114" width="220" height="20" rx="4" className="fill-fg" opacity="0.7" />
            <rect x="40" y="156" width="260" height="8" rx="4" className="fill-muted" opacity="0.5" />
            <rect x="40" y="174" width="210" height="8" rx="4" className="fill-muted" opacity="0.5" />
            <rect x="40" y="206" width="120" height="34" rx="17" className="fill-accent" />
            <rect x="380" y="76" width="160" height="164" rx="10" className="fill-panel" />
            <circle cx="460" cy="158" r="44" className="fill-accent" opacity="0.5" />
            <rect x="40" y="280" width="150" height="100" rx="8" className="fill-panel" />
            <rect x="215" y="280" width="150" height="100" rx="8" className="fill-panel" />
            <rect x="390" y="280" width="150" height="100" rx="8" className="fill-panel" />
          </g>
        </svg>
      );

    case "brand":
      return (
        <svg {...common}>
          <defs>
            <radialGradient id={`${uid}-g`} cx="0.5" cy="0.45" r="0.7">
              <stop offset="0" style={{ stopColor: "var(--c-accent)", stopOpacity: 0.55 }} />
              <stop offset="1" style={{ stopColor: "var(--c-base)", stopOpacity: 1 }} />
            </radialGradient>
          </defs>
          <rect width="800" height="600" fill={`url(#${uid}-g)`} />
          <g fill="none" stroke="var(--c-fg)" strokeOpacity="0.28">
            <circle cx="400" cy="300" r="90" />
            <circle cx="400" cy="300" r="150" />
            <circle cx="400" cy="300" r="215" />
            <circle cx="400" cy="300" r="290" />
          </g>
          <text
            x="400"
            y="318"
            textAnchor="middle"
            fontSize="74"
            fontWeight="300"
            className="fill-fg"
            style={{ fontFamily: "var(--font-space)", letterSpacing: "-0.02em" }}
          >
            Caresse
          </text>
          <text
            x="400"
            y="385"
            textAnchor="middle"
            fontSize="74"
            fontWeight="700"
            className="fill-fg"
            style={{ fontFamily: "var(--font-space)", letterSpacing: "-0.02em" }}
          >
            Care
          </text>
        </svg>
      );

    case "poster":
      return (
        <svg {...common}>
          <rect width="800" height="600" className="fill-panel" />
          <defs>
            <pattern id={`${uid}-dots`} width="16" height="16" patternUnits="userSpaceOnUse">
              <circle cx="8" cy="8" r="2.4" className="fill-accent" opacity="0.7" />
            </pattern>
          </defs>
          <g transform="rotate(-8 400 300)">
            <rect x="120" y="70" width="230" height="340" rx="4" className="fill-base" />
            <rect x="120" y="70" width="230" height="170" fill={`url(#${uid}-dots)`} />
            <rect x="140" y="270" width="150" height="16" className="fill-fg" />
            <rect x="140" y="298" width="110" height="10" className="fill-muted" opacity="0.6" />
          </g>
          <g transform="rotate(5 400 300)">
            <rect x="330" y="120" width="250" height="370" rx="4" className="fill-accent" />
            <circle cx="455" cy="260" r="76" className="fill-base" opacity="0.9" />
            <rect x="360" y="380" width="170" height="20" className="fill-base" />
            <rect x="360" y="412" width="120" height="10" className="fill-base" opacity="0.6" />
          </g>
          <g transform="rotate(-2 400 300)">
            <rect x="560" y="60" width="140" height="210" rx="4" className="fill-fg" opacity="0.92" />
            <rect x="578" y="200" width="90" height="10" className="fill-base" />
          </g>
        </svg>
      );

    case "portfolio":
      return (
        <svg {...common}>
          <defs>
            <radialGradient id={`${uid}-orb`} cx="0.35" cy="0.3" r="0.8">
              <stop offset="0" style={{ stopColor: "#ffffff", stopOpacity: 0.7 }} />
              <stop offset="0.35" style={{ stopColor: "var(--c-glow)", stopOpacity: 0.85 }} />
              <stop offset="1" style={{ stopColor: "var(--c-accent)", stopOpacity: 0.25 }} />
            </radialGradient>
          </defs>
          <rect width="800" height="600" className="fill-base" />
          <g stroke="var(--c-line)" fill="none">
            {Array.from({ length: 9 }).map((_, i) => (
              <path key={i} d={`M${i * 100} 0V600`} />
            ))}
            {Array.from({ length: 7 }).map((_, i) => (
              <path key={i} d={`M0 ${i * 100}H800`} />
            ))}
          </g>
          <circle cx="400" cy="300" r="190" fill={`url(#${uid}-orb)`} />
          <circle cx="400" cy="300" r="250" fill="none" stroke="var(--c-glow)" strokeOpacity="0.4" strokeDasharray="4 10" />
          <text
            x="400"
            y="350"
            textAnchor="middle"
            fontSize="170"
            fontWeight="700"
            className="fill-base"
            style={{ fontFamily: "var(--font-space)" }}
          >
            J.
          </text>
        </svg>
      );

    case "ui":
      return (
        <svg {...common}>
          <rect width="800" height="600" className="fill-panel" />
          <g transform="translate(70 80)">
            <rect width="470" height="360" rx="12" className="fill-base" stroke="var(--c-line)" />
            <rect width="90" height="360" rx="12" className="fill-panel" />
            <rect x="24" y="110" width="42" height="42" rx="8" className="fill-accent" opacity="0.2" />
            <path d="M45 118v26M32 131h26" stroke="var(--c-glow)" strokeWidth="5" strokeLinecap="round" />
            <rect x="24" y="170" width="42" height="8" rx="4" className="fill-muted" opacity="0.4" />
            <rect x="24" y="190" width="42" height="8" rx="4" className="fill-muted" opacity="0.4" />
            <rect x="120" y="28" width="150" height="14" rx="4" className="fill-fg" />
            <rect x="120" y="70" width="100" height="70" rx="8" className="fill-panel" />
            <rect x="232" y="70" width="100" height="70" rx="8" className="fill-panel" />
            <rect x="344" y="70" width="100" height="70" rx="8" className="fill-accent" opacity="0.85" />
            <rect x="120" y="164" width="324" height="170" rx="8" className="fill-panel" />
            <polyline
              points="136,300 190,256 240,278 300,210 360,236 428,184"
              fill="none"
              stroke="var(--c-glow)"
              strokeWidth="4"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          </g>
          <g transform="translate(570 150)">
            <rect width="170" height="340" rx="26" className="fill-base" stroke="var(--c-line)" strokeWidth="2" />
            <rect x="56" y="14" width="58" height="8" rx="4" className="fill-panel" />
            <rect x="20" y="52" width="130" height="14" rx="4" className="fill-fg" />
            <rect x="20" y="88" width="130" height="60" rx="10" className="fill-panel" />
            <rect x="20" y="160" width="130" height="60" rx="10" className="fill-accent" opacity="0.85" />
            <rect x="20" y="232" width="130" height="60" rx="10" className="fill-panel" />
          </g>
        </svg>
      );

    case "collage":
    default:
      return (
        <svg {...common}>
          <rect width="800" height="600" className="fill-base" />
          <g className="svg-origin">
            <rect x="90" y="110" width="250" height="250" className="fill-accent" transform="rotate(-10 215 235)" />
            <circle cx="470" cy="190" r="120" className="fill-panel" />
            <circle cx="470" cy="190" r="120" fill="none" stroke="var(--c-glow)" strokeOpacity="0.6" />
            <rect x="300" y="300" width="320" height="170" className="fill-fg" opacity="0.92" transform="rotate(6 460 385)" />
            <g className="fill-base" transform="rotate(6 460 385)">
              <rect x="326" y="332" width="170" height="14" />
              <rect x="326" y="358" width="120" height="8" opacity="0.6" />
            </g>
            <path d="M120 440 L260 400 L220 530 Z" className="fill-glow" opacity="0.85" />
            {Array.from({ length: 6 }).map((_, i) => (
              <rect key={i} x={640 + i * 18} y="90" width="8" height="140" className="fill-muted" opacity={0.15 + i * 0.1} />
            ))}
          </g>
        </svg>
      );
  }
}
