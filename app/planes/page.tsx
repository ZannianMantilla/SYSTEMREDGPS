import type { Metadata } from "next";
import { Check, Minus } from "lucide-react";
import { Band, Plans } from "@/components/sections";
import { Reveal } from "@/components/motion";
import { CtaBand, PageHero, SectionHeading } from "@/components/ui";
import { asset, plans } from "@/lib/site";

export const metadata: Metadata = {
  title: "Planes",
  description: "Planes Básico, Profesional y Corporativo de rastreo satelital y gestión de flotas. Contáctanos por WhatsApp para cotizar.",
  alternates: { canonical: "/planes/" },
};

// Cada plan incluye el anterior, así que la tabla se deriva de las listas originales.
const rows = plans.flatMap((p, i) => p.features.map((f) => ({ feature: f, from: i })));

export default function PlansPage() {
  return (
    <>
      <PageHero crumb="Planes" eyebrow="Planes" title="Nuestros planes" text={plans.map((p) => p.subtitle).join(" · ")} image={asset("/images/fotos/frio.webp")} />
      <Band label="Planes">
        <Plans />
      </Band>

      <Band tone="dark" label="Comparativo">
        <SectionHeading id="comparar-title" eyebrow="Comparativo" title="Compara los planes" />
        <Reveal className="mt-10 overflow-x-auto rounded-3xl border border-line">
          <table className="w-full min-w-[560px] border-collapse text-left text-sm">
            <caption className="sr-only">Características incluidas en cada plan</caption>
            <thead>
              <tr className="bg-ink-850">
                <th scope="col" className="p-5 font-mono text-xs uppercase tracking-[0.16em] text-muted">
                  Característica
                </th>
                {plans.map((p) => (
                  <th key={p.id} scope="col" className={`p-5 text-center font-display text-base font-semibold ${p.badge ? "text-signal" : ""}`}>
                    {p.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.feature} className="border-t border-line transition hover:bg-white/[0.02]">
                  <th scope="row" className="p-5 font-medium">
                    {r.feature}
                  </th>
                  {plans.map((p, i) => (
                    <td key={p.id} className="p-5 text-center">
                      {i >= r.from ? (
                        <Check className="mx-auto size-5 text-signal" aria-label="Incluido" />
                      ) : (
                        <Minus className="mx-auto size-5 text-muted/40" aria-label="No incluido" />
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </Band>
      <CtaBand />
    </>
  );
}
