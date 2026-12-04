"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { expertise, type ExpertiseItem } from "@/data/expertise";
import { useFinePointer } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/cn";
import SectionHeading from "@/components/ui/SectionHeading";

function Glyph({ id }: { id: ExpertiseItem["id"] }) {
  const size = "h-24 w-24 sm:h-28 sm:w-28";
  const t = "svg-origin transition-transform duration-700 ease-out";

  switch (id) {
    case "graphic":
      return (
        <svg viewBox="0 0 120 120" className={size} fill="none" aria-hidden>
          <circle cx="46" cy="52" r="26" strokeWidth="2" className={cn(t, "stroke-accent group-hover:translate-x-3")} />
          <rect x="52" y="44" width="48" height="48" strokeWidth="2" className={cn(t, "stroke-fg group-hover:rotate-45")} />
          <path d="M24 100 L44 70 L64 100 Z" className={cn(t, "fill-accent/70 group-hover:-translate-y-3")} />
        </svg>
      );
    case "uiux":
      return (
        <svg viewBox="0 0 120 120" className={size} fill="none" aria-hidden>
          <rect x="14" y="20" width="92" height="80" rx="6" strokeWidth="2" className="stroke-fg" />
          <path d="M14 40H106" strokeWidth="2" className="stroke-fg" />
          <rect x="26" y="52" width="40" height="6" rx="3" className={cn(t, "fill-accent origin-left group-hover:scale-x-[1.6]")} />
          <rect x="26" y="66" width="28" height="6" rx="3" className={cn(t, "fill-muted/60 origin-left group-hover:scale-x-[1.9]")} />
          <path d="M78 66 L78 92 L85 85 L91 97 L96 94 L90 83 L99 82 Z" className={cn(t, "fill-glow group-hover:-translate-x-4 group-hover:-translate-y-3")} />
        </svg>
      );
    case "frontend":
      return (
        <svg viewBox="0 0 120 120" className={size} fill="none" aria-hidden strokeLinecap="round" strokeLinejoin="round">
          <path d="M44 38 L22 60 L44 82" strokeWidth="5" className={cn(t, "stroke-accent group-hover:-translate-x-3")} />
          <path d="M76 38 L98 60 L76 82" strokeWidth="5" className={cn(t, "stroke-accent group-hover:translate-x-3")} />
          <path d="M66 30 L54 90" strokeWidth="4" className={cn(t, "stroke-fg group-hover:rotate-12")} />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 120 120" className={size} fill="none" aria-hidden>
          <ellipse cx="60" cy="60" rx="48" ry="20" strokeWidth="2" className="svg-origin -rotate-[25deg] stroke-fg/50" />
          <g className={cn(t, "group-hover:rotate-[200deg]")}>
            <circle cx="60" cy="60" r="14" className="fill-accent" />
            <circle cx="104" cy="60" r="5" className="fill-glow" />
          </g>
        </svg>
      );
  }
}

function Card({ item, index }: { item: ExpertiseItem; index: number }) {
  const ref = useRef<HTMLElement>(null);
  const fine = useFinePointer();
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 160, damping: 16 });
  const sry = useSpring(ry, { stiffness: 160, damping: 16 });

  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || !fine) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    ry.set((px - 0.5) * 10);
    rx.set(-(py - 0.5) * 10);
    el.style.setProperty("--mx", `${px * 100}%`);
    el.style.setProperty("--my", `${py * 100}%`);
  };
  const onLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.article
      ref={ref}
      tabIndex={0}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{ rotateX: srx, rotateY: sry, transformPerspective: 900 }}
      className={cn(
        "group relative overflow-hidden border border-line bg-panel/60 p-7 outline-offset-4 transition-colors duration-500 hover:border-accent/60 focus-visible:border-accent sm:p-9",
        index % 2 === 1 && "md:translate-y-14",
      )}
    >
      {/* Lumière émeraude qui suit le pointeur */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-within:opacity-100"
        style={{
          background:
            "radial-gradient(420px circle at var(--mx, 50%) var(--my, 40%), color-mix(in srgb, var(--c-accent) 26%, transparent), transparent 62%)",
        }}
      />

      <div className="relative flex items-start justify-between gap-6">
        <h3 className="font-display text-3xl font-bold leading-tight sm:text-4xl">
          <span className="mr-3 font-tech text-base font-normal text-accent">{String(index + 1).padStart(2, "0")}</span>
          {item.title}
        </h3>
        <Glyph id={item.id} />
      </div>

      <ul className="relative mt-8 grid gap-x-6 gap-y-2 text-muted sm:grid-cols-2">
        {item.items.map((it) => (
          <li key={it} className="flex items-center gap-3">
            <span aria-hidden className="h-px w-3 bg-accent" />
            {it}
          </li>
        ))}
      </ul>

      {/* Description : visible au survol / focus sur ordinateur, toujours visible sur tactile */}
      <div className="relative grid transition-[grid-template-rows,margin] duration-500 [@media(hover:hover)]:mt-0 [@media(hover:hover)]:grid-rows-[0fr] group-hover:mt-8 group-hover:grid-rows-[1fr] group-focus-within:mt-8 group-focus-within:grid-rows-[1fr] mt-8 grid-rows-[1fr]">
        <div className="overflow-hidden">
          <p className="border-t border-line pt-5 leading-relaxed text-fg">{item.description}</p>
        </div>
      </div>
    </motion.article>
  );
}

export default function Expertise() {
  return (
    <section id="expertise" className="section-y relative border-t border-line">
      <div className="container-x">
        <SectionHeading title="WHAT I BRING TO THE TABLE." />
        <div className="mt-16 grid gap-6 pb-14 md:mt-20 md:grid-cols-2 md:gap-8 [perspective:1200px]">
          {expertise.map((item, i) => (
            <Card key={item.id} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
