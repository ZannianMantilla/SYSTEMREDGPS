"use client";

/**
 * Efectos sonoros sintetizados con Web Audio API: sin archivos de audio que descargar
 * ni licencias de terceros. Siempre activos, pero solo suenan como respuesta a un clic,
 * así que nunca al cargar la página (cumplen las políticas de reproducción de los navegadores).
 */
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

export type Sfx = "click" | "open" | "close" | "success" | "error" | "whoosh";

type Ctx = { play: (s: Sfx) => void };
const SoundContext = createContext<Ctx>({ play: () => {} });
export const useSound = () => useContext(SoundContext);

type Note = { f: number; to?: number; t?: number; d: number; type?: OscillatorType; g?: number };

const RECIPES: Record<Exclude<Sfx, "whoosh">, Note[]> = {
  click: [{ f: 1250, to: 820, d: 0.045, g: 0.05 }],
  open: [{ f: 520, d: 0.08, g: 0.05 }, { f: 780, t: 0.06, d: 0.12, g: 0.05 }],
  close: [{ f: 700, d: 0.07, g: 0.045 }, { f: 470, t: 0.05, d: 0.12, g: 0.045 }],
  success: [
    { f: 523.25, d: 0.14, g: 0.05 },
    { f: 659.25, t: 0.09, d: 0.14, g: 0.05 },
    { f: 783.99, t: 0.18, d: 0.3, g: 0.05 },
  ],
  error: [{ f: 240, d: 0.12, type: "triangle", g: 0.07 }, { f: 190, t: 0.13, d: 0.2, type: "triangle", g: 0.07 }],
};

export function SoundProvider({ children }: { children: React.ReactNode }) {
  const ctxRef = useRef<AudioContext | null>(null);

  const audio = useCallback(() => {
    if (!ctxRef.current) {
      const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AC) return null;
      ctxRef.current = new AC();
    }
    if (ctxRef.current.state === "suspended") void ctxRef.current.resume();
    return ctxRef.current;
  }, []);

  const synth = useCallback(
    (s: Sfx) => {
      const ac = audio();
      if (!ac) return;
      const now = ac.currentTime;
      if (s === "whoosh") {
        // ruido filtrado con barrido: transición suave entre páginas
        const len = Math.floor(ac.sampleRate * 0.35);
        const buf = ac.createBuffer(1, len, ac.sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
        const src = ac.createBufferSource();
        const bp = ac.createBiquadFilter();
        const g = ac.createGain();
        bp.type = "bandpass";
        bp.Q.value = 1.2;
        bp.frequency.setValueAtTime(400, now);
        bp.frequency.exponentialRampToValueAtTime(2400, now + 0.3);
        g.gain.setValueAtTime(0.0001, now);
        g.gain.exponentialRampToValueAtTime(0.035, now + 0.08);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.34);
        src.buffer = buf;
        src.connect(bp).connect(g).connect(ac.destination);
        src.start(now);
        return;
      }
      for (const n of RECIPES[s]) {
        const t0 = now + (n.t ?? 0);
        const osc = ac.createOscillator();
        const g = ac.createGain();
        osc.type = n.type ?? "sine";
        osc.frequency.setValueAtTime(n.f, t0);
        if (n.to) osc.frequency.exponentialRampToValueAtTime(n.to, t0 + n.d);
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.exponentialRampToValueAtTime(n.g ?? 0.05, t0 + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + n.d);
        osc.connect(g).connect(ac.destination);
        osc.start(t0);
        osc.stop(t0 + n.d + 0.02);
      }
    },
    [audio],
  );

  const play = synth;

  // Un único listener: cualquier enlace o botón suena con "click", o con el valor de data-sfx.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>("[data-sfx], a, button, summary");
      if (!el || el.dataset.sfx === "none") return;
      play((el.dataset.sfx as Sfx) || "click");
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [play]);

  // Transición sonora sutil al cambiar de página (nunca en la carga inicial)
  const pathname = usePathname();
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const id = setTimeout(() => play("whoosh"), 60);
    return () => clearTimeout(id);
  }, [pathname, play]);

  return <SoundContext.Provider value={{ play }}>{children}</SoundContext.Provider>;
}
