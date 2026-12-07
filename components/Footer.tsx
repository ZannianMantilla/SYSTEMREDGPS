import Link from "next/link";
import { Share2 } from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { asset, services, site, whatsappLink } from "@/lib/site";

const columns = [
  {
    title: "Servicios",
    links: services.map((s) => ({ href: `/servicios/#${s.key}`, label: s.title.replace(" en tiempo real", "") })),
  },
  {
    title: "Empresa",
    links: [
      { href: "/nosotros/", label: "Nosotros" },
      { href: "/#clientes", label: "Clientes" },
      { href: "/planes/", label: "Planes" },
      { href: "/certificados/", label: "Certificados" },
      { href: "/contacto/", label: "Contacto" },
      { href: site.platformUrl, label: "Ingresar a la plataforma" },
    ],
  },
  {
    title: "Legal",
    links: [{ href: "/politicas-de-privacidad/", label: "Política de privacidad y tratamiento de datos" }],
  },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-ink-950">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-signal/10 blur-3xl" aria-hidden />
      <div className="container-x relative grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="max-w-sm">
          <img src={asset("/images/logo-wide.webp")} alt="SYSTEM RedGPS" width={360} height={100} loading="lazy" className="h-12 w-auto" />
          <p className="mt-5 text-sm leading-relaxed text-muted">{site.description}</p>
          <p className="mt-4 font-mono text-xs text-muted/80">
            NIT {site.nit} · {site.tagline}
          </p>
          <ul className="mt-6 space-y-2.5 text-sm">
            <li>
              <a href={`mailto:${site.contact.email}`} className="inline-flex items-center gap-2.5 text-fg/90 transition hover:text-signal-300">
                {site.contact.email}
              </a>
            </li>
            <li>
              <a href={`tel:${site.contact.phoneIntl}`} className="inline-flex items-center gap-2.5 text-fg/90 transition hover:text-signal-300">
                {site.contact.phone}
              </a>
            </li>
            <li className="text-fg/90">{site.contact.address}</li>
          </ul>
        </div>

        {columns.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-signal-300">{col.title}</h2>
            <ul className="mt-5 space-y-3">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="group inline-flex items-center gap-2 text-sm text-muted transition hover:text-fg">
                    <span className="h-px w-0 bg-signal transition-all duration-300 group-hover:w-3" aria-hidden />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="border-t border-line">
        <div className="container-x flex flex-col gap-3 py-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-4">
            <a href={site.contact.social} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 transition hover:text-fg">
              Redes sociales
            </a>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 transition hover:text-fg">
              WhatsApp
            </a>
            <span className="hidden sm:inline">{site.credits}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

/** Botones flotantes: WhatsApp y Redes Sociales. */
export function FloatingContact() {
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      <a
        href={site.contact.social}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Redes sociales de SYSTEM REDGPS"
        className="group flex items-center gap-2 rounded-full border border-white/10 bg-ink-850/90 p-3 text-fg shadow-xl backdrop-blur transition hover:-translate-y-0.5 hover:border-white/30"
      >
        <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-medium transition-all duration-300 group-hover:max-w-40 group-hover:pl-1 group-focus-visible:max-w-40">
          Redes Sociales
        </span>
        <Share2 className="size-5" aria-hidden />
      </a>
      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Escríbenos por WhatsApp"
        className="group relative flex items-center gap-2 rounded-full bg-[#25d366] p-3.5 text-white shadow-[0_12px_30px_-8px_rgb(37_211_102/0.6)] transition hover:-translate-y-0.5"
      >
        <span className="absolute inset-0 -z-10 animate-ping-slow rounded-full bg-[#25d366]/50" aria-hidden />
        <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold transition-all duration-300 group-hover:max-w-32 group-hover:pl-1 group-focus-visible:max-w-32">
          Escríbenos
        </span>
        <WhatsAppIcon className="size-7" />
      </a>
    </div>
  );
}
