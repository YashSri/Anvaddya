import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { JourneySelector } from "@/components/JourneySelector";
import { RelatedPages } from "@/components/RelatedPages";
import { SchoolPartnershipCta } from "@/components/cta/SchoolPartnershipCta";
import { SubpageHero } from "@/components/forge/SubpageHero";
import { ForgeReveal, SectionHeader } from "@/components/forge/ForgeMotion";
import { StackingLayerDeck, type StackDeckItem } from "@/components/forge/ForgeCardLayouts";
import { exploreHighlights, stages } from "@/content/journey";
import { cta } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Classes 1–12 Curriculum | Anvaddya Orbit",
  description:
    "Seven age-appropriate stages — Wonder, Mechanism, Explore, Discover, Sustain, Specialise, and Launch — from tactile curiosity in Class 1 to a documented capstone in Class 12.",
  path: "/curriculum",
});

export default function CurriculumPage() {
  const seniorStackItems: StackDeckItem[] = stages
    .filter((s) => s.senior)
    .map((s) => ({
      badge: `${s.classes} · ${s.short}`,
      title: s.name,
      body: s.summary,
      detail: `Rhythm: ${s.rhythm || "Fortnightly / Board-Aware"} · ${s.focus}`,
    }));

  return (
    <div className="bg-[#FCFBF8] text-[#2B1810]">
      {/* HERO — UNIFIED ARCHITECTURAL BLUEPRINT SHELL */}
      <SubpageHero
        crumbs={[{ label: "Curriculum", href: "/curriculum" }]}
        railIndex={2}
        eyebrow="Curriculum · Classes 1–12 Progression"
        title={
          <>
            The right kind of{" "}
            <span className="font-[family-name:var(--font-serif)] italic font-normal text-[#F45A0A]">
              challenge
            </span>{" "}
            at every stage
          </>
        }
        intro="Students do not need to begin as coders or engineers. Orbit starts with observation and making, then gradually introduces systems, technology, research, and independent problem-solving."
        asideTitle="Progression Arc"
        asideSubtitle="Age-Calibrated Technical Depth"
        asideStats={[
          { value: "7", label: "Distinct stage levels" },
          { value: "1–5", label: "Primary Wonder & Mechanism" },
          { value: "6–8", label: "Middle School Explore" },
          { value: "9–12", label: "Board-aware senior pathway" },
        ]}
        asideNote="Classes 10 and 12 shift to a lighter fortnightly cadence so board exam preparation remains protected."
        actions={
          <>
            <Link
              href={cta.primary.href}
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-[#F45A0A] bg-[#F45A0A] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:bg-[#D94B06] hover:border-[#D94B06] active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-[#F45A0A] focus:ring-offset-2"
            >
              <span>{cta.primary.label}</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <a
              href="#stages"
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-[#2B1810]/25 bg-white px-7 py-3.5 text-sm font-semibold text-[#2B1810] shadow-sm transition-all duration-150 hover:border-[#2B1810] hover:bg-[#E9D8C0]/45 active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-[#2B1810] focus:ring-offset-2"
            >
              <span>View all stages</span>
              <ArrowDown className="h-4 w-4 transition-transform duration-150 group-hover:translate-y-0.5" />
            </a>
          </>
        }
      />

      {/* SECTION 1: INTERACTIVE STAGE SELECTOR */}
      <section className="py-16 sm:py-24 border-b border-[#2B1810]/12 bg-[#E9D8C0]/30" aria-labelledby="selector-title">
        <div className="mx-auto w-full max-w-[1720px] px-4 sm:px-8 lg:px-12">
          <SectionHeader
            id="selector-title"
            eyebrow="Interactive Journey"
            title={
              <>
                Select a{" "}
                <span className="font-[family-name:var(--font-serif)] italic font-normal text-[#F45A0A]">
                  stage
                </span>
              </>
            }
            intro="Use the stages below — or your arrow keys — to move through the developmental journey from Class 1 through Class 12."
            className="mb-12"
          />

          <JourneySelector />
        </div>
      </section>

      {/* SECTION 2: AT A GLANCE — SEVEN STAGES TABLE */}
      <section id="stages" className="py-16 sm:py-24 border-b border-[#2B1810]/12 bg-white" aria-labelledby="stages-title">
        <div className="mx-auto w-full max-w-[1720px] px-4 sm:px-8 lg:px-12">
          <SectionHeader
            id="stages-title"
            eyebrow="At a Glance"
            title={
              <>
                Seven stages,{" "}
                <span className="font-[family-name:var(--font-serif)] italic font-normal text-[#F45A0A]">
                  one
                </span>{" "}
                journey
              </>
            }
            intro="Every stage readable at a glance, structured across developmental maturity and academic milestones."
            className="mb-12"
          />

          <ForgeReveal>
            <div className="overflow-hidden rounded-2xl border border-[#2B1810]/12 bg-white shadow-[0_4px_20px_rgba(0,0,0,0.03)]">
              <table className="w-full border-collapse text-left">
                <caption className="sr-only">Anvaddya Orbit curriculum stages by class</caption>
                <thead className="hidden bg-[#FCFBF8] border-b border-[#2B1810]/12 text-[#2B1810] md:table-header-group font-mono text-xs font-bold uppercase tracking-[0.16em]">
                  <tr>
                    <th scope="col" className="px-6 py-4.5">Stage & Classes</th>
                    <th scope="col" className="px-6 py-4.5">Developmental Focus</th>
                    <th scope="col" className="px-6 py-4.5">What It Involves</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#2B1810]/12">
                  {stages.map((s) => (
                    <tr key={s.id} className="block p-6 md:table-row md:p-0 transition-colors hover:bg-[#FCFBF8]">
                      <th scope="row" className="block md:table-cell md:px-6 md:py-6 md:align-top">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-bold text-[#F45A0A]">{s.classes}</span>
                        </div>
                        <span className="mt-1 block text-2xl font-bold tracking-tight text-[#2B1810]">{s.name}</span>
                        {s.senior && (
                          <span className="mt-2.5 inline-block rounded-full border border-[#2B1810]/12 bg-[#FCFBF8] px-2.5 py-0.5 font-mono text-[0.68rem] font-semibold text-[#2B1810]">
                            Senior Pathway
                          </span>
                        )}
                      </th>
                      <td className="mt-3 block font-semibold text-sm text-[#2B1810] md:table-cell md:px-6 md:py-6 md:align-top">
                        {s.focus}
                      </td>
                      <td className="mt-2 block text-sm leading-relaxed text-[#6A625C] md:table-cell md:px-6 md:py-6 md:align-top">
                        {s.involves.join(", ")}.
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </ForgeReveal>
        </div>
      </section>

      {/* SECTION 3: MIDDLE SCHOOL EXPLORE — OPEN ARCHITECTURAL COLUMNS */}
      <section className="py-16 sm:py-24 border-b border-[#2B1810]/12 bg-[#FCFBF8]" aria-labelledby="explore-title">
        <div className="mx-auto w-full max-w-[1720px] px-4 sm:px-8 lg:px-12">
          <SectionHeader
            id="explore-title"
            eyebrow="Middle School · Explore (Classes 6–8)"
            title={
              <>
                Structured thinking,{" "}
                <span className="font-[family-name:var(--font-serif)] italic font-normal text-[#F45A0A]">
                  before
                </span>{" "}
                screens
              </>
            }
            intro="In middle school, students engage with real problems without screen fatigue or coding gatekeepers. A few examples of how ideas are introduced:"
            className="mb-12"
          />

          <ForgeReveal className="grid gap-10 md:grid-cols-2">
            {exploreHighlights.map((h, i) => (
              <div
                key={h.title}
                className="border-t-2 border-[#F45A0A] pt-6 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-xs font-bold text-[#F45A0A] tracking-wider">
                    0{i + 1} · Field Practice
                  </span>
                  <h3 className="mt-3 text-xl sm:text-2xl font-bold tracking-tight text-[#2B1810]">
                    {h.title}
                  </h3>
                </div>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#6A625C]">
                  {h.body}
                </p>
              </div>
            ))}
          </ForgeReveal>
        </div>
      </section>

      {/* SECTION 4: SENIOR SCHOOL (CLASSES 9–12) — FORGE LAYOUT F: 3D STACKING LAYER DECK */}
      <section className="py-16 sm:py-24 border-b border-[#2B1810]/12 bg-white" aria-labelledby="senior-title">
        <div className="mx-auto w-full max-w-[1720px] px-4 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <SectionHeader
              id="senior-title"
              eyebrow="Senior School · Classes 9–12"
              title={
                <>
                  A deeper pathway,{" "}
                  <span className="font-[family-name:var(--font-serif)] italic font-normal text-[#F45A0A]">
                    timed
                  </span>{" "}
                  around boards
                </>
              }
              intro="The senior-school arc is shaped around adolescent development and board commitments. Engagement is stronger in Classes 9 and 11, and lighter and fortnightly in Classes 10 and 12 so board preparation stays protected."
            />
            <p className="font-mono text-xs text-[#6A625C] max-w-xs shrink-0">
              * Exact schedules are agreed with each school and can pause during major board-exam periods.
            </p>
          </div>

          <StackingLayerDeck items={seniorStackItems} />
        </div>
      </section>

      <RelatedPages from="curriculum" />
      <SchoolPartnershipCta />
    </div>
  );
}
