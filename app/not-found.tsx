import { ButtonLink } from "@/components/ui";
import { nav } from "@/lib/site";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Página no encontrada", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="relative grid min-h-[80vh] place-items-center overflow-hidden pt-header">
      <div className="grid-bg fade-mask pointer-events-none absolute inset-0" aria-hidden />
      <div className="container-x relative text-center">
        <p className="font-mono text-sm tracking-[0.3em] text-signal-300">ERROR 404 · SEÑAL PERDIDA</p>
        <h1 className="mt-5 text-[clamp(2.4rem,6vw,4.4rem)] font-semibold leading-tight">Esta página no está en el mapa</h1>
        <p className="mx-auto mt-5 max-w-md text-lg text-muted">La dirección que buscas no existe o cambió. Estas son las secciones del sitio:</p>
        <ul className="mx-auto mt-8 flex max-w-xl flex-wrap justify-center gap-2">
          {nav.map((n) => (
            <li key={n.href}>
              <Link href={n.href} className="inline-block rounded-full border border-white/10 px-4 py-2 text-sm text-muted transition hover:border-white/30 hover:text-fg">
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
        <ButtonLink href="/" className="mt-10">
          Volver al inicio
        </ButtonLink>
      </div>
    </section>
  );
}
