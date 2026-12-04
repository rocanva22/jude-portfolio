"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FILTERS, projects, type Filter } from "@/data/projects";
import { cn } from "@/lib/cn";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectCover from "@/components/ui/ProjectCover";

export default function Works() {
  const [filter, setFilter] = useState<Filter>("All");
  const list = projects.filter((p) => filter === "All" || (p.categories as string[]).includes(filter));

  return (
    <section id="works" className="section-y relative border-t border-line">
      <div className="container-x">
        <SectionHeading title="SELECTED WORKS." subtitle="A COLLECTION OF IDEAS, DESIGNS & DIGITAL EXPERIENCES." />

        {/* Filtres */}
        <div role="group" aria-label="Filtrer les projets" className="mt-12 flex flex-wrap gap-3">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
              className={cn(
                "min-h-11 rounded-full border px-5 py-2 font-tech text-sm transition-colors duration-300",
                filter === f
                  ? "border-accent bg-accent text-on-accent"
                  : "border-line text-muted hover:border-accent hover:text-fg",
              )}
            >
              {f}
            </button>
          ))}
        </div>

        <motion.ul layout className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <motion.li
                key={p.slug}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className={cn(
                  "relative aspect-[4/5] md:aspect-auto md:h-[32rem]",
                  filter === "All" ? p.grid : "md:col-span-6",
                )}
              >
                <Link
                  href={`/projects/${p.slug}`}
                  className="group relative block h-full w-full overflow-hidden rounded-sm border border-line bg-panel"
                >
                  <div className="absolute inset-0 transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 group-focus-visible:scale-105">
                    <ProjectCover
                      variant={p.cover}
                      title={p.name}
                      image={p.image}
                      priority={i < 2}
                      sizes="(min-width: 768px) 58vw, 100vw"
                    />
                  </div>

                  <div className="absolute inset-0 bg-gradient-to-t from-base/90 via-base/10 to-transparent transition-opacity duration-500 [@media(hover:hover)]:opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100" />

                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 transition-all duration-500 sm:p-7 [@media(hover:hover)]:translate-y-4 [@media(hover:hover)]:opacity-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                    <div>
                      <h3 className="font-display text-xl font-bold leading-tight text-fg sm:text-2xl">{p.name}</h3>
                      <p className="mt-1 font-tech text-sm text-muted">{p.categoryLabel}</p>
                      <p className="font-tech text-sm text-muted/80">{p.year ?? "Année à renseigner"}</p>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-2 rounded-full bg-accent px-4 py-2.5 font-tech text-sm text-on-accent">
                      View Project
                      <ArrowUpRight size={16} aria-hidden />
                    </span>
                  </div>
                </Link>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  );
}
