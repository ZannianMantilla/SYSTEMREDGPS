"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { testimonials } from "@/lib/site";

const INTERVAL = 7000;

/** Carrusel de testimonios: autoavance con pausa al pasar el cursor/enfocar, flechas, teclado y deslizamiento. */
export function Testimonials() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const [paused, setPaused] = useState(false);
  const t = testimonials[index];

  const go = (next: number) => {
    setDir(next > index || (index === testimonials.length - 1 && next === 0) ? 1 : -1);
    setIndex((next + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    if (paused || reduce) return;
    const id = setTimeout(() => go(index + 1), INTERVAL);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, paused, reduce]);

  return (
    <div
      className="card overflow-hidden"
      role="region"
      aria-roledescription="carrusel"
      aria-label="Testimonios de clientes"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(index + 1);
        if (e.key === "ArrowLeft") go(index - 1);
      }}
    >
      <div className="grid lg:grid-cols-[1.3fr_1fr]">
        <div className="relative min-h-[380px] p-7 sm:p-12">
          <Quote className="size-12 text-signal/80" aria-hidden />
          <AnimatePresence mode="wait" custom={dir}>
            <motion.figure
              key={index}
              custom={dir}
              initial={{ opacity: 0, x: dir * 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reduce ? undefined : { opacity: 0, x: dir * -40 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              onDragEnd={(_, info) => {
                if (info.offset.x < -60) go(index + 1);
                else if (info.offset.x > 60) go(index - 1);
              }}
              className="mt-6 cursor-grab active:cursor-grabbing"
              aria-live={paused ? "polite" : "off"}
            >
              <blockquote className="font-display text-[clamp(1.2rem,2.2vw,1.65rem)] font-medium leading-snug">“{t.quote}”</blockquote>
              <figcaption className="mt-8 flex items-center gap-4">
                <span className="h-px w-8 bg-signal" aria-hidden />
                <span>
                  <span className="block font-semibold">{t.name}</span>
                  <span className="font-mono text-xs uppercase tracking-[0.16em] text-muted">{t.sector}</span>
                </span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
          <div className="mt-10 flex items-center gap-3">
            <button type="button" onClick={() => go(index - 1)} aria-label="Testimonio anterior" className="grid size-11 place-items-center rounded-full border border-white/15 transition hover:border-white/40 hover:bg-white/5">
              <ChevronLeft className="size-5" aria-hidden />
            </button>
            <button type="button" onClick={() => go(index + 1)} aria-label="Testimonio siguiente" className="grid size-11 place-items-center rounded-full border border-white/15 transition hover:border-white/40 hover:bg-white/5">
              <ChevronRight className="size-5" aria-hidden />
            </button>
            <span className="ml-2 font-mono text-xs text-muted" aria-live="polite">
              {String(index + 1).padStart(2, "0")} / {String(testimonials.length).padStart(2, "0")}
            </span>
          </div>
        </div>

        <ul className="grid grid-cols-3 gap-px border-t border-line bg-line lg:grid-cols-2 lg:border-l lg:border-t-0" aria-label="Clientes">
          {testimonials.map((c, i) => {
            const active = i === index;
            return (
              <li key={c.name} className="bg-ink-850">
                <button
                  type="button"
                  onClick={() => go(i)}
                  aria-label={`Ver testimonio de ${c.name}`}
                  aria-current={active}
                  className={`group relative grid size-full min-h-28 place-items-center p-4 transition ${active ? "bg-white/[0.04]" : "hover:bg-white/[0.02]"}`}
                >
                  <img
                    src={c.logo}
                    alt={c.name}
                    loading="lazy"
                    className={`max-h-20 w-auto max-w-full rounded-lg object-contain transition duration-500 ${active ? "scale-105 opacity-100" : "opacity-55 grayscale-[70%] group-hover:opacity-90 group-hover:grayscale-0"}`}
                  />
                  {active && (
                    <span className="absolute inset-x-0 bottom-0 h-[2px] bg-white/10">
                      <motion.span
                        key={`${index}-${paused}`}
                        className="block h-full origin-left bg-signal"
                        initial={{ scaleX: paused ? 1 : 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: paused || reduce ? 0 : INTERVAL / 1000, ease: "linear" }}
                      />
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
