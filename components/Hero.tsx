"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { asset, hero, site } from "@/lib/site";
import { WordReveal } from "./motion";
import { ButtonLink } from "./ui";

const ROUTE = "M40 300 C 110 250, 120 170, 200 180 S 300 260, 350 190 S 400 80, 470 70";

/** Ilustración de producto: consola de rastreo con ruta animada sobre la imagen original del sitio. */
function TrackingConsole() {
  const reduce = useReducedMotion();
  const svgRef = useRef<SVGSVGElement>(null);
  // SMIL no obedece a prefers-reduced-motion vía CSS: se pausa aquí (tras hidratar, sin desajustes SSR)
  useEffect(() => {
    if (reduce) svgRef.current?.pauseAnimations();
    else svgRef.current?.unpauseAnimations();
  }, [reduce]);
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[560px]">
      {/* radar */}
      <div className="absolute inset-[-6%] rounded-full border border-white/[0.06]" aria-hidden>
        <div className="absolute inset-[12%] rounded-full border border-white/[0.06]" />
        <div className="absolute inset-[26%] rounded-full border border-white/[0.06]" />
        <div className="animate-radar absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,transparent_0deg,rgb(230_48_32/0.22)_50deg,transparent_70deg)]" />
      </div>

      <div className="absolute inset-[7%] overflow-hidden rounded-[2rem] border border-white/10 bg-ink-850 shadow-[0_40px_120px_-30px_rgb(0_0_0/0.9)]">
        <img src={asset("/images/hero.webp")} alt="Conductor usando la app, buses y camiones en ruta y centro de monitoreo GPS" width={1080} height={1080} className="size-full object-cover opacity-80" fetchPriority="high" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950/90 via-ink-950/20 to-ink-950/40" />
        <svg ref={svgRef} viewBox="0 0 500 500" className="absolute inset-0 size-full" aria-hidden>
          <path d={ROUTE} fill="none" stroke="rgb(255 255 255 / 0.15)" strokeWidth="10" strokeLinecap="round" />
          <motion.path
            d={ROUTE}
            fill="none"
            stroke="var(--color-signal)"
            strokeWidth="3.5"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2.2, ease: "easeInOut", delay: 0.6 }}
          />
          <path d={ROUTE} fill="none" stroke="rgb(255 255 255 / 0.55)" strokeWidth="1.5" strokeDasharray="4 16" className="animate-dash" />
          <circle cx="40" cy="300" r="7" fill="var(--color-route)" />
          <g>
            <circle r="14" fill="rgb(230 48 32 / 0.25)" />
            <circle r="6.5" fill="#fff" stroke="var(--color-signal)" strokeWidth="3" />
            <animateMotion dur="9s" repeatCount="indefinite" path={ROUTE} rotate="auto" />
          </g>
          <g transform="translate(470 70)">
            <circle r="18" fill="rgb(230 48 32 / 0.2)">
              <animate attributeName="r" values="10;24;10" dur="2.4s" repeatCount="indefinite" />
            </circle>
            <circle r="8" fill="var(--color-signal)" />
          </g>
        </svg>
        <div className="absolute inset-x-5 bottom-5 flex items-center justify-between font-mono text-[0.68rem] text-white/80">
          <span className="inline-flex items-center gap-2">
            <span className="relative flex size-2">
              <span className="absolute inset-0 animate-ping-slow rounded-full bg-emerald-400" />
              <span className="relative size-2 rounded-full bg-emerald-400" />
            </span>
            EN LÍNEA
          </span>
          <span className="hidden sm:inline">{site.contact.coords}</span>
        </div>
      </div>

      {/* chips flotantes */}
      <div className="animate-float absolute -left-8 top-[16%] hidden sm:block">
        <div className="card flex items-center gap-3 !rounded-2xl px-4 py-3 shadow-2xl">
          <span className="size-2.5 rounded-full bg-route shadow-[0_0_12px_var(--color-route)]" aria-hidden />
          <div>
            <p className="text-sm font-semibold">Señal satelital</p>
            <p className="font-mono text-[0.68rem] text-muted">Monitoreo 24/7</p>
          </div>
        </div>
      </div>
      <div className="animate-float absolute -right-6 top-[46%] hidden [animation-delay:-3s] sm:block">
        <div className="card flex items-center gap-3 !rounded-2xl px-4 py-3 shadow-2xl">
          <span className="size-2.5 rounded-full bg-signal shadow-[0_0_12px_var(--color-signal)]" aria-hidden />
          <div>
            <p className="text-sm font-semibold">Geocercas</p>
            <p className="font-mono text-[0.68rem] text-muted">Alertas automáticas</p>
          </div>
        </div>
      </div>
      <div className="animate-float absolute -bottom-[3%] left-[12%] [animation-delay:-5s]">
        <div className="card flex items-center gap-2.5 !rounded-full px-4 py-2.5 shadow-2xl">
          <p className="font-mono text-[0.7rem] text-fg/90">Histórico de rutas y eventos</p>
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yVisual = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 120]);
  const yText = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 60]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, reduce ? 1 : 0.2]);

  return (
    <section ref={ref} className="relative overflow-hidden pt-header">
      <div className="grid-bg fade-mask pointer-events-none absolute inset-0" aria-hidden />
      <div className="pointer-events-none absolute -left-48 -top-24 size-[40rem] rounded-full bg-signal/20 blur-[140px]" aria-hidden />
      <div className="pointer-events-none absolute -right-40 top-40 size-[34rem] rounded-full bg-navy/30 blur-[140px]" aria-hidden />

      <div className="container-x relative grid min-h-[calc(100svh-108px)] items-center gap-14 py-14 lg:grid-cols-[1.05fr_1fr] lg:py-20">
        <motion.div style={{ y: yText, opacity: fade }}>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 font-mono text-[0.72rem] tracking-wide text-fg/90"
          >
            <span className="relative flex size-2">
              <span className="absolute inset-0 animate-ping-slow rounded-full bg-signal" />
              <span className="relative size-2 rounded-full bg-signal" />
            </span>
            {hero.eyebrow}
          </motion.p>

          <h1 className="mt-7 text-[clamp(2.7rem,6.4vw,5.4rem)] font-semibold leading-[1.0]">
            <WordReveal text={hero.titleLead} delay={0.15} />
            <span className="relative inline-block text-signal">
              <WordReveal text={hero.titleAccent} delay={0.45} />
              <svg viewBox="0 0 300 16" className="absolute -bottom-2 left-0 w-[95%]" aria-hidden preserveAspectRatio="none">
                <motion.path
                  d="M2 11 C 80 2, 180 2, 298 9"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1, delay: 1, ease: "easeOut" }}
                />
              </svg>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mt-8 max-w-xl text-lg leading-relaxed text-muted sm:text-xl"
          >
            {hero.text}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.85 }}
            className="mt-10 flex flex-wrap gap-3"
          >
            <ButtonLink href={hero.primary.href}>{hero.primary.label}</ButtonLink>
            <ButtonLink href={hero.secondary.href} variant="ghost">
              {hero.secondary.label}
            </ButtonLink>
          </motion.div>
        </motion.div>

        <motion.div
          style={{ y: yVisual }}
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="px-4 sm:px-8 lg:px-0"
        >
          <TrackingConsole />
        </motion.div>
      </div>
    </section>
  );
}
