"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { site } from "@/data/site";
import { useReady } from "./ReadyContext";

const KEY = "jude-intro-seen";

export default function Preloader() {
  const { setReady } = useReady();
  const root = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const html = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seen = false;
    try {
      seen = sessionStorage.getItem(KEY) === "1";
    } catch {}

    if (seen || reduce) {
      setVisible(false);
      setReady(true);
      return;
    }

    html.classList.add("is-loading");
    window.__lenis?.stop();

    const finish = () => {
      try {
        sessionStorage.setItem(KEY, "1");
      } catch {}
      html.classList.remove("is-loading");
      window.__lenis?.start();
      setReady(true);
      setVisible(false);
    };

    const ctx = gsap.context(() => {
      gsap
        .timeline({ onComplete: finish })
        .fromTo(".pl-letter", { yPercent: 115 }, { yPercent: 0, duration: 0.6, stagger: 0.07, ease: "power4.out" })
        .fromTo(".pl-line", { scaleX: 0 }, { scaleX: 1, duration: 0.7, ease: "power3.inOut" }, "-=0.15")
        .fromTo(".pl-sign", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" }, "-=0.3")
        .to({}, { duration: 0.25 })
        .to(root.current, { yPercent: -100, duration: 0.7, ease: "power4.inOut" });
    }, root);

    return () => {
      ctx.revert();
      html.classList.remove("is-loading");
    };
  }, [setReady]);

  if (!visible) return null;

  return (
    <div
      ref={root}
      className="preloader fixed inset-0 z-[100] flex flex-col items-center justify-center bg-base"
      role="status"
      aria-label="Chargement"
    >
      <div className="relative flex w-full flex-col items-center">
        <div className="flex overflow-hidden px-4 pb-[0.12em] font-display text-[26vw] font-bold leading-[0.9] tracking-tight sm:text-[18vw] lg:text-[13vw]">
          {site.name.split("").map((l, i) => (
            <span key={i} className="pl-letter inline-block" style={{ transform: "translateY(115%)" }}>
              {l}
            </span>
          ))}
        </div>

        <div
          className="pl-line absolute left-0 right-0 top-1/2 h-px origin-left bg-accent shadow-[0_0_18px_var(--c-glow)]"
          style={{ transform: "scaleX(0)" }}
        />

        <p
          className="pl-sign mt-8 px-6 text-center font-tech text-sm text-muted sm:text-base"
          style={{ opacity: 0 }}
        >
          {site.title}
        </p>
      </div>
    </div>
  );
}
