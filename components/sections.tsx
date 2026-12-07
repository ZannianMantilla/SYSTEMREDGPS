import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Mail, MapPin } from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppIcon";
import {
  advantages,
  advantagesIntro,
  asset,
  contactIntro,
  industries,
  mobileApp,
  modules,
  modulesIntro,
  planWhatsapp,
  plans,
  services,
  site,
  stats,
  testimonials,
  whatsappLink,
} from "@/lib/site";
import { Counter, Reveal, SpotlightCard, Stagger, StaggerItem } from "./motion";
import { ButtonLink, SectionHeading } from "./ui";
import { ContactForm, MapEmbed } from "./ContactForm";

const num = (i: number) => String(i + 1).padStart(2, "0");

/** Banda de ancho completo: tono claro u oscuro (alternancia de las webs de plataformas de flotas). */
export function Band({
  tone = "light",
  id,
  label,
  className = "",
  children,
}: {
  tone?: "light" | "dark" | "deep";
  id?: string;
  label?: string;
  className?: string;
  children: React.ReactNode;
}) {
  const toneCls = tone === "light" ? "theme-light" : tone === "deep" ? "bg-ink-950" : "bg-ink-900";
  return (
    <section id={id} aria-label={label} className={`section relative ${toneCls} ${className}`}>
      <div className="container-x relative">{children}</div>
    </section>
  );
}

/** Franja de logotipos de clientes (patrón "trusted by"). */
export function LogoBar() {
  return (
    <section aria-label="Clientes" className="border-y border-line bg-ink-950 py-10">
      <div className="container-x flex flex-col items-center gap-7 lg:flex-row lg:gap-12">
        <p className="shrink-0 text-center font-mono text-[0.7rem] uppercase tracking-[0.2em] text-muted lg:max-w-44 lg:text-left">
          Empresas que confían en System RedGPS
        </p>
        <ul className="grid w-full grid-cols-3 items-center gap-4 sm:grid-cols-6">
          {testimonials.map((t) => (
            <li key={t.name} className="flex justify-center">
              <img src={t.logo} alt={t.name} loading="lazy" className="h-12 w-auto max-w-full rounded-md object-contain opacity-70 grayscale transition duration-500 hover:opacity-100 hover:grayscale-0 sm:h-14" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Stats() {
  return (
    <Stagger className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line lg:grid-cols-4">
      {stats.map((s) => (
        <StaggerItem key={s.label} className="relative bg-ink-900 px-6 py-9 sm:px-9 sm:py-12">
          <span className="absolute left-6 top-0 h-[3px] w-12 bg-signal sm:left-9" aria-hidden />
          <p className="font-display text-[clamp(2.4rem,5vw,3.8rem)] font-semibold leading-none tracking-tight">
            <Counter value={s.value} decimals={"decimals" in s ? s.decimals : 0} suffix={s.suffix} />
          </p>
          <p className="mt-4 font-mono text-[0.72rem] uppercase tracking-[0.16em] text-muted">{s.label}</p>
        </StaggerItem>
      ))}
    </Stagger>
  );
}

/** Tarjetas de soluciones con fotografía (sin iconos). */
export function SolutionsGrid() {
  return (
    <Stagger as="ul" className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4">
      {services.map((s) => (
        <StaggerItem as="li" key={s.key} className="h-full w-[80%] shrink-0 snap-start sm:w-auto">
          <Link href={`/servicios/#${s.key}`} className="card group flex h-full flex-col overflow-hidden transition duration-500 hover:-translate-y-1">
            <span className="relative block overflow-hidden">
              <img src={s.image} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-105" />
              {s.plan && (
                <span className="absolute left-3 top-3 rounded-full bg-black/65 px-2.5 py-1 font-mono text-[0.62rem] uppercase tracking-wider text-white backdrop-blur">
                  Desde plan {s.plan}
                </span>
              )}
            </span>
            <span className="flex flex-1 flex-col p-6">
              <span className="font-display text-lg font-semibold leading-snug">{s.title}</span>
              <span className="mt-2.5 text-[0.93rem] leading-relaxed text-muted">{s.text}</span>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-signal-300">
                Conocer más <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </span>
            </span>
          </Link>
        </StaggerItem>
      ))}
    </Stagger>
  );
}

/** Filas alternas imagen/texto para la página de Servicios. */
export function SolutionRows() {
  return (
    <div className="space-y-24 sm:space-y-32">
      {services.map((s, i) => (
        <article key={s.key} id={s.key} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal className={`overflow-hidden rounded-3xl ${i % 2 ? "lg:order-2" : ""}`}>
            <img src={s.image} alt={s.title} loading="lazy" className="aspect-[4/3] w-full object-cover transition duration-700 hover:scale-105" />
          </Reveal>
          <Reveal delay={0.1}>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-signal-300">
              {num(i)} · {s.plan ? `Disponible desde el plan ${s.plan}` : "Servicio"}
            </p>
            <h2 className="mt-4 text-[clamp(1.8rem,3.4vw,2.7rem)] font-semibold leading-[1.1]">{s.title}</h2>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted">{s.text}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={whatsappLink(`Hola, quiero información sobre ${s.title}`)}>Solicitar información</ButtonLink>
              <ButtonLink href="/planes/" variant="ghost">
                Ver planes
              </ButtonLink>
            </div>
          </Reveal>
        </article>
      ))}
    </div>
  );
}

/** Industrias: mosaicos fotográficos con el sector, el cliente y lo que usa (según su testimonio). */
export function Industries() {
  return (
    <Stagger as="ul" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
      {industries.map((ind, i) => (
        <StaggerItem as="li" key={ind.key} className={i < 2 ? "lg:col-span-3" : "lg:col-span-2"}>
          <Link href="/#clientes" className="group relative flex h-[22rem] flex-col justify-end overflow-hidden rounded-3xl p-6 sm:p-7">
            <img src={ind.image} alt="" loading="lazy" style={{ objectPosition: ind.pos }} className="absolute inset-0 size-full object-cover transition duration-[1.2s] ease-out group-hover:scale-110" />
            <span className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/0" />
            <span className="relative">
              <span className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-[#ff9a85]">Cliente: {ind.client}</span>
              <span className="mt-2 block font-display text-2xl font-semibold text-white">{ind.name}</span>
              <span className="mt-4 flex flex-wrap gap-2">
                {ind.tags.map((t) => (
                  <span key={t} className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs text-white backdrop-blur">
                    {t}
                  </span>
                ))}
              </span>
            </span>
          </Link>
        </StaggerItem>
      ))}
    </Stagger>
  );
}

/** Módulos de software: lista numerada, sin iconos. */
export function Modules() {
  return (
    <div id="modulos" className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
      <div className="lg:sticky lg:top-32 lg:self-start">
        <SectionHeading id="modulos-title" eyebrow={modulesIntro.eyebrow} title={modulesIntro.title} text={modulesIntro.text} />
        <Reveal delay={0.1} className="mt-8">
          <ButtonLink href={whatsappLink("Hola, quiero información sobre los módulos de software a la medida")}>Hablar con un asesor</ButtonLink>
        </Reveal>
      </div>
      <Stagger as="ol" className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2">
        {modules.map((m, i) => (
          <StaggerItem as="li" key={m.key} className="group relative bg-ink-850 p-7 transition hover:bg-ink-900">
            <span className="absolute left-0 top-7 h-8 w-[3px] origin-top scale-y-0 bg-signal transition-transform duration-500 group-hover:scale-y-100" aria-hidden />
            <span className="font-display text-3xl font-semibold text-signal/80">{num(i)}</span>
            <h3 className="mt-4 text-lg font-semibold leading-snug">{m.title}</h3>
            <p className="mt-2.5 text-[0.93rem] leading-relaxed text-muted">{m.text}</p>
            <p className="mt-5 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-muted">{m.tag}</p>
          </StaggerItem>
        ))}
      </Stagger>
    </div>
  );
}

/** Ventajas: fotografía del equipo + lista numerada (sin iconos). */
export function Advantages() {
  return (
    <div className="grid items-center gap-14 lg:grid-cols-2">
      <Reveal className="relative mx-auto w-full max-w-md lg:max-w-none">
        <div className="relative overflow-hidden rounded-3xl">
          <img src={asset("/images/equipo.webp")} alt="Equipo de SYSTEM REDGPS" width={900} height={1003} loading="lazy" className="aspect-[4/4.2] w-full object-cover" />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent p-7">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#ff9a85]">Girón · Santander</p>
            <p className="mt-1 font-display text-xl font-semibold text-white">Empresa santandereana</p>
          </div>
        </div>
      </Reveal>
      <div>
        <SectionHeading id="ventajas-title" eyebrow={advantagesIntro.eyebrow} title={advantagesIntro.title} text={advantagesIntro.text} />
        <Stagger as="ol" className="mt-10 divide-y divide-line border-y border-line">
          {advantages.map((a, i) => (
            <StaggerItem as="li" key={a.key} className="group flex items-baseline gap-6 py-5">
              <span className="font-mono text-sm text-signal-300">{num(i)}</span>
              <h3 className="font-display text-xl font-semibold transition group-hover:translate-x-1">{a.title}</h3>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </div>
  );
}

export function Plans() {
  return (
    <Stagger className="grid items-stretch gap-5 lg:grid-cols-3">
      {plans.map((p) => {
        const featured = Boolean(p.badge);
        return (
          <StaggerItem key={p.id} className="h-full">
            <SpotlightCard className={`card flex h-full flex-col p-8 transition duration-500 hover:-translate-y-1.5 sm:p-9 ${featured ? "glow-border lg:-my-4 lg:py-12" : ""}`}>
              <article className="relative flex h-full flex-col" aria-labelledby={`plan-${p.id}`}>
                <div className="flex items-center justify-between gap-3">
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">Plan</p>
                  {p.badge && <span className="rounded-full bg-signal px-3 py-1 text-[0.68rem] font-bold uppercase tracking-wider text-white">{p.badge}</span>}
                </div>
                <h3 id={`plan-${p.id}`} className="mt-3 text-4xl font-semibold">
                  {p.name}
                </h3>
                <p className="mt-3 min-h-12 text-muted">{p.subtitle}</p>
                {p.note && <p className="mt-1 font-mono text-xs text-signal-300">{p.note}</p>}
                <div className="my-7 h-px bg-line" />
                {p.inherits && <p className="mb-4 text-sm font-semibold">{p.inherits}, más:</p>}
                <ul className="space-y-3.5">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-[0.95rem]">
                      <Check className="mt-0.5 size-4 shrink-0 text-signal" strokeWidth={3} aria-hidden />
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-9">
                  <a href={planWhatsapp(p)} target="_blank" rel="noopener noreferrer" className={`btn w-full ${featured ? "btn-primary" : "btn-ghost"}`}>
                    Contactar por WhatsApp <ArrowUpRight className="size-4" aria-hidden />
                  </a>
                </div>
              </article>
            </SpotlightCard>
          </StaggerItem>
        );
      })}
    </Stagger>
  );
}

export function AppBand() {
  return (
    <div className="grid items-center gap-12 lg:grid-cols-2">
      <Reveal className="relative">
        <div className="absolute inset-6 rounded-full bg-route/20 blur-3xl" aria-hidden />
        <img src={asset("/images/app-movil.webp")} alt="Celular con el mapa de rastreo de la flota" width={900} height={900} loading="lazy" className="relative aspect-square w-full rounded-3xl object-cover" />
      </Reveal>
      <div>
        <SectionHeading id="app-title" eyebrow="App móvil · iOS y Android" title={mobileApp.title} text={mobileApp.text} />
        <Reveal delay={0.15} className="mt-9 flex flex-wrap gap-3">
          <ButtonLink href={whatsappLink("Hola, quiero conocer la app móvil de SYSTEM REDGPS")}>Solicitar demo gratuita</ButtonLink>
          <ButtonLink href={site.platformUrl} variant="ghost">
            Ingresar a la plataforma
          </ButtonLink>
        </Reveal>
      </div>
    </div>
  );
}

export function ContactSection({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" }) {
  const H = headingLevel;
  const items = [
    { icon: Mail, label: "Correo electrónico", value: site.contact.email, href: `mailto:${site.contact.email}` },
    { icon: WhatsAppIcon, label: "Teléfono / WhatsApp", value: site.contact.phone, href: whatsappLink() },
    { icon: MapPin, label: "Dirección", value: site.contact.address },
  ];
  return (
    <div id="contacto" className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
      <div>
        <Reveal>
          <p className="eyebrow">{contactIntro.eyebrow}</p>
          <H id="contacto-title" className="mt-4 text-[clamp(2rem,4vw,3.2rem)] font-semibold leading-[1.08]">
            {contactIntro.title}
          </H>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-muted">{contactIntro.text}</p>
        </Reveal>
        <Stagger as="ul" className="mt-9 space-y-3">
          {items.map(({ icon: Icon, label, value, href }) => {
            const inner = (
              <>
                <Icon className="size-5 shrink-0 text-signal" aria-hidden />
                <span className="min-w-0">
                  <span className="block font-mono text-[0.7rem] uppercase tracking-[0.16em] text-muted">{label}</span>
                  <span className="mt-0.5 block break-words font-medium">{value}</span>
                </span>
              </>
            );
            return (
              <StaggerItem as="li" key={label}>
                {href ? (
                  <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="card flex items-center gap-4 p-5 transition hover:-translate-y-0.5">
                    {inner}
                  </a>
                ) : (
                  <div className="card flex items-center gap-4 p-5">{inner}</div>
                )}
              </StaggerItem>
            );
          })}
        </Stagger>
        <Reveal delay={0.1} className="mt-3">
          <MapEmbed />
        </Reveal>
      </div>
      <Reveal delay={0.1}>
        <ContactForm />
      </Reveal>
    </div>
  );
}
