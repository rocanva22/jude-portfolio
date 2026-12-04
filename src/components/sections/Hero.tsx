"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { site } from "@/data/site";
import { useReady } from "@/components/layout/ReadyContext";
import { useMediaQuery, usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import Button from "@/components/ui/Button";

const EmeraldScene = dynamic(() => import("@/components/3d/EmeraldScene"), { ssr: false });

const ease = [0.22, 1, 0.36, 1] as const;

function Line({
  children,
  delay = 0,
  ready,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  ready: boolean;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <span className={`block overflow-hidden pb-[0.08em] ${className}`}>
      <motion.span
        className="block"
        initial={{ y: "110%" }}
        animate={{ y: ready ? 0 : "110%" }}
        transition={reduce ? { duration: 0 } : { duration: 0.95, delay, ease }}
      >
        {children}
      </motion.span>
    </span>
  );
}

function fade(ready: boolean, delay: number, reduce: boolean | null) {
  return {
    initial: { opacity: 0, y: 16 },
    animate: { opacity: ready ? 1 : 0, y: ready ? 0 : 16 },
    transition: reduce ? { duration: 0 } : { duration: 0.8, delay, ease },
  };
}

export default function Hero() {
  const { ready } = useReady();
  const root = useRef<HTMLElement>(null);
  const reduce = usePrefersReducedMotion();
  const reduceMotion = useReducedMotion();
  const small = useMediaQuery("(max-width: 767px)");
  const [webgl, setWebgl] = useState(false);

  useEffect(() => {
    try {
      const c = document.createElement("canvas");
      const gl = (c.getContext("webgl2") || c.getContext("webgl")) as WebGLRenderingContext | null;
      setWebgl(!!gl);
      gl?.getExtension("WEBGL_lose_context")?.loseContext();
    } catch {
      setWebgl(false);
    }
  }, []);

  // Parallaxe des formes flottantes (GSAP ScrollTrigger)
  useEffect(() => {
    if (reduce) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-speed]").forEach((el) => {
        const speed = Number(el.dataset.speed ?? 0);
        gsap.to(el, {
          yPercent: speed * -60,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
      });
    }, root);
    return () => ctx.revert();
  }, [reduce]);

  const show3d = ready && webgl && !reduce;
  const isSvg = site.portrait.src.endsWith(".svg");

  return (
    <section id="home" ref={root} className="relative isolate min-h-[100svh] overflow-hidden">
      {/* Fond : grille + halo émeraude */}
      <div aria-hidden className="grid-lines pointer-events-none absolute inset-0 -z-10" />
      <div
        aria-hidden
        className="glow-blob pointer-events-none absolute -right-48 top-0 -z-10 h-[44rem] w-[44rem] opacity-60"
      />

      {/* Formes géométriques flottantes */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div data-speed="0.6" className="absolute left-[46%] top-[16%] hidden md:block">
          <div className="anim-float h-24 w-24 rounded-full border border-accent/60" />
        </div>
        <div data-speed="-0.5" className="absolute right-[5%] top-[30%]">
          <div className="anim-float h-12 w-12 rotate-12 border border-fg/30 md:h-16 md:w-16" style={{ animationDelay: "-2s" }} />
        </div>
        <div data-speed="0.9" className="absolute bottom-[26%] left-[6%] hidden sm:block">
          <div
            className="anim-float h-10 w-10 bg-accent/70"
            style={{ clipPath: "polygon(50% 0, 100% 100%, 0 100%)", animationDelay: "-4s" }}
          />
        </div>
        <div data-speed="0.3" className="absolute right-[38%] top-[62%] hidden md:block">
          <div className="anim-float h-3 w-3 rounded-full bg-glow shadow-[0_0_20px_var(--c-glow)]" style={{ animationDelay: "-1s" }} />
        </div>
      </div>

      <div className="container-x relative flex min-h-[100svh] flex-col pt-28 md:pt-32">
        <div className="grid flex-1 items-center gap-14 pb-12 lg:grid-cols-12 lg:gap-8">
          {/* Colonne texte */}
          <div className="lg:col-span-7">
            <motion.p
              {...fade(ready, 0, reduceMotion)}
              className="inline-flex items-center gap-3 rounded-full border border-line px-4 py-2 font-tech text-xs text-muted sm:text-sm"
            >
              <span className="anim-pulse-dot block h-2 w-2 rounded-full bg-glow" aria-hidden />
              AVAILABLE FOR SELECT PROJECTS
            </motion.p>

            <h1 className="mt-8 font-display tracking-tight">
              <Line ready={ready} delay={0.1} className="text-[clamp(1.5rem,4vw,3rem)] font-light leading-none">
                HELLO, I&apos;M
              </Line>
              <Line
                ready={ready}
                delay={0.2}
                className="-ml-[0.04em] text-[clamp(5.2rem,17vw,14rem)] font-bold leading-[0.85]"
              >
                JUDE.
              </Line>
              <Line
                ready={ready}
                delay={0.35}
                className="mt-4 text-[clamp(1.35rem,5.2vw,2.4rem)] font-medium leading-[1.1] text-muted lg:text-[clamp(1.6rem,3.1vw,3rem)]"
              >
                CREATIVE DESIGNER
              </Line>
              <Line
                ready={ready}
                delay={0.42}
                className="text-[clamp(1.35rem,5.2vw,2.4rem)] font-medium leading-[1.1] text-muted lg:text-[clamp(1.6rem,3.1vw,3rem)]"
              >
                &amp; FRONTEND DEVELOPER.
              </Line>
            </h1>

            <motion.p {...fade(ready, 0.6, reduceMotion)} className="mt-8 max-w-xl text-lg leading-relaxed text-muted">
              {site.intro}
            </motion.p>

            <motion.div {...fade(ready, 0.72, reduceMotion)} className="mt-10 flex flex-wrap items-center gap-4">
              <Button href="/#works">EXPLORE MY WORK</Button>
              <Button href="/#contact" variant="ghost" icon="none">
                LET&apos;S TALK
              </Button>
            </motion.div>
          </div>

          {/* Colonne visuelle */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: ready ? 1 : 0, scale: ready ? 1 : 0.96 }}
            transition={reduceMotion ? { duration: 0 } : { duration: 1.1, delay: 0.3, ease }}
            className="relative mx-auto w-full max-w-[24rem] sm:max-w-[26rem] lg:col-span-5 lg:max-w-none lg:pl-10"
          >
            <div className="relative mx-auto aspect-[4/5] w-full lg:max-w-[28rem]">
              <div aria-hidden className="absolute inset-0 translate-x-4 translate-y-4 border border-accent/50" />

              {/* Portrait — remplacez le fichier via src/data/site.ts */}
              <div
                className="absolute inset-0 overflow-hidden bg-panel"
                style={{ clipPath: "polygon(0 8%, 8% 0, 100% 0, 100% 92%, 92% 100%, 0 100%)" }}
              >
                <Image
                  src={site.portrait.src}
                  alt={site.portrait.alt}
                  fill
                  priority
                  unoptimized={isSvg}
                  sizes="(min-width: 1024px) 28rem, 90vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-base/60 via-transparent to-transparent" />
              </div>

              {/* Objet 3D en verre émeraude */}
              <div className="pointer-events-none absolute -bottom-12 -left-8 h-[58%] w-[72%] sm:-left-14 lg:-left-20">
                {show3d ? (
                  <EmeraldScene light={small} />
                ) : (
                  <div className="grid h-full w-full place-items-center">
                    <div className="orb-fallback anim-float aspect-square h-3/5" />
                  </div>
                )}
              </div>

              {/* Badge rotatif */}
              <div aria-hidden className="absolute -right-3 -top-8 h-24 w-24 sm:-right-8 sm:h-28 sm:w-28">
                <svg viewBox="0 0 120 120" className="anim-spin-slow h-full w-full">
                  <defs>
                    <path id="hero-circle" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
                  </defs>
                  <text fontSize="9" className="fill-fg" style={{ fontFamily: "var(--font-sora)", letterSpacing: "0.12em" }}>
                    <textPath href="#hero-circle">CREATIVE DEVELOPER • BENIN • WEST AFRICA •</textPath>
                  </text>
                </svg>
                <span className="absolute inset-0 grid place-items-center text-glow">
                  <ArrowDown size={22} />
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Barre basse */}
        <div className="grid grid-cols-2 items-end gap-x-6 gap-y-5 border-t border-line py-6 font-tech text-sm text-muted md:grid-cols-3">
          <div className="flex items-center gap-4">
            <span aria-hidden className="relative block h-12 w-px overflow-hidden bg-line">
              <span className="anim-scroll-line absolute inset-x-0 top-0 block h-1/2 bg-glow" />
            </span>
            Scroll to explore
          </div>
          <p className="order-3 col-span-2 md:order-2 md:col-span-1 md:text-center">{site.location}</p>
          <div className="order-2 flex items-center justify-end gap-4 md:order-3">
            <span aria-hidden className="flex h-5 items-end gap-1">
              {[0, 1, 2, 3].map((i) => (
                <span
                  key={i}
                  className="anim-bars block h-full w-[3px] rounded-full bg-accent"
                  style={{ animationDelay: `${i * 0.15}s` }}
                />
              ))}
            </span>
            Creative Developer
          </div>
        </div>
      </div>
    </section>
  );
}
