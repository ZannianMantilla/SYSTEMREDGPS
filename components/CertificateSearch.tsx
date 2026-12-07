"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { AlertCircle, CarFront, CheckCircle2, Download, LoaderCircle, Search } from "lucide-react";
import { site } from "@/lib/site";
import { useSound } from "./sound";

type Vehiculo = { id: number | string; cliente: string; placa: string; marca_activo?: string; modelo_activo?: string };
type State =
  | { kind: "idle" }
  | { kind: "loading" }
  | { kind: "error"; message: string }
  | { kind: "ok"; items: Vehiculo[] };

const NIT_RE = /^[0-9]{5,12}(-[0-9])?$/;

/**
 * Búsqueda de certificados por NIT. Usa exactamente los endpoints de la página original:
 *   GET {API}/buscar-nit/{nit}        -> lista de vehículos
 *   GET {API}/generar/{id}?format=pdf -> PDF del certificado
 */
export function CertificateSearch() {
  const { play } = useSound();
  const [nit, setNit] = useState("");
  const [state, setState] = useState<State>({ kind: "idle" });
  const [downloading, setDownloading] = useState<string | number | null>(null);
  const [downloadError, setDownloadError] = useState<string | null>(null);

  async function buscar(e: React.FormEvent) {
    e.preventDefault();
    const value = nit.trim().replace(/[.\s]/g, "");
    if (!NIT_RE.test(value)) {
      play("error");
      setState({ kind: "error", message: "Ingresa un NIT válido: solo números, con dígito de verificación opcional (ej: 900123456-1)." });
      return;
    }
    setState({ kind: "loading" });
    setDownloadError(null);
    try {
      const res = await fetch(`${site.certApiUrl}/buscar-nit/${encodeURIComponent(value)}`);
      if (!res.ok) throw new Error("not-found");
      const data = (await res.json()) as Vehiculo[];
      if (!Array.isArray(data) || data.length === 0) throw new Error("empty");
      play("success");
      setState({ kind: "ok", items: data });
    } catch (err) {
      play("error");
      const network = err instanceof TypeError;
      setState({
        kind: "error",
        message: network
          ? "No pudimos conectar con el servicio de certificados. Verifica tu conexión e inténtalo de nuevo."
          : "No se encontraron registros para este NIT.",
      });
    }
  }

  async function descargar(v: Vehiculo) {
    setDownloading(v.id);
    setDownloadError(null);
    try {
      const res = await fetch(`${site.certApiUrl}/generar/${encodeURIComponent(String(v.id))}?format=pdf`);
      if (!res.ok) throw new Error(String(res.status));
      const url = URL.createObjectURL(await res.blob());
      const a = document.createElement("a");
      a.href = url;
      a.download = `Certificado_${v.placa}.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 2000);
      play("success");
    } catch {
      play("error");
      setDownloadError(`Error al generar el PDF de la placa ${v.placa}. Inténtalo de nuevo.`);
    } finally {
      setDownloading(null);
    }
  }

  return (
    <div className="card relative overflow-hidden p-6 sm:p-10">
      <div className="grid-bg fade-mask pointer-events-none absolute inset-0 opacity-50" aria-hidden />
      <div className="relative">
        <h2 className="flex items-center gap-3 text-2xl font-semibold sm:text-3xl">
          <span className="grid size-11 place-items-center rounded-xl bg-signal/15 text-signal">
            <Search className="size-5" aria-hidden />
          </span>
          Buscar por NIT
        </h2>
        <p className="mt-3 text-muted">Ingresa el NIT para ver todos los vehículos asociados y generar sus certificados en PDF.</p>

        <form onSubmit={buscar} className="mt-8 flex flex-col gap-3 sm:flex-row" role="search" noValidate>
          <label htmlFor="nit" className="sr-only">
            NIT
          </label>
          <input
            id="nit"
            value={nit}
            onChange={(e) => setNit(e.target.value)}
            inputMode="numeric"
            autoComplete="off"
            placeholder="Ej: 900123456-1"
            className="field !py-4 font-mono sm:max-w-sm"
            aria-invalid={state.kind === "error" && !nit.trim() ? true : undefined}
            aria-describedby="nit-estado"
          />
          <button type="submit" className="btn btn-primary !py-4 sm:!px-8" disabled={state.kind === "loading"} data-sfx="none">
            {state.kind === "loading" ? <LoaderCircle className="size-4 animate-spin" aria-hidden /> : <Search className="size-4" aria-hidden />}
            {state.kind === "loading" ? "Buscando…" : "Buscar"}
          </button>
        </form>

        <div id="nit-estado" aria-live="polite" className="mt-5 min-h-6 text-sm">
          {state.kind === "error" && (
            <p className="flex items-start gap-2 text-red-300">
              <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden /> {state.message}
            </p>
          )}
          {state.kind === "ok" && (
            <p className="flex items-center gap-2 text-emerald-300">
              <CheckCircle2 className="size-4" aria-hidden /> Se encontraron {state.items.length} vehículo(s) asociado(s)
            </p>
          )}
          {downloadError && <p className="mt-2 text-red-300" role="alert">{downloadError}</p>}
        </div>

        <AnimatePresence>
          {state.kind === "ok" && (
            <motion.ul
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.06 } } }}
              className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
            >
              {state.items.map((v) => (
                <motion.li
                  key={v.id}
                  variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
                  className="rounded-2xl border border-line bg-ink-950/60 p-5"
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded-md border border-signal-300/40 bg-signal/10 px-2.5 py-1 font-mono text-sm font-bold tracking-widest text-signal-300">
                      {v.placa}
                    </span>
                    <CarFront className="size-5 text-muted" aria-hidden />
                  </div>
                  <dl className="mt-4 space-y-1.5 text-sm">
                    <div>
                      <dt className="inline text-muted">Propietario: </dt>
                      <dd className="inline">{v.cliente}</dd>
                    </div>
                    <div>
                      <dt className="inline text-muted">Vehículo: </dt>
                      <dd className="inline">{[v.marca_activo, v.modelo_activo].filter(Boolean).join(" ") || "—"}</dd>
                    </div>
                  </dl>
                  <button type="button" onClick={() => descargar(v)} disabled={downloading !== null} className="btn btn-primary mt-5 w-full !py-3" data-sfx="none">
                    {downloading === v.id ? <LoaderCircle className="size-4 animate-spin" aria-hidden /> : <Download className="size-4" aria-hidden />}
                    {downloading === v.id ? "Generando…" : "Descargar PDF"}
                  </button>
                </motion.li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
