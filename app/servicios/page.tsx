import type { Metadata } from "next";
import { AppBand, Band, Industries, Modules, SolutionRows } from "@/components/sections";
import { CtaBand, PageHero, SectionHeading } from "@/components/ui";
import { asset } from "@/lib/site";

export const metadata: Metadata = {
  title: "Servicios",
  description:
    "Rastreo vehicular en tiempo real, monitoreo de flotas, videotelemática, control de combustible, geocercas, contadores de pasajeros, cadena de frío y app móvil.",
  alternates: { canonical: "/servicios/" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero crumb="Servicios" eyebrow="Lo que ofrecemos" title="Servicios" text="Soluciones diseñadas para cada necesidad operativa." image={asset("/images/fotos/flotas.webp")} />
      <Band label="Servicios">
        <SolutionRows />
      </Band>
      <Band tone="dark" label="Módulos">
        <Modules />
      </Band>
      <Band label="Industrias">
        <div className="mb-12">
          <SectionHeading eyebrow="Industrias" title="Industrias que atendemos" />
        </div>
        <Industries />
      </Band>
      <Band tone="dark" label="App móvil">
        <AppBand />
      </Band>
      <CtaBand />
    </>
  );
}
