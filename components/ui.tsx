import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronRight } from "lucide-react";
import { Reveal } from "./motion";
import { hero, site } from "@/lib/site";

export function SectionHeading({
  eyebrow,
  title,
  text,
  align = "left",
  id,
}: {
  eyebrow: string;
  title: string;
  text?: string;
  align?: "left" | "center";
  id?: string;
}) {
  const center = align === "center";
  return (
    <Reveal className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id} className="mt-4 text-[clamp(2rem,4vw,3.2rem)] font-semibold leading-[1.08]">
        {title}
      </h2>
      {text && <p className={`mt-5 text-lg leading-relaxed text-muted ${center ? "mx-auto" : ""} max-w-xl`}>{text}</p>}
    </Reveal>
  );
}

/** Enlace con apariencia de botón; los externos abren en pestaña nueva. */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost";
  className?: string;
}) {
  const external = /^https?:/.test(href);
  const cls = `btn btn-${variant} group ${className}`;
  const Icon = external ? ArrowUpRight : ArrowRight;
  const content = (
    <>
      {children}
      <Icon className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-px" aria-hidden />
    </>
  );
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
      {content}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {content}
    </Link>
  );
}

/** Cabecera de páginas internas. */
export function PageHero({ eyebrow, title, text, crumb, image }: { eyebrow: string; title: string; text?: string; crumb: string; image?: string }) {
  return (
    <section className="relative overflow-hidden bg-ink-950 pt-header">
      {image && (
        <>
          <img src={image} alt="" className="absolute inset-0 size-full object-cover opacity-45" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/80 to-ink-950/30" aria-hidden />
        </>
      )}
      <div className="grid-bg fade-mask pointer-events-none absolute inset-0" aria-hidden />
      <div className="pointer-events-none absolute -left-40 top-0 size-[32rem] rounded-full bg-signal/15 blur-[120px]" aria-hidden />
      <div className="pointer-events-none absolute -right-40 top-20 size-[28rem] rounded-full bg-navy/25 blur-[120px]" aria-hidden />
      <div className="container-x relative pb-16 pt-16 sm:pb-20 sm:pt-24">
        <Reveal>
          <nav aria-label="Ruta de navegación" className="mb-8 font-mono text-xs text-muted">
            <ol className="flex items-center gap-1.5">
              <li>
                <Link href="/" className="transition hover:text-fg">
                  Inicio
                </Link>
              </li>
              <li aria-hidden>
                <ChevronRight className="size-3.5" />
              </li>
              <li aria-current="page" className="text-signal-300">
                {crumb}
              </li>
            </ol>
          </nav>
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-4 max-w-4xl text-[clamp(2.4rem,6vw,4.6rem)] font-semibold leading-[1.03]">{title}</h1>
          {text && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{text}</p>}
        </Reveal>
        <p className="mt-10 hidden font-mono text-[0.7rem] tracking-widest text-muted/60 sm:block" aria-hidden>
          LAT/LNG · {site.contact.coords} · GIRÓN, SANTANDER
        </p>
      </div>
    </section>
  );
}

/** Llamado a la acción final (reutiliza el mensaje principal del sitio original). */
export function CtaBand() {
  return (
    <section className="section bg-ink-950">
      <Reveal className="container-x">
        <div className="relative overflow-hidden rounded-[2rem] border border-line bg-ink-850 px-6 py-14 sm:px-14 sm:py-20">
          <div className="grid-bg fade-mask pointer-events-none absolute inset-0 opacity-70" aria-hidden />
          <div className="pointer-events-none absolute -right-24 -top-24 size-96 rounded-full bg-signal/25 blur-[100px]" aria-hidden />
          <div className="pointer-events-none absolute -right-16 top-1/2 hidden size-[26rem] -translate-y-1/2 rounded-full border border-white/10 lg:block" aria-hidden>
            <div className="absolute inset-10 rounded-full border border-white/10" />
            <div className="absolute inset-24 rounded-full border border-signal/40" />
            <div className="animate-radar absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,transparent_0deg,rgb(230_48_32/0.25)_40deg,transparent_60deg)]" />
          </div>
          <div className="relative max-w-2xl">
            <p className="eyebrow">{hero.eyebrow}</p>
            <h2 className="mt-4 text-[clamp(2rem,4.4vw,3.4rem)] font-semibold leading-[1.05]">
              {hero.titleLead} <span className="text-signal">{hero.titleAccent}</span>
            </h2>
            <p className="mt-5 text-lg text-muted">{hero.text}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href={hero.primary.href}>{hero.primary.label}</ButtonLink>
              <ButtonLink href={hero.secondary.href} variant="ghost">
                {hero.secondary.label}
              </ButtonLink>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
