import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { RelatedPages } from "@/components/RelatedPages";
import { SchoolPartnershipCta } from "@/components/cta/SchoolPartnershipCta";
import { SubpageHero } from "@/components/forge/SubpageHero";
import { ForgeBgArcs, ForgeReveal, SectionHeader } from "@/components/forge/ForgeMotion";
import {
  ColorInvertStepGrid,
  ZigZagSpineTimeline,
  type SpineStepItem,
  type StepProcessItem,
} from "@/components/forge/ForgeCardLayouts";
import { forgeLoop, seeTheScience, seeTheScienceExample, toolkit } from "@/content/learning";
import { cta } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "How We Learn | Anvaddya Orbit",
  description:
    "See-the-Science turns formulas into things students can observe and measure. The FORGE loop teaches students to understand a problem before rushing to a solution.",
  path: "/how-we-learn",
});

export default function HowWeLearnPage() {
  const stsSteps: StepProcessItem[] = seeTheScience.map((s) => ({
    title: s.step,
    body: s.body,
    tag: "Inquiry",
  }));

  const forgeSpineItems: SpineStepItem[] = forgeLoop.map((s, i) => ({
    badge: `Move 0${i + 1}`,
    title: s.step,
    subtitle: "Core FORGE Discipline",
    body: s.body,
    tags: i === 0 ? ["Observation", "User Context"] : i === 1 ? ["Divergent Ideation"] : i === 2 ? ["First Principles"] : ["MVP Build", "Validation"],
  }));

  return (
    <div className="bg-[#FCFBF8] text-[#2B1810]">
      {/* HERO — UNIFIED ARCHITECTURAL BLUEPRINT SHELL */}
      <SubpageHero
        crumbs={[{ label: "How We Learn", href: "/how-we-learn" }]}
        railIndex={4}
        eyebrow="How We Learn · Methodology & Pedagogy"
        title={
          <>
            Observe it. Build it.{" "}
            <span className="font-[family-name:var(--font-serif)] italic font-normal text-[#F45A0A]">
              Explain it
            </span>
          </>
        }
        intro="Two simple methods run through the programme: See-the-Science, which connects formulas to measurable reality, and the FORGE loop, which teaches students to slow down and understand a problem before solving it."
        asideTitle="Pedagogy Method"
        asideSubtitle="Lab & Inquiry Rhythm"
        asideStats={[
          { value: "5", label: "See-the-Science inquiry steps" },
          { value: "4", label: "FORGE problem-solving moves" },
          { value: "7", label: "Applied design toolkit methods" },
          { value: "NCERT", label: "Conceptually aligned builds" },
        ]}
        asideNote="Every experiment moves from real measurement to mathematical pattern before abstract formulas are introduced."
        actions={
          <>
            <a
              href="#see-the-science"
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-[#F45A0A] bg-[#F45A0A] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:bg-[#D94B06] hover:border-[#D94B06] active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-[#F45A0A] focus:ring-offset-2"
            >
              <span>See-the-Science</span>
              <ArrowDown className="h-4 w-4 transition-transform duration-150 group-hover:translate-y-0.5" />
            </a>

            <a
              href="#forge"
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-[#2B1810/25] bg-white px-7 py-3.5 text-sm font-semibold text-[#2B1810] shadow-sm transition-all duration-150 hover:border-[#2B1810] hover:bg-[#E9D8C0/45] active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-[#2B1810] focus:ring-offset-2"
            >
              <span>The FORGE loop</span>
              <ArrowDown className="h-4 w-4 transition-transform duration-150 group-hover:translate-y-0.5" />
            </a>
          </>
        }
      />

      {/* SECTION 1: SEE-THE-SCIENCE — FORGE LAYOUT E: COLOR-INVERTING STEP CARDS */}
      <section id="see-the-science" className="py-16 sm:py-24 border-b border-[#2B1810/12] bg-[#FCFBF8]" aria-labelledby="sts-title">
        <div className="mx-auto w-full max-w-[1720px] px-4 sm:px-8 lg:px-12">
          <SectionHeader
            id="sts-title"
            eyebrow="See-the-Science"
            title={
              <>
                Turn formulas into things you can{" "}
                <span className="font-[family-name:var(--font-serif)] italic font-normal text-[#F45A0A]">
                  observe
                </span>
              </>
            }
            intro="A formula stops being a string to memorise when students have measured it for themselves."
            className="mb-12"
          />

          <ColorInvertStepGrid items={stsSteps} columns={5} />

          {/* Illustrative Example Walkthrough Figure */}
          <ForgeReveal className="mt-12 rounded-2xl border border-[#2B1810/12] bg-white p-7 sm:p-10 shadow-[0_4px_20px_rgba(0,0,0,0.03)]">
            <div className="grid gap-8 lg:grid-cols-12 items-start">
              <div className="lg:col-span-4">
                <span className="inline-flex rounded-full border border-[#2B1810/12] bg-[#FCFBF8] px-3 py-1 font-mono text-[0.68rem] font-bold uppercase tracking-[0.14em] text-[#F45A0A]">
                  Illustrative Walkthrough
                </span>
                <h3 className="mt-4 text-2xl sm:text-3xl font-bold tracking-tight text-[#2B1810]">
                  The pendulum, measured
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#6A625C]">
                  A walk-through of how the five See-the-Science steps play out in a single practical laboratory session.
                </p>
              </div>

              <div className="lg:col-span-8 space-y-3.5 border-t border-[#2B1810/12] pt-6 lg:border-t-0 lg:border-l lg:pl-8 lg:pt-0">
                {seeTheScienceExample.map((line, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F45A0A] text-xs font-mono font-bold text-white mt-0.5 tabular-nums">
                      {i + 1}
                    </span>
                    <p className="text-sm leading-relaxed text-[#4E4039]">
                      <span className="font-bold text-[#2B1810]">{seeTheScience[i].step}: </span>
                      {line}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </ForgeReveal>
        </div>
      </section>

      {/* SECTION 2: THE FORGE LOOP — FORGE LAYOUT B: ZIG-ZAG SPINE TIMELINE */}
      <section id="forge" className="py-16 sm:py-24 border-b border-[#2B1810/12] bg-white" aria-labelledby="forge-title">
        <div className="mx-auto w-full max-w-[1720px] px-4 sm:px-8 lg:px-12">
          <SectionHeader
            id="forge-title"
            eyebrow="The FORGE Problem-Solving Loop"
            title={
              <>
                Solve the problem{" "}
                <span className="font-[family-name:var(--font-serif)] italic font-normal text-[#F45A0A]">
                  before
                </span>{" "}
                rushing to the solution
              </>
            }
            intro="Four structured moves that students repeat on every challenge — and get better at each time."
            className="mb-14"
          />

          <ZigZagSpineTimeline items={forgeSpineItems} />
        </div>
      </section>

      {/* SECTION 3: SUPPORTING METHODS & TOOLKIT (DEEP TERRACOTTA + ANIM-BG-04) */}
      <section className="relative overflow-hidden bg-[#2B1810] text-[#FCFBF8] py-16 sm:py-24 border-b border-[#E9D8C0/16]" aria-labelledby="toolkit-title">
        <ForgeBgArcs tone="dark" />

        <div className="relative z-10 mx-auto w-full max-w-[1720px] px-4 sm:px-8 lg:px-12">
          <SectionHeader
            id="toolkit-title"
            tone="dark"
            eyebrow="Supporting Methods & Toolkit"
            title={
              <>
                Seven structured habits for{" "}
                <span className="font-[family-name:var(--font-serif)] italic font-normal text-[#F45A0A]">
                  clearer thinking
                </span>
              </>
            }
            intro="Practical exercises students draw on during brainstorming, debugging, and jury reviews."
            className="mb-12"
          />

          <ForgeReveal className="divide-y divide-white/15 border-y border-white/15">
            {toolkit.map((t, i) => (
              <div
                key={t.name}
                className="grid gap-3 py-5 sm:grid-cols-12 sm:items-center transition-colors hover:bg-white/5 px-2 sm:px-4"
              >
                <span className="sm:col-span-2 font-mono text-xs font-bold text-[#F45A0A] tabular-nums">
                  TOOL 0{i + 1}
                </span>
                <p className="sm:col-span-4 font-bold text-lg text-white">{t.name}</p>
                <p className="sm:col-span-6 text-sm sm:text-base text-[#E9D8C0] leading-relaxed">{t.body}</p>
              </div>
            ))}
          </ForgeReveal>
        </div>
      </section>

      {/* SECTION 4: ACADEMIC ALIGNMENT */}
      <section className="py-16 sm:py-24 border-b border-[#2B1810/12] bg-[#FCFBF8]" aria-labelledby="alignment-title">
        <div className="mx-auto w-full max-w-[1720px] px-4 sm:px-8 lg:px-12">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <SectionHeader
                id="alignment-title"
                eyebrow="Academic Alignment"
                title={
                  <>
                    Designed to{" "}
                    <span className="font-[family-name:var(--font-serif)] italic font-normal text-[#F45A0A]">
                      complement
                    </span>{" "}
                    school learning
                  </>
                }
              />
            </div>

            <ForgeReveal className="lg:col-span-7 border-l-2 border-[#F45A0A] pl-6 sm:pl-10">
              <p className="text-base sm:text-xl leading-relaxed text-[#2B1810]">
                Orbit is designed to complement school learning. As a design principle, relevant builds are planned to connect with NCERT Physics, Chemistry, and Mathematics concepts that students meet in class.
              </p>
              <p className="mt-4 text-xs sm:text-sm leading-relaxed text-[#6A625C]">
                * This describes how the programme is designed. It is not a claim of formal endorsement or accreditation by any board or authority.
              </p>
              <div className="mt-8">
                <Link
                  href={cta.primary.href}
                  className="group inline-flex items-center justify-center gap-2 rounded-full border border-[#F45A0A] bg-[#F45A0A] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:bg-[#D94B06] hover:border-[#D94B06] active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-[#F45A0A] focus:ring-offset-2"
                >
                  <span>{cta.primary.label}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </ForgeReveal>
          </div>
        </div>
      </section>

      <RelatedPages from="howWeLearn" />
      <SchoolPartnershipCta />
    </div>
  );
}
