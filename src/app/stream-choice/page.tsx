import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, ShieldCheck, Clock, Compass } from "lucide-react";
import { RelatedPages } from "@/components/RelatedPages";
import { SchoolPartnershipCta } from "@/components/cta/SchoolPartnershipCta";
import { SubpageHero } from "@/components/forge/SubpageHero";
import { ForgeBgArcs, ForgeReveal, SectionHeader } from "@/components/forge/ForgeMotion";
import {
  FocusPerspectiveDeck,
  StackingLayerDeck,
  type FocusDeckItem,
  type StackDeckItem,
} from "@/components/forge/ForgeCardLayouts";
import { cta } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Stream Choice & Future Pathways | Anvaddya Orbit",
  description:
    "The Stream Choice Studio helps students and families reflect on two years of documented project work before choosing subjects — guidance and reflection, not a prediction.",
  path: "/stream-choice",
});

const studioStackItems: StackDeckItem[] = [
  {
    badge: "Step 01 · Artefact Review",
    title: "Review accumulated project artefacts and reflections",
    body: "Bring together hands-on builds, lab measurements, and self-reflections across Classes 9 and 10.",
    detail: "Evidence Source: Longitudinal Orbit Portfolio",
  },
  {
    badge: "Step 02 · Pattern Mapping",
    title: "Identify patterns of interest and sustained engagement",
    body: "Look closely at which problems sustained genuine curiosity when difficulty rose — beyond exam marks.",
    detail: "Focus: Persistence & Intrinsic Curiosity",
  },
  {
    badge: "Step 03 · Subject Mapping",
    title: "Connect observed strengths to Science, Commerce, and Arts",
    body: "Discuss how those problem-solving patterns may relate to realistic subject combinations across streams.",
    detail: "Framing: Informed Options, Not Fixed Labels",
  },
  {
    badge: "Step 04 · Guided Dialogue",
    title: "Support a calm conversation among student, family, and facilitator",
    body: "Hold structured reflection sessions well before Class 10 board and subject-allocation deadlines.",
    detail: "Ownership: Student & Family Decision",
  },
];

const studioFocusDeck: FocusDeckItem[] = [
  {
    num: "01",
    title: "A two-year review",
    body: "Bringing together project work from Classes 9 and 10 to see where engagement was genuine and sustained.",
    icon: "folder",
    note: "Evidence-informed dialogue",
  },
  {
    num: "02",
    title: "Interests to subjects",
    body: "Exploring how the kinds of problems a student enjoys might connect to subject combinations — as options, not answers.",
    icon: "network",
    note: "Science · Commerce · Arts",
  },
  {
    num: "03",
    title: "A calm family conversation",
    body: "A facilitator sits with the student and family to talk through options well before pre-board pressure peaks.",
    icon: "people",
    note: "Pre-deadline reflection",
  },
];

export default function StreamChoicePage() {
  return (
    <div className="bg-[#FCFBF8] text-[#2B1810]">
      {/* HERO — UNIFIED ARCHITECTURAL BLUEPRINT SHELL */}
      <SubpageHero
        crumbs={[{ label: "Stream Choice & Pathways", href: "/stream-choice" }]}
        railIndex={6}
        eyebrow="Stream Choice · Future Pathways & Evidence Reflection"
        title={
          <>
            Make important choices with more than{" "}
            <span className="font-[family-name:var(--font-serif)] italic font-normal text-[#F45A0A]">
              guesswork
            </span>
          </>
        }
        intro="The Stream Choice Studio brings together a student's project experiences across Classes 9 and 10. The aim is to help the student and family reflect on sustained interests, demonstrated engagement, and the kinds of problems the student enjoys solving."
        asideTitle="Stream Choice Studio"
        asideSubtitle="Evidence-Backed Family Reflection"
        asideStats={[
          { value: "2 yrs", label: "Classes 9–10 project record" },
          { value: "4", label: "Guided reflection phases" },
          { value: "3", label: "Streams (Science, Commerce, Arts)" },
          { value: "0", label: "Automated predictions" },
        ]}
        asideNote="Designed for calm family-facilitator reflection before Class 10 subject deadlines — never an algorithm."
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
              href="/student-outcomes"
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-[#2B1810/25] bg-white px-7 py-3.5 text-sm font-semibold text-[#2B1810] shadow-sm transition-all duration-150 hover:border-[#2B1810] hover:bg-[#E9D8C0/45] active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-[#2B1810] focus:ring-offset-2"
            >
              <span>How portfolios work</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
            </Link>

            <a
              href="#studio-details"
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-transparent px-5 py-3.5 text-sm font-semibold text-[#6A625C] transition-colors duration-150 hover:text-[#2B1810]"
            >
              <span>Explore Studio</span>
              <ArrowDown className="h-4 w-4 transition-transform duration-150 group-hover:translate-y-0.5" />
            </a>
          </>
        }
      />

      {/* SECTION 1A: WHAT THE STUDIO DOES — FORGE LAYOUT F: 3D STACKING LAYER DECK */}
      <section id="studio-details" className="py-16 sm:py-24 border-b border-[#2B1810/12] bg-[#FCFBF8]" aria-labelledby="studio-title">
        <div className="mx-auto w-full max-w-[1720px] px-4 sm:px-8 lg:px-12">
          <SectionHeader
            id="studio-title"
            eyebrow="The Stream Choice Studio · Reflection Framework"
            title={
              <>
                What the studio{" "}
                <span className="font-[family-name:var(--font-serif)] italic font-normal text-[#F45A0A]">
                  does
                </span>
              </>
            }
            intro="By the middle of Class 10, families are asked to choose subject streams that shape higher secondary education. The studio replaces anxiety and speculation with two years of documented artefacts, test outcomes, and observed persistence."
            className="mb-12"
          />

          <StackingLayerDeck items={studioStackItems} />
        </div>
      </section>

      {/* SECTION 1B: 3 STUDIO PILLARS — FORGE LAYOUT D: 3D PERSPECTIVE FOCUS DECK */}
      <section className="py-16 sm:py-24 border-b border-[#2B1810/12] bg-white" aria-labelledby="pillars-title">
        <div className="mx-auto w-full max-w-[1720px] px-4 sm:px-8 lg:px-12">
          <SectionHeader
            id="pillars-title"
            eyebrow="Three Studio Pillars"
            title={
              <>
                Clarity built over{" "}
                <span className="font-[family-name:var(--font-serif)] italic font-normal text-[#F45A0A]">
                  two years
                </span>
              </>
            }
            intro="Hover or focus on any pillar to inspect how the reflection cycle operates before subject choices are finalised."
            className="mb-12"
          />

          <FocusPerspectiveDeck items={studioFocusDeck} />
        </div>
      </section>

      {/* SECTION 2: ETHICAL PRINCIPLE (DEEP TERRACOTTA + ANIM-BG-04) */}
      <section className="relative overflow-hidden bg-[#2B1810] text-[#FCFBF8] py-16 sm:py-24 border-b border-[#E9D8C0/16]" aria-labelledby="important-title">
        <ForgeBgArcs tone="dark" />

        <div className="relative z-10 mx-auto w-full max-w-[1720px] px-4 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 mb-6">
              <ShieldCheck className="h-4 w-4 text-[#F45A0A]" />
              <span className="text-xs font-mono font-bold uppercase tracking-[0.16em] text-[#E9D8C0]">
                Important Advisory Principle
              </span>
            </div>

            <h2 id="important-title" className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight tracking-tight text-[#FCFBF8]">
              Guidance and reflection,{" "}
              <span className="font-[family-name:var(--font-serif)] italic font-normal text-[#F45A0A]">
                not
              </span>{" "}
              an algorithm
            </h2>

            <p className="mt-6 text-base sm:text-lg text-[#E9D8C0] leading-relaxed">
              The studio does not determine a student&apos;s future or guarantee success in any particular stream. It gives students and families better evidence to think with — the decision remains theirs.
            </p>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 text-left border-t border-white/15 pt-8">
              <div className="border-l-2 border-[#F45A0A] pl-5">
                <span className="text-[0.68rem] font-mono font-bold uppercase tracking-[0.16em] text-[#F45A0A]">
                  What the studio provides
                </span>
                <p className="mt-2 text-sm text-[#E9D8C0] leading-relaxed">
                  Two years of empirical project notes, measured problem-solving stamina, and calm facilitated conversations.
                </p>
              </div>

              <div className="border-l-2 border-white/30 pl-5">
                <span className="text-[0.68rem] font-mono font-bold uppercase tracking-[0.16em] text-[#F45A0A]">
                  What it does not do
                </span>
                <p className="mt-2 text-sm text-[#E9D8C0] leading-relaxed">
                  No automated career profiling, no rigid psychometric labelling, and no promises of admissions or board scores.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: CLASSES 11–12 SENIOR PATHWAYS */}
      <section className="py-16 sm:py-24 border-b border-[#2B1810/12] bg-[#FCFBF8]" aria-labelledby="beyond-title">
        <div className="mx-auto w-full max-w-[1720px] px-4 sm:px-8 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-12 items-start">
            <div className="lg:col-span-5">
              <SectionHeader
                id="beyond-title"
                eyebrow="Classes 11–12 · Senior Specialisation"
                title={
                  <>
                    From specialisation to a{" "}
                    <span className="font-[family-name:var(--font-serif)] italic font-normal text-[#F45A0A]">
                      documented
                    </span>{" "}
                    portfolio
                  </>
                }
                intro="After stream choice, students go deeper: research-led projects in Class 11, then a capstone, expert review, and a presentation or viva in Class 12 — finishing with a documented portfolio they can use to reflect on their next steps."
              />
              <div className="mt-8">
                <Link
                  href="/curriculum"
                  className="group inline-flex items-center justify-center gap-2 rounded-full border border-[#2B1810/25] bg-white px-7 py-3.5 text-sm font-semibold text-[#2B1810] shadow-sm transition-all duration-150 hover:border-[#2B1810] hover:bg-[#E9D8C0/45] active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-[#2B1810] focus:ring-offset-2"
                >
                  <span>{cta.journey.label}</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>

            <ForgeReveal className="lg:col-span-7 grid gap-8 sm:grid-cols-2">
              <div className="border-t-2 border-[#F45A0A] pt-6">
                <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#F45A0A]">
                  <Compass className="h-4 w-4" />
                  <span>Class 11 · Deep Dive</span>
                </div>
                <h3 className="mt-4 text-2xl font-bold tracking-tight text-[#2B1810]">
                  Research-Led Projects
                </h3>
                <p className="mt-2.5 text-sm sm:text-base text-[#6A625C] leading-relaxed">
                  Students choose a single domain connected to their elected academic stream, working on authentic problem scopes under specialist mentorship.
                </p>
              </div>

              <div className="border-t-2 border-[#F45A0A] pt-6">
                <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#F45A0A]">
                  <Clock className="h-4 w-4" />
                  <span>Class 12 · Synthesis</span>
                </div>
                <h3 className="mt-4 text-2xl font-bold tracking-tight text-[#2B1810]">
                  Capstone & Oral Viva
                </h3>
                <p className="mt-2.5 text-sm sm:text-base text-[#6A625C] leading-relaxed">
                  A culminating prototype, rigorous defence before an expert review panel, and an archival portfolio that captures physical and intellectual growth.
                </p>
              </div>
            </ForgeReveal>
          </div>
        </div>
      </section>

      <RelatedPages from="streamChoice" />
      <SchoolPartnershipCta />
    </div>
  );
}
