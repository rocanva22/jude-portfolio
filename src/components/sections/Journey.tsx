"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { timeline, type TimelineEntry } from "@/data/timeline";
import { cn } from "@/lib/cn";
import SectionHeading from "@/components/ui/SectionHeading";
import Placeholder from "@/components/ui/Placeholder";

function Missing({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block rounded-full bg-accent/15 px-2.5 py-0.5 font-tech text-xs text-glow">{children}</span>
  );
}

function Entry({ e, index }: { e: TimelineEntry; index: number }) {
  const left = index % 2 === 0;
  return (
    <li className="relative pl-12 md:grid md:grid-cols-2 md:gap-24 md:pl-0">
      <span
        aria-hidden
        className="absolute left-3 top-2 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-accent bg-base md:left-1/2"
      />
      <motion.div
        initial={{ opacity: 0.3 }}
        whileInView={{ opacity: 1 }}
        viewport={{ amount: 0.6 }}
        transition={{ duration: 0.5 }}
        className={cn(left ? "md:col-start-1 md:text-right" : "md:col-start-2")}
      >
        <p className="font-tech text-sm text-muted">{e.kind}</p>
        <p className="mt-2 font-tech text-sm text-glow">{e.period || <Missing>Période à renseigner</Missing>}</p>
        <h3 className="mt-3 font-display text-3xl font-bold leading-tight md:text-4xl">
          {e.organization || <span className="text-muted/60">Organisation</span>}
        </h3>
        <p className="mt-2 text-lg text-fg">{e.role || <Missing>Poste ou rôle à renseigner</Missing>}</p>
        <div className="mt-4 max-w-md md:inline-block md:text-left">
          {e.description ? (
            <p className="leading-relaxed text-muted">{e.description}</p>
          ) : (
            <Placeholder>Courte description de cette étape.</Placeholder>
          )}
        </div>
      </motion.div>
    </li>
  );
}

export default function Journey() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <section id="journey" className="section-y relative border-t border-line">
      <div className="container-x">
        <SectionHeading title="THE JOURNEY SO FAR." />

        <div ref={ref} className="relative mt-20 md:mt-28">
          <div aria-hidden className="absolute left-3 top-0 h-full w-px bg-line md:left-1/2" />
          <motion.div
            aria-hidden
            style={{ scaleY }}
            className="absolute left-3 top-0 h-full w-px origin-top bg-accent shadow-[0_0_12px_var(--c-glow)] md:left-1/2"
          />
          <ol className="space-y-16 md:space-y-28">
            {timeline.map((e, i) => (
              <Entry key={e.id} e={e} index={i} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
