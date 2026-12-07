"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { platformTabs, services, whatsappLink } from "@/lib/site";
import { ButtonLink } from "./ui";

/** Vitrina de la plataforma por pestañas (patrón WAI-ARIA tabs: flechas, Inicio, Fin). */
export function PlatformTabs() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const items = platformTabs.map((t) => ({ ...t, ...services.find((s) => s.key === t.key)! }));
  const cur = items[active];

  const onKey = (e: React.KeyboardEvent) => {
    const last = items.length - 1;
    const next = e.key === "ArrowRight" ? (active === last ? 0 : active + 1) : e.key === "ArrowLeft" ? (active === 0 ? last : active - 1) : e.key === "Home" ? 0 : e.key === "End" ? last : null;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div>
      <div role="tablist" aria-label="Funciones de la plataforma" onKeyDown={onKey} className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0">
        {items.map((t, i) => (
          <button
            key={t.key}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            role="tab"
            id={`tab-${t.key}`}
            aria-selected={i === active}
            aria-controls={`panel-${t.key}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className={`relative shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition ${i === active ? "text-white" : "text-muted hover:text-fg"}`}
          >
            {i === active && <motion.span layoutId="tab-pill" className="absolute inset-0 -z-0 rounded-full bg-signal" transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
            <span className="relative">{t.label}</span>
          </button>
        ))}
      </div>

      <div className="card mt-8 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={cur.key}
            role="tabpanel"
            id={`panel-${cur.key}`}
            aria-labelledby={`tab-${cur.key}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="grid items-center lg:grid-cols-[1.15fr_1fr]"
          >
            <div className="relative overflow-hidden">
              <motion.img
                src={cur.image}
                alt={cur.title}
                className="aspect-[16/11] w-full object-cover"
                initial={{ scale: 1.08 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
            <div className="p-8 sm:p-12">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-signal-300">{cur.plan ? `Disponible desde el plan ${cur.plan}` : cur.label}</p>
              <h3 className="mt-4 text-[clamp(1.7rem,3vw,2.4rem)] font-semibold leading-[1.1]">{cur.title}</h3>
              <p className="mt-5 text-lg leading-relaxed text-muted">{cur.text}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href={whatsappLink(`Hola, quiero una demo de ${cur.title}`)}>Solicitar demo</ButtonLink>
                <ButtonLink href={`/servicios/#${cur.key}`} variant="ghost">
                  Conocer más
                </ButtonLink>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
