import { Hero } from "@/components/Hero";
import { PlatformTabs } from "@/components/PlatformTabs";
import { Testimonials } from "@/components/Testimonials";
import { Advantages, Band, ContactSection, Industries, LogoBar, Modules, Plans, SolutionsGrid, Stats } from "@/components/sections";
import { ButtonLink, CtaBand, SectionHeading } from "@/components/ui";
import { site } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: site.legalName,
  url: site.url,
  image: `${site.url}/images/og.jpg`,
  logo: `${site.url}/images/isotipo.png`,
  description: site.description,
  email: site.contact.email,
  telephone: site.contact.phoneIntl,
  taxID: site.nit,
  address: { "@type": "PostalAddress", streetAddress: "Calle 68B # 24A-03 torre 3", addressLocality: "Girón", addressRegion: "Santander", addressCountry: "CO" },
  geo: { "@type": "GeoCoordinates", latitude: 7.0713, longitude: -73.1691 },
  sameAs: [site.contact.social],
};

/**
 * Estructura inspirada en las webs de plataformas de gestión de flotas:
 * portada → clientes → plataforma por pestañas → cifras → soluciones → industrias →
 * módulos/cumplimiento → ventajas → testimonios → planes → llamado a la acción → contacto.
 */
export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero />
      <LogoBar />

      <Band label="Plataforma">
        <div className="mb-12">
          <SectionHeading eyebrow="Plataforma" title="Todo en una sola plataforma" text="Monitoreo, videotelemática, control de combustible y cumplimiento PESV." align="center" />
        </div>
        <PlatformTabs />
      </Band>

      <Band tone="deep" label="Cifras">
        <Stats />
      </Band>

      <Band label="Soluciones">
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading eyebrow="Lo que ofrecemos" title="Soluciones diseñadas para cada necesidad operativa" />
          <ButtonLink href="/servicios/" variant="ghost" className="self-start md:self-auto">
            Ver todos los servicios
          </ButtonLink>
        </div>
        <SolutionsGrid />
      </Band>

      <Band tone="dark" id="industrias" label="Industrias">
        <div className="mb-12">
          <SectionHeading eyebrow="Industrias" title="Industrias que atendemos" />
        </div>
        <Industries />
      </Band>

      <Band label="Módulos">
        <Modules />
      </Band>

      <Band label="Ventajas" className="border-t border-line">
        <Advantages />
      </Band>

      <Band tone="dark" id="clientes" label="Clientes">
        <div className="mb-12">
          <SectionHeading eyebrow="Clientes" title="Lo que dicen nuestros clientes" />
        </div>
        <Testimonials />
      </Band>

      <Band label="Planes">
        <div className="mb-14">
          <SectionHeading eyebrow="Planes" title="Nuestros planes" align="center" />
        </div>
        <Plans />
      </Band>

      <CtaBand />

      <Band label="Contacto">
        <ContactSection />
      </Band>
    </>
  );
}
