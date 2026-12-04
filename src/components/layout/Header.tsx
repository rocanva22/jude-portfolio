"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navLinks, site } from "@/data/site";
import { cn } from "@/lib/cn";
import ThemeToggle from "./ThemeToggle";
import Button from "@/components/ui/Button";
import SocialLinks from "@/components/ui/SocialLinks";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");

  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    setHidden(y > prev && y > 240 && !open);
  });

  // Section active (page d'accueil)
  useEffect(() => {
    if (pathname !== "/") return;
    const ids = navLinks.map((l) => l.href.replace("/#", ""));
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  // Verrouillage du scroll quand le menu mobile est ouvert + touche Echap
  useEffect(() => {
    if (open) {
      window.__lenis?.stop();
      document.documentElement.style.overflow = "hidden";
    } else {
      window.__lenis?.start();
      document.documentElement.style.overflow = "";
    }
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  useEffect(() => setOpen(false), [pathname]);

  const homeLink = pathname === "/" ? "#home" : "/";

  return (
    <>
      <motion.header
        animate={{ y: hidden ? "-110%" : 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
          scrolled ? "border-b border-line bg-base/80 backdrop-blur-md" : "border-b border-transparent",
        )}
      >
        <div className="container-x flex h-20 items-center justify-between">
          <a href={homeLink} className="font-display text-2xl font-bold tracking-tight" aria-label={`${site.name} — accueil`}>
            {site.name}
            <span className="text-accent">.</span>
          </a>

          <nav aria-label="Navigation principale" className="hidden items-center gap-9 md:flex">
            {navLinks.map((l) => {
              const id = l.href.replace("/#", "");
              const isActive = pathname === "/" && active === id;
              return (
                <a
                  key={l.href}
                  href={l.href}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "relative font-tech text-sm transition-colors hover:text-glow",
                    isActive ? "text-fg" : "text-muted",
                  )}
                >
                  {l.label}
                  <span
                    className={cn(
                      "absolute -bottom-1.5 left-0 h-px bg-accent transition-all duration-300",
                      isActive ? "w-full" : "w-0",
                    )}
                  />
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <div className="hidden md:block">
              <Button href="/#contact" magnetic={false} icon="none" className="min-h-11 px-5 py-2.5">
                Let&apos;s talk
              </Button>
            </div>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
              className="relative z-[95] grid h-11 w-11 place-items-center rounded-full border border-line md:hidden"
            >
              {open ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ clipPath: "circle(0% at calc(100% - 2.75rem) 2.5rem)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 2.75rem) 2.5rem)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 2.75rem) 2.5rem)" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[90] flex flex-col bg-base px-6 pb-8 pt-28 md:hidden"
          >
            <nav aria-label="Menu mobile" className="flex flex-1 flex-col justify-center gap-2">
              {navLinks.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.25 + i * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="py-2 font-display text-[clamp(2.4rem,12vw,4rem)] font-bold leading-none tracking-tight"
                >
                  {l.label}
                </motion.a>
              ))}
            </nav>
            <div className="border-t border-line pt-6">
              <p className="mb-4 font-tech text-sm text-muted">{site.location}</p>
              <SocialLinks className="flex flex-wrap gap-x-6 gap-y-3" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
