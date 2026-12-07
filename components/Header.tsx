"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { asset, industries, mainNav, services, site, whatsappLink } from "@/lib/site";

type MenuKey = "soluciones" | "industrias";

const isActive = (pathname: string, href: string) =>
  href.includes("#") ? false : href === "/" ? pathname === "/" : pathname.startsWith(href.replace(/\/$/, ""));

/** Contenido de los menús desplegables: miniaturas fotográficas en lugar de iconos. */
function MegaPanel({ menu, onNavigate }: { menu: MenuKey; onNavigate: () => void }) {
  if (menu === "soluciones")
    return (
      <div className="grid gap-8 lg:grid-cols-[1fr_300px]">
        <div>
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-muted">Servicios</p>
          <ul className="mt-4 grid grid-cols-2 gap-1">
            {services.map((s) => (
              <li key={s.key}>
                <Link href={`/servicios/#${s.key}`} onClick={onNavigate} className="group flex items-center gap-3.5 rounded-xl p-2.5 transition hover:bg-white/[0.05]">
                  <img src={s.image} alt="" loading="lazy" className="size-12 shrink-0 rounded-lg object-cover opacity-90 transition group-hover:opacity-100" />
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-fg">{s.title}</span>
                    <span className="mt-0.5 line-clamp-1 block text-xs text-muted">{s.text}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <Link href="/servicios/#modulos" onClick={onNavigate} className="group relative flex min-h-64 flex-col justify-end overflow-hidden rounded-2xl p-5">
          <img src={asset("/images/tecnico.webp")} alt="" loading="lazy" className="absolute inset-0 size-full object-cover transition duration-700 group-hover:scale-105" />
          <span className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/60 to-transparent" />
          <span className="relative">
            <span className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-signal-300">Plataforma y herramientas</span>
            <span className="mt-1.5 block font-display text-lg font-semibold leading-snug text-white">Módulos de software a la medida: PESV, RNDC, reportes y API</span>
            <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-white">
              Ver módulos <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden />
            </span>
          </span>
        </Link>
      </div>
    );
  return (
    <div>
      <p className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-muted">Industrias que atendemos</p>
      <ul className="mt-4 grid grid-cols-5 gap-3">
        {industries.map((i) => (
          <li key={i.key}>
            <Link href="/#industrias" onClick={onNavigate} className="group block">
              <span className="block overflow-hidden rounded-xl">
                <img src={i.image} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-105" />
              </span>
              <span className="mt-2.5 block text-sm font-semibold text-fg">{i.name}</span>
              <span className="block text-xs text-muted">Cliente: {i.client}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState<MenuKey | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setMenu(null);
  }, [pathname]);

  // Escape y clic fuera cierran menús
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setMenu(null);
      }
    };
    const onDown = (e: PointerEvent) => !headerRef.current?.contains(e.target as Node) && setMenu(null);
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  const hoverOpen = (m: MenuKey) => {
    clearTimeout(closeTimer.current);
    setMenu(m);
  };
  const hoverClose = () => {
    closeTimer.current = setTimeout(() => setMenu(null), 160);
  };

  return (
    <header ref={headerRef} className="fixed inset-x-0 top-0 z-50">
      <a href="#contenido" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-signal focus:px-4 focus:py-2 focus:text-white">
        Saltar al contenido
      </a>

      {/* Barra superior de utilidades (solo escritorio, se oculta al desplazarse) */}
      <div className={`hidden overflow-hidden bg-ink-950 transition-[height] duration-300 lg:block ${scrolled ? "h-0" : "h-9"}`}>
        <div className="container-x flex h-9 items-center justify-between text-xs text-muted">
          <p>
            Soporte técnico 24/7 ·{" "}
            <a href={`tel:${site.contact.phoneIntl}`} className="transition hover:text-fg">
              {site.contact.phone}
            </a>{" "}
            ·{" "}
            <a href={`mailto:${site.contact.email}`} className="transition hover:text-fg">
              {site.contact.email}
            </a>
          </p>
          <nav aria-label="Accesos rápidos" className="flex items-center gap-5">
            <Link href="/certificados/" className="transition hover:text-fg">
              Certificados
            </Link>
            <Link href="/politicas-de-privacidad/" className="transition hover:text-fg">
              Políticas
            </Link>
            <a href={site.platformUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-fg transition hover:text-signal-300">
              Ingresar a la plataforma <ArrowUpRight className="size-3.5" aria-hidden />
            </a>
          </nav>
        </div>
      </div>

      <div
        className={`border-b transition-[background-color,border-color] duration-500 ${
          scrolled || open || menu ? "border-line bg-ink-950/90 backdrop-blur-xl" : "border-transparent bg-ink-950/40 backdrop-blur-md"
        }`}
        onMouseLeave={hoverClose}
      >
        <div className="container-x flex h-[72px] items-center justify-between gap-6">
          <Link href="/" className="shrink-0" aria-label="SYSTEM REDGPS — inicio">
            <img src={asset("/images/logo-wide.webp")} alt="SYSTEM RedGPS" width={360} height={100} className="h-9 w-auto sm:h-10" />
          </Link>

          <nav aria-label="Principal" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {mainNav.map((item) => {
                const m = "menu" in item ? (item.menu as MenuKey) : null;
                const active = isActive(pathname, item.href);
                const base = `relative inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-[0.92rem] font-medium transition-colors ${
                  active || (m && menu === m) ? "text-white" : "text-muted hover:text-fg"
                }`;
                return (
                  <li key={item.label} onMouseEnter={() => (m ? hoverOpen(m) : setMenu(null))}>
                    {m ? (
                      <button type="button" className={base} aria-expanded={menu === m} aria-controls="mega-menu" onClick={() => setMenu(menu === m ? null : m)} data-sfx={menu === m ? "close" : "open"}>
                        {item.label}
                        <ChevronDown className={`size-3.5 transition-transform duration-300 ${menu === m ? "rotate-180" : ""}`} aria-hidden />
                      </button>
                    ) : (
                      <Link href={item.href} aria-current={active ? "page" : undefined} className={base}>
                        {item.label}
                      </Link>
                    )}
                    {active && <motion.span layoutId="nav-dot" className="mx-auto -mt-1 block h-[2px] w-5 rounded-full bg-signal" />}
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2.5">
            <a href={site.platformUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost hidden !px-5 !py-2.5 xl:inline-flex">
              Plataforma
            </a>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-primary hidden !px-5 !py-2.5 sm:inline-flex">
              Solicitar demo
              <ArrowUpRight className="size-4" aria-hidden />
            </a>
            <button
              type="button"
              className="grid size-10 place-items-center rounded-full border border-white/10 bg-white/[0.03] lg:hidden"
              aria-expanded={open}
              aria-controls="menu-movil"
              aria-label={open ? "Cerrar menú" : "Abrir menú"}
              data-sfx={open ? "close" : "open"}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        {/* Menú desplegable de escritorio */}
        <AnimatePresence>
          {menu && (
            <motion.div
              id="mega-menu"
              key={menu}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className="hidden border-t border-line lg:block"
              onMouseEnter={() => clearTimeout(closeTimer.current)}
            >
              <div className="container-x py-8">
                <MegaPanel menu={menu} onNavigate={() => setMenu(null)} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Menú móvil */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-movil"
            className="fixed inset-x-0 bottom-0 top-[72px] overflow-y-auto bg-ink-950 lg:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav aria-label="Menú móvil" className="container-x py-6">
              <ul>
                {mainNav.map((item, i) => {
                  const m = "menu" in item ? item.menu : null;
                  const sub = m === "soluciones" ? services.map((s) => ({ href: `/servicios/#${s.key}`, label: s.title })) : m === "industrias" ? industries.map((x) => ({ href: "/#industrias", label: x.name })) : null;
                  return (
                    <motion.li key={item.label} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.06 + i * 0.04 }} className="border-b border-line">
                      {sub ? (
                        <details className="acc group">
                          <summary className="flex cursor-pointer list-none items-center justify-between py-4 font-display text-2xl font-semibold" data-sfx="open">
                            {item.label}
                            <ChevronDown className="size-5 text-muted transition group-open:rotate-180" aria-hidden />
                          </summary>
                          <ul className="pb-4">
                            {sub.map((s) => (
                              <li key={s.label}>
                                <Link href={s.href} onClick={() => setOpen(false)} className="block py-2 text-muted transition hover:text-fg">
                                  {s.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </details>
                      ) : (
                        <Link href={item.href} onClick={() => setOpen(false)} className="block py-4 font-display text-2xl font-semibold">
                          {item.label}
                        </Link>
                      )}
                    </motion.li>
                  );
                })}
              </ul>
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
                <Link href="/certificados/">Certificados</Link>
                <Link href="/politicas-de-privacidad/">Políticas</Link>
                <a href={`tel:${site.contact.phoneIntl}`}>{site.contact.phone}</a>
              </div>
              <div className="mt-8 grid gap-3">
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-primary w-full">
                  Solicitar demo <ArrowUpRight className="size-4" aria-hidden />
                </a>
                <a href={site.platformUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost w-full">
                  Ingresar a la plataforma
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
