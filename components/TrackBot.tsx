"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, SendHorizontal, X } from "lucide-react";
import { answer, WELCOME, type BotReply } from "@/lib/trackbot";
import { asset } from "@/lib/site";
import { useSound } from "./sound";

type Msg = { id: number; from: "bot" | "user"; text: string; reply?: BotReply };

const TEASER_KEY = "srgps-trackbot-teaser";
let nextId = 1;

function Avatar({ size = 32 }: { size?: number }) {
  return <img src={asset("/images/trackbot-face.webp")} alt="" width={size} height={size} className="shrink-0 rounded-full bg-white object-cover" style={{ width: size, height: size }} />;
}

/** TrackBot: asistente virtual del sitio (lanzador flotante + ventana de chat). */
export function TrackBot() {
  const { play } = useSound();
  const [open, setOpen] = useState(false);
  const [teaser, setTeaser] = useState(false);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState("");
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  // Burbuja de saludo una vez por sesión
  useEffect(() => {
    try {
      if (sessionStorage.getItem(TEASER_KEY)) return;
    } catch {}
    const id = setTimeout(() => setTeaser(true), 5000);
    return () => clearTimeout(id);
  }, []);

  const dismissTeaser = () => {
    setTeaser(false);
    try {
      sessionStorage.setItem(TEASER_KEY, "1");
    } catch {}
  };

  const openChat = () => {
    dismissTeaser();
    setOpen(true);
    if (msgs.length === 0) setMsgs([{ id: nextId++, from: "bot", text: WELCOME.text, reply: WELCOME }]);
  };

  const closeChat = () => {
    setOpen(false);
    launcherRef.current?.focus();
  };

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeChat();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs, typing]);

  useEffect(() => () => clearTimeout(timer.current), []);

  const send = (text: string) => {
    const q = text.trim();
    if (!q || typing) return;
    setInput("");
    setMsgs((m) => [...m, { id: nextId++, from: "user", text: q }]);
    setTyping(true);
    const reply = answer(q);
    timer.current = setTimeout(() => {
      setTyping(false);
      setMsgs((m) => [...m, { id: nextId++, from: "bot", text: reply.text, reply }]);
      play("open");
    }, Math.min(1200, 450 + reply.text.length * 4));
  };

  const lastBot = [...msgs].reverse().find((m) => m.from === "bot")?.id;
  // En móvil la ventana ocupa la pantalla: al navegar se cierra para mostrar la página.
  const onNavigate = () => window.innerWidth < 640 && setOpen(false);

  return (
    <div className="fixed bottom-5 left-5 z-[45]">
      {/* Burbuja de saludo */}
      <AnimatePresence>
        {teaser && !open && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6 }}
            className="absolute bottom-[4.75rem] left-0 w-72 rounded-2xl rounded-bl-sm border border-line bg-ink-850 p-4 pr-9 shadow-2xl"
            role="status"
          >
            <button type="button" onClick={dismissTeaser} aria-label="Cerrar saludo" className="absolute right-2 top-2 grid size-6 place-items-center rounded-full text-muted transition hover:text-fg">
              <X className="size-3.5" aria-hidden />
            </button>
            <div className="flex gap-3">
              <img src={asset("/images/trackbot.webp")} alt="TrackBot saludando" width={64} height={67} className="h-[67px] w-16 shrink-0 rounded-xl object-cover" />
              <div>
                <p className="text-sm font-semibold">¡Hola! Soy TrackBot</p>
                <p className="mt-1 text-sm text-muted">¿Te ayudo a encontrar un servicio, un plan o tus certificados?</p>
              </div>
            </div>
            <button type="button" onClick={openChat} className="mt-3 text-sm font-semibold text-signal-300 transition hover:text-white" data-sfx="open">
              Conversar con TrackBot →
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Lanzador */}
      <AnimatePresence>
        {!open && (
          <motion.button
            ref={launcherRef}
            type="button"
            onClick={openChat}
            aria-label="Abrir chat con TrackBot, asistente virtual"
            data-sfx="open"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            className="group relative grid size-16 place-items-center rounded-full bg-white p-0.5 shadow-[0_12px_30px_-8px_rgb(0_0_0/0.6)] ring-2 ring-signal/70 transition hover:-translate-y-0.5 hover:ring-signal"
          >
            <img src={asset("/images/trackbot-face.webp")} alt="" className="size-full rounded-full object-cover" />
            <span className="absolute bottom-0.5 right-0.5 size-3.5 rounded-full border-2 border-white bg-emerald-500" aria-hidden />
            <span className="pointer-events-none absolute left-[4.5rem] whitespace-nowrap rounded-full bg-ink-850 px-3 py-1.5 text-xs font-semibold opacity-0 shadow-lg transition group-hover:opacity-100">
              TrackBot
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Ventana de chat */}
      <AnimatePresence>
        {open && (
          <motion.section
            role="dialog"
            aria-label="Chat con TrackBot"
            initial={{ opacity: 0, scale: 0.92, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: "bottom left" }}
            className="fixed inset-x-3 bottom-3 top-[84px] flex flex-col overflow-hidden rounded-3xl border border-line bg-ink-900 shadow-[0_30px_80px_-20px_rgb(0_0_0/0.8)] sm:inset-auto sm:bottom-5 sm:left-5 sm:h-[min(620px,calc(100svh-7rem))] sm:w-[390px]"
          >
            <header className="relative flex items-center gap-3 bg-gradient-to-r from-signal-600 via-signal to-navy px-4 py-3.5 text-white">
              <span className="relative">
                <Avatar size={44} />
                <span className="absolute bottom-0 right-0 size-3 rounded-full border-2 border-white bg-emerald-400" aria-hidden />
              </span>
              <div className="min-w-0 flex-1">
                <h2 className="font-display text-base font-semibold leading-tight">TrackBot</h2>
                <p className="text-xs text-white/85">Asistente virtual · responde al instante</p>
              </div>
              <button type="button" onClick={closeChat} aria-label="Cerrar chat" data-sfx="close" className="grid size-9 place-items-center rounded-full bg-white/15 transition hover:bg-white/25">
                <X className="size-5" aria-hidden />
              </button>
            </header>

            <div ref={listRef} className="flex-1 space-y-4 overflow-y-auto overscroll-contain px-4 py-5" aria-live="polite">
              {msgs.map((m) =>
                m.from === "user" ? (
                  <motion.div key={m.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="flex justify-end">
                    <p className="max-w-[85%] rounded-2xl rounded-br-sm bg-signal px-4 py-2.5 text-sm text-white">{m.text}</p>
                  </motion.div>
                ) : (
                  <motion.div key={m.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="flex items-end gap-2">
                    <Avatar size={28} />
                    <div className="max-w-[85%]">
                      <p className="rounded-2xl rounded-bl-sm bg-ink-800 px-4 py-2.5 text-sm leading-relaxed">{m.text}</p>
                      {m.reply?.actions && (
                        <div className="mt-2 flex flex-wrap gap-2">
                          {m.reply.actions.map((a) =>
                            a.external || !a.href.startsWith("/") ? (
                              <a key={a.label} href={a.href} target={a.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-ink-950 transition hover:bg-signal hover:text-white">
                                {a.label} <ArrowUpRight className="size-3.5" aria-hidden />
                              </a>
                            ) : (
                              <Link key={a.label} href={a.href} onClick={onNavigate} className="inline-flex items-center gap-1 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-ink-950 transition hover:bg-signal hover:text-white">
                                {a.label}
                              </Link>
                            ),
                          )}
                        </div>
                      )}
                      {m.id === lastBot && !typing && m.reply?.quick && (
                        <div className="mt-2.5 flex flex-wrap gap-1.5">
                          {m.reply.quick.map((q) => (
                            <button key={q} type="button" onClick={() => send(q)} className="rounded-full border border-signal/50 px-3 py-1.5 text-xs font-medium text-signal-300 transition hover:bg-signal hover:text-white">
                              {q}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </motion.div>
                ),
              )}
              {typing && (
                <div className="flex items-end gap-2" aria-label="TrackBot está escribiendo">
                  <Avatar size={28} />
                  <span className="flex gap-1 rounded-2xl rounded-bl-sm bg-ink-800 px-4 py-3.5">
                    {[0, 150, 300].map((d) => (
                      <span key={d} className="size-1.5 animate-bounce rounded-full bg-muted" style={{ animationDelay: `${d}ms` }} />
                    ))}
                  </span>
                </div>
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="border-t border-line p-3"
            >
              <div className="flex items-center gap-2">
                <label htmlFor="trackbot-input" className="sr-only">
                  Escribe tu pregunta
                </label>
                <input
                  id="trackbot-input"
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Escribe tu pregunta…"
                  maxLength={300}
                  autoComplete="off"
                  className="field !rounded-full !py-2.5 text-sm"
                />
                <button type="submit" disabled={!input.trim() || typing} aria-label="Enviar" className="grid size-11 shrink-0 place-items-center rounded-full bg-signal text-white transition hover:bg-[#ef3a29] disabled:opacity-40">
                  <SendHorizontal className="size-[18px]" aria-hidden />
                </button>
              </div>
              <p className="mt-2 text-center text-[0.68rem] text-muted">Asistente automático. Para casos específicos te conecta con un asesor.</p>
            </form>
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  );
}
