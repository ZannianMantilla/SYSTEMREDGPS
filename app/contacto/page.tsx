import type { Metadata } from "next";
import { Band, ContactSection } from "@/components/sections";
import { PageHero } from "@/components/ui";
import { asset } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contacto",
  description: "Escríbenos por WhatsApp, correo o a través del formulario. Estamos en Girón, Santander.",
  alternates: { canonical: "/contacto/" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero crumb="Contacto" eyebrow="Contacto" title="Contacto" image={asset("/images/fotos/geocercas.webp")} />
      <Band label="Contacto">
        <ContactSection />
      </Band>
    </>
  );
}
