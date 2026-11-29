import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Layers, Sparkles } from "lucide-react";
import { RelatedPages } from "@/components/RelatedPages";
import { SchoolPartnershipCta } from "@/components/cta/SchoolPartnershipCta";
import { SubpageHero } from "@/components/forge/SubpageHero";
import { ForgeBgArcs, ForgeReveal, SectionHeader } from "@/components/forge/ForgeMotion";
import {
  BorderDrawFrame,
  PerspectiveFlipGrid,
  type CapabilityRowItem,
  type FlipCardItem,
} from "@/components/forge/ForgeCardLayouts";
import { competencies, evidenceHighlights, graduateProfile, portfolioItems } from "@/content/outcomes";
import { cta } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Student Outcomes & Portfolios | Anvaddya Orbit",
  description:
    "How learning becomes visible: portfolio-based evidence and six competencies — communication, critical thinking, systems thinking, collaboration, creativity, and technical making.",
  path: "/student-outcomes",
});

const rhythm = [
  {
    when: "Start of year",
    title: "A baseline",
    body: "Students reflect on where they are, alongside facilitator observations, so growth can be seen later.",
  },
  {
    when: "Through the year",
    title: "Documented work",
    body: "Artefacts, test results, and reflections are added as projects progress — including what didn't work.",
  },
  {
    when: "Showcase season",
    title: "A reviewed selection",
    body: "Students curate their strongest work and explain it to reviewers who ask questions about method and reasoning.",
  },
];

export default function OutcomesPage() {
  const portfolioLedger: CapabilityRowItem[] = portfolioItems.map((item, i) => ({
    num: String(i + 1).padStart(2, "0"),
    tag: "Artefact",
    title: item,
    body: "Captured during project cycles and indexed in the student's longitudinal archive.",
  }));

  const competencyFlips: FlipCardItem[] = competencies.map((c, i) => ({
    num: `0${i + 1}`,
    title: c.name,
    frontSummary: "Evaluated through authentic builds, team iterations, and viva explanations.",
    backLabel: "Shows Up In",
    backBody: c.evidence,
    icon: c.icon,
    surface: "dark",
  }));

  return (
    <div className="bg-[#FCFBF8] text-[#2B1810]">
      {/* HERO — UNIFIED ARCHITECTURAL BLUEPRINT SHELL */}
      <SubpageHero
        crumbs={[{ label: "Student Outcomes", href: "/student-outcomes" }]}
        railIndex={5}
        eyebrow="Student Outcomes · Portfolios & Competency Rubrics"
        title={
          <>
            Progress you can see.{" "}
            <br className="hidden sm:inline" />
            Skills students can{" "}
            <span className="font-[family-name:var(--font-serif)] italic font-normal text-[#F45A0A]">
              demonstrate
            </span>
          </>
        }
        intro="Orbit emphasises practical evidence: students document what they tried, what worked, what failed, what they learned, and how their thinking changed."
        asideTitle="Evidence Model"
        asideSubtitle="Portfolio-First Evaluation"
        asideStats={[
          { value: "8", label: "Documented artefact formats" },
          { value: "6", label: "Rubric-assessed competencies" },
          { value: "3", label: "Annual review milestones" },
          { value: "100%", label: "Process-over-rote evidence" },
        ]}
        asideNote="Every project leaves verifiable work — notebooks, prototypes, telemetry charts, and post-mortems — rather than test scores alone."
        actions={
          <>
            <Link
              href={cta.primary.href}
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-[#F45A0A] bg-[#F45A0A] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:bg-[#D94B06] hover:border-[#D94B06] active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-[#F45A0A] focus:ring-offset-2"
            >
              <span>{cta.primary.label}</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <Link
              href="/stream-choice"
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-[#2B1810/25] bg-white px-7 py-3.5 text-sm font-semibold text-[#2B1810] shadow-sm transition-all duration-150 hover:border-[#2B1810] hover:bg-[#E9D8C0/45] active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-[#2B1810] focus:ring-offset-2"
            >
              <span>How evidence informs choices</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
            </Link>

            <a
              href="#portfolio"
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-transparent px-5 py-3.5 text-sm font-semibold text-[#6A625C] transition-colors duration-150 hover:text-[#2B1810]"
            >
              <span>Explore Portfolio</span>
              <ArrowDown className="h-4 w-4 transition-transform duration-150 group-hover:translate-y-0.5" />
            </a>
          </>
        }
      />

      {/* SECTION 1: THE PORTFOLIO — FORGE LAYOUT G: SVG BORDER DRAW & CAPABILITY LEDGER */}
      <section id="portfolio" className="py-16 sm:py-24 border-b border-[#2B1810/12] bg-[#FCFBF8]" aria-labelledby="portfolio-title">
        <div className="mx-auto w-full max-w-[1720px] px-4 sm:px-8 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end mb-12">
            <div className="lg:col-span-7">
              <SectionHeader
                id="portfolio-title"
                eyebrow="The Portfolio · Accumulated Evidence"
                title={
                  <>
                    What a portfolio{" "}
                    <span className="font-[family-name:var(--font-serif)] italic font-normal text-[#F45A0A]">
                      may include
                    </span>
                  </>
                }
                intro="A portfolio is a growing record of real work. Its contents vary by stage and project."
              />
            </div>

            <div className="lg:col-span-5 flex flex-wrap gap-2 lg:justify-end">
              {evidenceHighlights.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#2B1810/12] bg-white px-3.5 py-1.5 text-xs font-medium text-[#4E4039]"
                >
                  <Sparkles className="h-3 w-3 text-[#F45A0A]" />
                  <span>{tag}</span>
                </span>
              ))}
            </div>
          </div>

          <BorderDrawFrame headerLabel="Portfolio Evidence Archive" items={portfolioLedger} />
        </div>
      </section>

      {/* SECTION 2: SIX CORE COMPETENCIES — FORGE LAYOUT C: 3D FLIP CARDS ON DARK CANVAS */}
      <section id="competencies" className="relative overflow-hidden bg-[#2B1810] text-white py-16 sm:py-24 border-b border-[#E9D8C0/16]" aria-labelledby="competency-title">
        <ForgeBgArcs tone="dark" />

        <div className="relative z-10 mx-auto w-full max-w-[1720px] px-4 sm:px-8 lg:px-12">
          <SectionHeader
            id="competency-title"
            tone="dark"
            eyebrow="Core Competencies · Demonstrated in Practice"
            title={
              <>
                Six competencies, seen through{" "}
                <span className="font-[family-name:var(--font-serif)] italic font-normal text-[#F45A0A]">
                  real work
                </span>
              </>
            }
            intro="Progress is reviewed against a competency rubric, using the evidence in each student's portfolio."
            className="mb-12"
          />

          <PerspectiveFlipGrid items={competencyFlips} columns={3} />
        </div>
      </section>

      {/* SECTION 3: ASSESSMENT RHYTHM — ARCHITECTURAL TIMELINE COLUMNS */}
      <section className="py-16 sm:py-24 border-b border-[#2B1810/12] bg-white" aria-labelledby="rhythm-title">
        <div className="mx-auto w-full max-w-[1720px] px-4 sm:px-8 lg:px-12">
          <SectionHeader
            id="rhythm-title"
            eyebrow="Assessment Rhythm · Continuous Evaluation"
            title={
              <>
                Portfolio-based,{" "}
                <span className="font-[family-name:var(--font-serif)] italic font-normal text-[#F45A0A]">
                  not
                </span>{" "}
                test-based
              </>
            }
            intro="The proposed model reviews progress through artefacts, demonstrations, presentations, and reflection rather than relying only on written tests."
            className="mb-12"
          />

          <ForgeReveal className="grid gap-10 md:grid-cols-3">
            {rhythm.map((r, i) => (
              <div
                key={r.title}
                className="border-t-2 border-[#F45A0A] pt-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className="font-bold uppercase tracking-[0.16em] text-[#F45A0A]">{r.when}</span>
                    <span className="text-[#6A625C] tabular-nums">Phase 0{i + 1}</span>
                  </div>
                  <h3 className="mt-4 text-2xl font-bold tracking-tight text-[#2B1810]">
                    {r.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-[#6A625C] text-sm sm:text-base">
                    {r.body}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#2B1810/12] flex items-center gap-2 text-xs font-mono text-[#6A625C]">
                  <Layers className="h-3.5 w-3.5 text-[#F45A0A]" />
                  <span>Iterative Portfolio Update</span>
                </div>
              </div>
            ))}
          </ForgeReveal>

          <div className="mt-12 rounded-2xl border border-[#2B1810/12] bg-[#FCFBF8] p-6 sm:p-8">
            <p className="text-xs sm:text-sm leading-relaxed text-[#6A625C]">
              <span className="font-bold text-[#2B1810]">Note on Certification: </span>
              Orbit&apos;s portfolio and rubric are designed to document learning. They are not a formal credential, and the programme does not promise external recognition or any admission advantage.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 4: GRADUATE PROFILE — CLEAN SPECIFICATION TABLE */}
      <section className="py-16 sm:py-24 border-b border-[#2B1810/12] bg-[#FCFBF8]" aria-labelledby="graduate-title">
        <div className="mx-auto w-full max-w-[1720px] px-4 sm:px-8 lg:px-12">
          <SectionHeader
            id="graduate-title"
            eyebrow="Graduate Profile · Aspirational Capabilities"
            title={
              <>
                What students{" "}
                <span className="font-[family-name:var(--font-serif)] italic font-normal text-[#F45A0A]">
                  grow into
                </span>
              </>
            }
            intro="What the programme is designed to help students develop — aspirations, not guarantees."
            className="mb-12"
          />

          <ForgeReveal className="overflow-hidden rounded-2xl border border-[#2B1810/12] bg-[#2B1810/12]">
            <div className="grid gap-px sm:grid-cols-2 lg:grid-cols-3">
              {graduateProfile.map((p, i) => (
                <div
                  key={p.name}
                  className="bg-white p-7 flex flex-col justify-between transition-colors hover:bg-[#FCFBF8]"
                >
                  <div>
                    <span className="font-mono text-xs font-bold text-[#F45A0A] tabular-nums">
                      0{i + 1} · Capability
                    </span>
                    <h3 className="mt-3 text-lg font-bold text-[#2B1810]">{p.name}</h3>
                  </div>
                  <p className="mt-2.5 text-sm text-[#6A625C] leading-relaxed">{p.body}</p>
                </div>
              ))}
            </div>
          </ForgeReveal>
        </div>
      </section>

      <RelatedPages from="outcomes" />
      <SchoolPartnershipCta />
    </div>
  );
}
