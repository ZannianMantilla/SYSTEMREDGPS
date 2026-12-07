"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, LoaderCircle, MapPin, Send } from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { fleetSizes, site, whatsappLink } from "@/lib/site";
import { useSound } from "./sound";

type Status = { kind: "idle" | "sending" | "sent" | "error"; message?: string };

const FIELDS = {
  nombre: "Nombre",
  apellido: "Apellido",
  empresa: "Empresa",
  correo: "Correo electrónico",
  telefono: "Teléfono",
  vehiculos: "Número de vehículos",
  mensaje: "Comentario o mensaje",
} as const;

/**
 * Formulario de contacto (mismos campos que el WPForms original).
 * - Con NEXT_PUBLIC_FORM_ENDPOINT: envía un POST JSON a ese servicio.
 * - Sin endpoint: compone el mensaje y lo abre en WhatsApp. Nunca simula un envío.
 */
export function ContactForm() {
  const { play } = useSound();
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [errors, setErrors] = useState<Partial<Record<string, string>>>({});
  const viaWhatsapp = !site.formEndpoint;

  function validate(form: HTMLFormElement) {
    const next: Record<string, string> = {};
    for (const el of Array.from(form.elements) as HTMLInputElement[]) {
      if (!el.name || el.validity.valid) continue;
      next[el.name] = el.validity.valueMissing
        ? "Este campo es obligatorio."
        : el.validity.typeMismatch
          ? "Revisa el formato del correo."
          : el.validity.patternMismatch
            ? "Ingresa solo números (7 a 15 dígitos)."
            : el.validationMessage;
    }
    setErrors(next);
    return next;
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const invalid = validate(form);
    if (Object.keys(invalid).length) {
      play("error");
      (form.elements.namedItem(Object.keys(invalid)[0]) as HTMLElement | null)?.focus();
      return;
    }
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    if (data.website) return; // honeypot anti-spam

    if (viaWhatsapp) {
      const lines = (Object.keys(FIELDS) as (keyof typeof FIELDS)[])
        .filter((k) => data[k])
        .map((k) => `${FIELDS[k]}: ${data[k]}`);
      window.open(whatsappLink(`Hola, quiero información.\n${lines.join("\n")}`), "_blank", "noopener");
      play("success");
      setStatus({ kind: "sent", message: "Abrimos WhatsApp con tu mensaje listo. Solo debes presionar enviar." });
      return;
    }

    setStatus({ kind: "sending" });
    try {
      const res = await fetch(site.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...data, _subject: `Contacto web — ${data.empresa}` }),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      play("success");
      setStatus({ kind: "sent", message: "¡Gracias! Recibimos tu mensaje y te responderemos en el menor tiempo posible." });
    } catch {
      play("error");
      setStatus({ kind: "error", message: "No pudimos enviar el mensaje. Inténtalo de nuevo o escríbenos por WhatsApp." });
    }
  }

  const field = (name: string) => ({
    id: `f-${name}`,
    name,
    "aria-invalid": errors[name] ? (true as const) : undefined,
    "aria-describedby": errors[name] ? `e-${name}` : undefined,
    onBlur: (ev: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      errors[name] && ev.currentTarget.validity.valid && setErrors((p) => ({ ...p, [name]: undefined })),
  });
  const Err = ({ name }: { name: string }) =>
    errors[name] ? (
      <p id={`e-${name}`} className="mt-1.5 text-xs text-red-300">
        {errors[name]}
      </p>
    ) : null;
  const Label = ({ name, children, optional }: { name: string; children: React.ReactNode; optional?: boolean }) => (
    <label htmlFor={`f-${name}`} className="mb-2 block text-sm font-medium text-fg/90">
      {children} {optional ? <span className="text-muted">(opcional)</span> : <span className="text-signal" aria-hidden>*</span>}
    </label>
  );

  return (
    <div className="card relative overflow-hidden p-6 sm:p-9">
      <div className="pointer-events-none absolute -right-20 -top-20 size-60 rounded-full bg-signal/15 blur-3xl" aria-hidden />
      <AnimatePresence mode="wait">
        {status.kind === "sent" ? (
          <motion.div
            key="ok"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="relative flex min-h-[420px] flex-col items-center justify-center text-center"
            role="status"
          >
            <motion.span initial={{ scale: 0, rotate: -40 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 260, damping: 16 }}>
              <CheckCircle2 className="size-16 text-emerald-400" aria-hidden />
            </motion.span>
            <p className="mt-6 max-w-sm text-lg">{status.message}</p>
            <button type="button" className="btn btn-ghost mt-8" onClick={() => setStatus({ kind: "idle" })}>
              Enviar otro mensaje
            </button>
          </motion.div>
        ) : (
          <motion.form key="form" noValidate onSubmit={onSubmit} exit={{ opacity: 0 }} className="relative space-y-5" aria-label="Formulario de contacto">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <Label name="nombre">Nombre</Label>
                <input {...field("nombre")} className="field" required autoComplete="given-name" maxLength={60} />
                <Err name="nombre" />
              </div>
              <div>
                <Label name="apellido">Apellido</Label>
                <input {...field("apellido")} className="field" required autoComplete="family-name" maxLength={60} />
                <Err name="apellido" />
              </div>
            </div>
            <div>
              <Label name="empresa">Empresa</Label>
              <input {...field("empresa")} className="field" required autoComplete="organization" maxLength={100} />
              <Err name="empresa" />
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <Label name="correo">Correo electrónico</Label>
                <input {...field("correo")} type="email" className="field" required autoComplete="email" maxLength={120} />
                <Err name="correo" />
              </div>
              <div>
                <Label name="telefono" optional>
                  Teléfono
                </Label>
                <input {...field("telefono")} type="tel" inputMode="numeric" pattern="[0-9]{7,15}" className="field" autoComplete="tel" />
                <Err name="telefono" />
              </div>
            </div>
            <div>
              <Label name="vehiculos" optional>
                Número de vehículos
              </Label>
              <select {...field("vehiculos")} className="field appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%2212%22 fill=%22none%22 stroke=%22%23a3adbb%22 stroke-width=%222%22><path d=%22M2 4l4 4 4-4%22/></svg>')] bg-[right_1rem_center] bg-no-repeat" defaultValue="">
                <option value="">Selecciona una opción</option>
                {fleetSizes.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </div>
            <div>
              <Label name="mensaje" optional>
                Comentario o mensaje
              </Label>
              <textarea {...field("mensaje")} rows={4} maxLength={1000} className="field resize-y" />
            </div>
            {/* honeypot: invisible para personas */}
            <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
            <div className="flex items-start gap-3">
              <input {...field("autorizacion")} type="checkbox" required className="mt-1 size-4 shrink-0 accent-[var(--color-signal)]" />
              <label htmlFor="f-autorizacion" className="text-sm leading-relaxed text-muted">
                Autorizo el tratamiento de mis datos personales según la{" "}
                <Link href="/politicas-de-privacidad/" className="text-signal-300 underline underline-offset-2 hover:text-white">
                  Política de Protección de Datos
                </Link>{" "}
                (Ley 1581 de 2012).
              </label>
            </div>
            <Err name="autorizacion" />

            {status.kind === "error" && (
              <p role="alert" className="rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
                {status.message}
              </p>
            )}

            <button type="submit" className="btn btn-primary w-full !py-4" disabled={status.kind === "sending"} data-sfx="none">
              {status.kind === "sending" ? (
                <>
                  <LoaderCircle className="size-4 animate-spin" aria-hidden /> Enviando…
                </>
              ) : viaWhatsapp ? (
                <>
                  <WhatsAppIcon className="size-[18px]" /> Enviar por WhatsApp
                </>
              ) : (
                <>
                  <Send className="size-4" aria-hidden /> Enviar mensaje
                </>
              )}
            </button>
            {viaWhatsapp && <p className="text-center text-xs text-muted">Tu mensaje se abrirá en WhatsApp, listo para enviar a nuestro equipo.</p>}
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

/** Mapa bajo demanda: no carga Google Maps (ni sus cookies) hasta que la persona lo pide. */
export function MapEmbed() {
  const [load, setLoad] = useState(false);
  const q = encodeURIComponent(site.contact.address);
  return (
    <div className="card relative aspect-[16/9] overflow-hidden">
      {load ? (
        <iframe
          title="Ubicación de SYSTEM REDGPS en Girón, Santander"
          src={`https://maps.google.com/maps?q=${q}&t=m&z=15&output=embed`}
          className="absolute inset-0 size-full border-0 grayscale-[0.4] invert-[0.9] hue-rotate-180"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : (
        <div className="absolute inset-0 grid place-items-center">
          <div className="grid-bg absolute inset-0 opacity-70" aria-hidden />
          <div className="relative flex flex-col items-center gap-4 text-center">
            <span className="relative grid size-12 place-items-center">
              <span className="absolute inset-0 animate-ping-slow rounded-full bg-signal/40" />
              <MapPin className="relative size-7 text-signal" aria-hidden />
            </span>
            <div className="flex flex-wrap justify-center gap-2">
              <button type="button" className="btn btn-ghost !py-2.5 text-xs" onClick={() => setLoad(true)} data-sfx="open">
                Cargar mapa
              </button>
              <a href={`https://www.google.com/maps/search/?api=1&query=${q}`} target="_blank" rel="noopener noreferrer" className="btn btn-ghost !py-2.5 text-xs">
                Abrir en Google Maps
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
