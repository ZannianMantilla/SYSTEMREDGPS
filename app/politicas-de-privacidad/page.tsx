import type { Metadata } from "next";
import { Plus } from "lucide-react";
import { Stagger, StaggerItem } from "@/components/motion";
import { PageHero } from "@/components/ui";
import { Band } from "@/components/sections";
import { privacy } from "@/lib/site";

export const metadata: Metadata = {
  title: "Política de Protección de Datos",
  description:
    "Política de tratamiento de datos personales (Habeas Data) de SYSTEM REDGPS S.A.S, conforme a la Ley 1581 de 2012 y el Decreto 1377 de 2013.",
  alternates: { canonical: "/politicas-de-privacidad/" },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero crumb="Políticas" eyebrow={privacy.subtitle} title={privacy.title} />
      <Band label="Contenido de la política">
        <div className="mx-auto max-w-4xl">
        <Stagger className="space-y-3">
          {privacy.sections.map((s, i) => (
            <StaggerItem key={s.title}>
              <details className="acc group card overflow-hidden open:border-signal/40" open={i === 0}>
                <summary className="flex cursor-pointer list-none items-center gap-5 p-5 transition hover:bg-white/[0.02] sm:p-6" data-sfx="open">
                  <span className="font-mono text-xs text-signal-300">{String(i + 1).padStart(2, "0")}</span>
                  <h2 className="flex-1 text-lg font-semibold">{s.title}</h2>
                  <span className="grid size-9 shrink-0 place-items-center rounded-full border border-white/10 transition duration-300 group-open:rotate-45 group-open:border-signal group-open:bg-signal">
                    <Plus className="size-4" aria-hidden />
                  </span>
                </summary>
                <div className="space-y-3 px-5 pb-6 leading-relaxed text-muted sm:px-6 sm:pl-[4.25rem]">
                  {s.body?.map((p) => <p key={p}>{p}</p>)}
                  {s.lines && (
                    <address className="not-italic">
                      {s.lines.map((l, j) => (
                        <span key={l} className={`block ${j === 0 ? "font-semibold text-fg" : ""}`}>
                          {l}
                        </span>
                      ))}
                    </address>
                  )}
                  {s.list && (
                    <ul className="space-y-1.5">
                      {s.list.map((l) => (
                        <li key={l} className="flex gap-3">
                          <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-signal" aria-hidden />
                          {l}
                        </li>
                      ))}
                    </ul>
                  )}
                  {s.footer && <p className="font-semibold text-fg">{s.footer}</p>}
                </div>
              </details>
            </StaggerItem>
          ))}
        </Stagger>
        </div>
      </Band>
    </>
  );
}
