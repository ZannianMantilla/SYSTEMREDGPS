import type { Metadata } from "next";
import { CertificateSearch } from "@/components/CertificateSearch";
import { Reveal } from "@/components/motion";
import { PageHero } from "@/components/ui";
import { Band } from "@/components/sections";

export const metadata: Metadata = {
  title: "Certificados",
  description: "Consulta por NIT los vehículos asociados y descarga sus certificados en PDF.",
  alternates: { canonical: "/certificados/" },
};

export default function CertificatesPage() {
  return (
    <>
      <PageHero crumb="Certificados" eyebrow="Certificados" title="Certificados" text="Ingresa el NIT para ver todos los vehículos asociados y generar sus certificados en PDF." />
      <Band label="Búsqueda de certificados">
        <Reveal>
          <CertificateSearch />
        </Reveal>
      </Band>
    </>
  );
}
