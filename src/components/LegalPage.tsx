import type { ReactNode } from "react";
import { Breadcrumbs } from "./Breadcrumbs";
import { ForgeReveal } from "./forge/ForgeMotion";

export type LegalSection = { id: string; title: string; body: ReactNode };

/** Readable, mobile-friendly layout for legal pages, aligned with the architectural Home system. */
export function LegalPage({
  title,
  href,
  updated,
  intro,
  sections,
}: {
  title: string;
  href: string;
  updated: string;
  intro: ReactNode;
  sections: LegalSection[];
}) {
  return (
    <div className="bg-[#FCFBF8] text-[#2B1810]">
      {/* Header Banner */}
      <section className="relative overflow-hidden border-b border-[#2B1810/12] bg-[#FCFBF8] pt-8 pb-14 sm:pt-12 sm:pb-16">
        <div className="pointer-events-none absolute inset-0 z-0 select-none overflow-hidden opacity-30" aria-hidden="true">
          <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="legal-grid" width="60" height="60" patternUnits="userSpaceOnUse">
                <circle cx="30" cy="30" r="0.75" fill="#2B1810" fillOpacity="0.22" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#legal-grid)" />
          </svg>
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1720px] px-4 sm:px-8 lg:px-12">
          <div className="max-w-4xl">
            <div className="mb-6">
              <Breadcrumbs trail={[{ label: title, href }]} />
            </div>

            <div className="flex items-center gap-2.5 mb-4">
              <span className="h-1.5 w-1.5 bg-[#F45A0A]" aria-hidden="true" />
              <span className="text-xs font-mono font-medium uppercase tracking-[0.16em] text-[#F45A0A]">
                Legal Policy · Governance & Compliance
              </span>
              <span className="h-px w-10 bg-[#F45A0A]/30" aria-hidden="true" />
            </div>

            <h1 className="font-sans text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#2B1810]">
              {title}
            </h1>

            <p className="mt-4 font-mono text-xs font-semibold text-[#6A625C] tabular-nums">
              Last updated: {updated}
            </p>

            <div className="mt-6 text-base sm:text-lg leading-relaxed text-[#6A625C]">
              {intro}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content & Sticky TOC */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="mx-auto w-full max-w-[1720px] px-4 sm:px-8 lg:px-12 grid gap-12 lg:grid-cols-12">
          <nav aria-label="On this page" className="lg:col-span-3">
            <div className="rounded-2xl border border-[#2B1810/12] bg-[#FCFBF8] p-6 lg:sticky lg:top-28">
              <h2 className="text-xs font-mono font-bold uppercase tracking-[0.16em] text-[#6A625C]">
                On This Page
              </h2>
              <ol className="mt-4 space-y-2 text-sm">
                {sections.map((s) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className="block py-1 text-[#6A625C] transition-colors hover:text-[#F45A0A]"
                    >
                      {s.title}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>

          <div className="legal max-w-3xl lg:col-span-9 space-y-12">
            {sections.map((s) => (
              <ForgeReveal key={s.id}>
                <section id={s.id} aria-labelledby={`${s.id}-title`} className="scroll-mt-28">
                  <h2
                    id={`${s.id}-title`}
                    className="text-2xl font-bold tracking-tight text-[#2B1810] pb-3 border-b border-[#2B1810/12]"
                  >
                    {s.title}
                  </h2>
                  <div className="mt-4 text-base leading-relaxed text-[#6A625C] space-y-4">
                    {s.body}
                  </div>
                </section>
              </ForgeReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
