import type { Metadata } from "next";
import { Advantages, Band, Stats } from "@/components/sections";
import { Reveal } from "@/components/motion";
import { CtaBand, PageHero } from "@/components/ui";
import { about, asset, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Nosotros",
  description: "SYSTEM REDGPS es una empresa santandereana especializada en la distribución y asesoría de soluciones de rastreo GPS en Colombia.",
  alternates: { canonical: "/nosotros/" },
};

const facts = [
  ["Razón social", site.legalName],
  ["NIT", site.nit],
  ["Sede", "Girón, Santander"],
  ["Atención", "Soporte 24 horas"],
];

export default function AboutPage() {
  return (
    <>
      <PageHero crumb="Nosotros" eyebrow="Sobre nosotros" title={about.title} text={site.description} image={asset("/images/conductor.webp")} />

      <Band label="Quiénes somos">
      <div className="grid items-center gap-14 lg:grid-cols-2">
        <Reveal>
          <p className="font-display text-[clamp(1.2rem,2.1vw,1.5rem)] font-medium leading-relaxed text-fg">{about.text}</p>
          <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line">
            {facts.map(([k, v]) => (
              <div key={k} className="bg-ink-850 p-5">
                <dt className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-muted">{k}</dt>
                <dd className="mt-1.5 font-semibold">{v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
        <div className="relative grid grid-cols-2 gap-4">
                    <Reveal className="relative mt-12 overflow-hidden rounded-3xl border border-line">
            <img src={asset("/images/fotos/rastreo.webp")} alt="Camiones en carretera vistos desde el aire" width={900} height={900} loading="lazy" className="aspect-[3/4] w-full object-cover transition duration-700 hover:scale-105" />
          </Reveal>
          <Reveal delay={0.15} className="relative overflow-hidden rounded-3xl border border-line">
            <img src={asset("/images/tecnico.webp")} alt="Técnico revisando la información del vehículo en una tableta" width={900} height={900} loading="lazy" className="aspect-[3/4] w-full object-cover transition duration-700 hover:scale-105" />
          </Reveal>
        </div>
      </div>
      </Band>

      <Band tone="deep" label="Cifras">
        <Stats />
      </Band>
      <Band label="Ventajas">
        <Advantages />
      </Band>
      <CtaBand />
    </>
  );
}
