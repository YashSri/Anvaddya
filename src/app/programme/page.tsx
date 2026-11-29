import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, XCircle, Compass, Lightbulb, Scale } from "lucide-react";
import { RelatedPages } from "@/components/RelatedPages";
import { SchoolPartnershipCta } from "@/components/cta/SchoolPartnershipCta";
import { SubpageHero } from "@/components/forge/SubpageHero";
import { ForgeBgArcs, ForgeReveal, SectionHeader } from "@/components/forge/ForgeMotion";
import { BentoRevealGrid, PerspectiveFlipGrid, type BentoItem, type FlipCardItem } from "@/components/forge/ForgeCardLayouts";
import type { IconName } from "@/components/Icon";
import { graduateProfile } from "@/content/outcomes";
import { challenges, ecosystem } from "@/content/schools";
import { cta } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "The Orbit Programme | Anvaddya",
  description:
    "Anvaddya Orbit is a year-round applied learning layer that complements school academics — with hands-on projects, dedicated facilitators, and portfolio-based evidence.",
  path: "/programme",
});

const modelBentoItems: BentoItem[] = [
  {
    num: "01",
    tag: "Core Layer",
    title: "What Orbit is",
    body: "A year-round applied learning layer designed to sit smoothly alongside core school academics — turning curiosity into disciplined making.",
    icon: "compass",
    featured: true,
  },
  {
    num: "02",
    tag: "Delivery",
    title: "How it is delivered",
    body: "Scheduled school sessions, dedicated facilitators, teacher coordination, and structured resources.",
    icon: "calendar",
  },
  {
    num: "03",
    tag: "Progression",
    title: "How it progresses",
    body: "Foundational curiosity in early grades; systems thinking in middle school; domain exploration, specialisation, and capstones in senior school.",
    icon: "network",
  },
  {
    num: "04",
    tag: "Evidence",
    title: "How learning is documented",
    body: "Curated portfolios, physical project artefacts, presentations, technical research notes, and competency rubrics reviewed across the year.",
    icon: "folder",
    featured: true,
  },
];

const notList = [
  "Not a promise of guaranteed admissions",
  "Not a certificate-only programme",
  "Not a replacement for core school subjects",
  "Not a one-off workshop or short-term event",
];

const principles = [
  {
    num: "01",
    title: "Independent problem solvers",
    body: "Free thinking anchored in scientific rigour. We cultivate problem solvers rather than attaching career labels early.",
    icon: Compass,
  },
  {
    num: "02",
    title: "Agency over a forced path",
    body: "Entrepreneurship is treated as a mindset of agency and creation — not a destination every student must choose.",
    icon: Lightbulb,
  },
  {
    num: "03",
    title: "Integrity first",
    body: "No inflated promises and no shortcuts. What we describe is what students actually do, backed by the work itself.",
    icon: Scale,
  },
];

const ecosystemIcons: Record<string, IconName> = {
  "Students": "cap",
  "Teacher champions": "board",
  "Parents": "people",
  "Practitioners": "briefcase",
};

const ecosystemBackLabels: Record<string, string> = {
  "Students": "Active Builders",
  "Teacher champions": "Academic Bridge",
  "Parents": "Informed Support",
  "Practitioners": "Industry Context",
};

export default function ProgrammePage() {
  const ecosystemFlipItems: FlipCardItem[] = ecosystem.map((item, i) => ({
    num: String(i + 1).padStart(2, "0"),
    title: item.title,
    frontSummary: item.body,
    backLabel: ecosystemBackLabels[item.title] || "Community Role",
    backBody: `${item.body} Every stakeholder sees authentic project progress rather than abstract scores.`,
    icon: ecosystemIcons[item.title] || "cap",
    surface: "light",
  }));

  return (
    <div className="bg-[#FCFBF8] text-[#2B1810]">
      {/* HERO — UNIFIED ARCHITECTURAL BLUEPRINT SHELL */}
      <SubpageHero
        crumbs={[{ label: "The Programme", href: "/programme" }]}
        railIndex={1}
        eyebrow="The Programme · Overview"
        title={
          <>
            A connected journey from{" "}
            <span className="font-[family-name:var(--font-serif)] italic font-normal text-[#F45A0A]">
              exploration
            </span>{" "}
            to independent work
          </>
        }
        intro="Orbit combines age-appropriate learning, hands-on practice, technical exploration, real-world challenges, and evidence of student development. The level of complexity grows as students progress through school."
        asideTitle="Programme Blueprint"
        asideSubtitle="Classes 1–12 School Integration"
        asideStats={[
          { value: "12", label: "Classes covered (1 to 12)" },
          { value: "7", label: "Developmental stages" },
          { value: "6", label: "Real-world domains" },
          { value: "4", label: "Signature annual formats" },
        ]}
        asideNote="Runs within scheduled school timetables with zero added homework burden and verified student project portfolios."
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
              href={cta.journey.href}
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-[#2B1810/25] bg-white px-7 py-3.5 text-sm font-semibold text-[#2B1810] shadow-sm transition-all duration-150 hover:border-[#2B1810] hover:bg-[#E9D8C0/45] active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-[#2B1810] focus:ring-offset-2"
            >
              <span>{cta.journey.label}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
            </Link>
          </>
        }
      />

      {/* SECTION 1: THE CHALLENGE — EDITORIAL TWO-COLUMN LIST */}
      <section className="py-16 sm:py-24 border-b border-[#2B1810/12] bg-[#FCFBF8]" aria-labelledby="challenge-title">
        <div className="mx-auto w-full max-w-[1720px] px-4 sm:px-8 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16 items-start">
            <div className="lg:col-span-5">
              <SectionHeader
                id="challenge-title"
                eyebrow="The Challenge"
                title={
                  <>
                    Learning should go{" "}
                    <span className="font-[family-name:var(--font-serif)] italic font-normal text-[#F45A0A]">
                      beyond
                    </span>{" "}
                    the textbook
                  </>
                }
                intro="Students build important academic foundations at school. Orbit adds a structured opportunity to apply those foundations: to test ideas, work through constraints, learn from failure, and explore fields before making important academic choices."
              />
            </div>

            <ForgeReveal className="lg:col-span-7">
              <div className="divide-y divide-[#2B1810/12] border-y border-[#2B1810/12]">
                {challenges.map((c, i) => (
                  <div
                    key={c.title}
                    className="group grid gap-4 py-6 sm:grid-cols-12 sm:items-start transition-colors hover:bg-white/70 px-2 sm:px-4"
                  >
                    <span className="sm:col-span-2 font-mono text-sm font-bold text-[#F45A0A] tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="sm:col-span-4 text-lg font-bold tracking-tight text-[#2B1810] group-hover:text-[#F45A0A] transition-colors">
                      {c.title}
                    </h3>
                    <p className="sm:col-span-6 text-sm sm:text-base leading-relaxed text-[#6A625C]">
                      {c.body}
                    </p>
                  </div>
                ))}
              </div>
            </ForgeReveal>
          </div>
        </div>
      </section>

      {/* SECTION 2: THE MODEL — FORGE LAYOUT A: ASYMMETRIC BENTO GRID */}
      <section className="py-16 sm:py-24 border-b border-[#2B1810/12] bg-white" aria-labelledby="model-title">
        <div className="mx-auto w-full max-w-[1720px] px-4 sm:px-8 lg:px-12">
          <SectionHeader
            id="model-title"
            eyebrow="The Model"
            title={
              <>
                One programme,{" "}
                <span className="font-[family-name:var(--font-serif)] italic font-normal text-[#F45A0A]">
                  year-round
                </span>
              </>
            }
            intro="Orbit is a continuous, school-embedded programme — not a one-off event. Here is how it fits together across the academic year."
            className="mb-12"
          />

          <BentoRevealGrid items={modelBentoItems} />
        </div>
      </section>

      {/* SECTION 3: CLEAR BOUNDARIES — DEEP TERRACOTTA + ANIM-BG-04 */}
      <section className="relative overflow-hidden bg-[#2B1810] text-[#FCFBF8] py-16 sm:py-24 border-b border-[#E9D8C0/16]" aria-labelledby="not-title">
        <ForgeBgArcs tone="dark" />

        <div className="relative z-10 mx-auto w-full max-w-[1720px] px-4 sm:px-8 lg:px-12">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <SectionHeader
                id="not-title"
                tone="dark"
                eyebrow="Clear Boundaries"
                title={
                  <>
                    What Orbit is{" "}
                    <span className="font-[family-name:var(--font-serif)] italic font-normal text-[#F45A0A]">
                      not
                    </span>
                  </>
                }
                intro="Being clear about what we don't promise is part of how we earn trust with schools, academic leadership, and families."
              />
            </div>

            <ForgeReveal className="lg:col-span-7 grid gap-3.5">
              {notList.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-4 rounded-xl border border-[#E9D8C0]/18 bg-[#E9D8C0]/8 px-5 sm:px-6 py-4 text-base sm:text-lg text-[#FCFBF8] font-medium transition-colors hover:bg-[#E9D8C0]/14"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E9D8C0]/12 text-[#F45A0A]">
                    <XCircle className="h-5 w-5" />
                  </span>
                  <span>{item}</span>
                </div>
              ))}
            </ForgeReveal>
          </div>
        </div>
      </section>

      {/* SECTION 4: GUIDING PHILOSOPHY — ARCHITECTURAL TYPOGRAPHIC COLUMNS */}
      <section className="py-16 sm:py-24 border-b border-[#2B1810/12] bg-[#FCFBF8]" aria-labelledby="principles-title">
        <div className="mx-auto w-full max-w-[1720px] px-4 sm:px-8 lg:px-12">
          <SectionHeader
            id="principles-title"
            eyebrow="Guiding Philosophy"
            title={
              <>
                Rigour without narrow{" "}
                <span className="font-[family-name:var(--font-serif)] italic font-normal text-[#F45A0A]">
                  career boxes
                </span>
              </>
            }
            intro="Students should remain students: curious, rigorous, adaptable, and with genuine agency."
            className="mb-12"
          />

          <ForgeReveal className="grid gap-10 md:grid-cols-3">
            {principles.map((p) => {
              const IconComp = p.icon;
              return (
                <div
                  key={p.title}
                  className="border-t-2 border-[#F45A0A] pt-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between text-[#F45A0A]">
                      <span className="font-mono text-xs font-bold tracking-wider">
                        {p.num} · Philosophy
                      </span>
                      <IconComp className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-2xl font-bold tracking-tight text-[#2B1810]">
                      {p.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#6A625C]">
                    {p.body}
                  </p>
                </div>
              );
            })}
          </ForgeReveal>
        </div>
      </section>

      {/* SECTION 5: WHO STUDENTS GROW INTO — 6-ROW NUMBERED SPECIFICATION MATRIX */}
      <section className="py-16 sm:py-24 border-b border-[#2B1810/12] bg-white" aria-labelledby="profile-title">
        <div className="mx-auto w-full max-w-[1720px] px-4 sm:px-8 lg:px-12">
          <SectionHeader
            id="profile-title"
            eyebrow="Who Students Grow Into"
            title={
              <>
                Six capabilities the programme is{" "}
                <span className="font-[family-name:var(--font-serif)] italic font-normal text-[#F45A0A]">
                  designed
                </span>{" "}
                to develop
              </>
            }
            intro="These describe what the senior-school journey aims to build. Every student's path is different, and growth shows up in their own documented work."
            className="mb-12"
          />

          <ForgeReveal className="overflow-hidden rounded-2xl border border-[#2B1810/12] bg-[#FCFBF8]">
            <div className="grid md:grid-cols-2 divide-y md:divide-y-0 md:gap-px bg-[#2B1810/12]">
              {graduateProfile.map((g, i) => (
                <div
                  key={g.name}
                  className="bg-white p-7 sm:p-8 flex flex-col justify-between transition-colors hover:bg-[#FCFBF8]"
                >
                  <div>
                    <div className="flex items-center justify-between font-mono text-xs">
                      <span className="font-bold text-[#F45A0A] tabular-nums">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="text-[#6A625C] uppercase tracking-wider">Capability</span>
                    </div>
                    <h3 className="mt-3 text-xl font-bold tracking-tight text-[#2B1810]">
                      {g.name}
                    </h3>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#6A625C]">
                    {g.body}
                  </p>
                </div>
              ))}
            </div>
          </ForgeReveal>
        </div>
      </section>

      {/* SECTION 6: THE ECOSYSTEM — FORGE LAYOUT C: 3D PERSPECTIVE FLIP CARDS */}
      <section className="py-16 sm:py-24 border-b border-[#2B1810/12] bg-[#FCFBF8]" aria-labelledby="ecosystem-title">
        <div className="mx-auto w-full max-w-[1720px] px-4 sm:px-8 lg:px-12">
          <SectionHeader
            id="ecosystem-title"
            eyebrow="The Ecosystem"
            title={
              <>
                No one left{" "}
                <span className="font-[family-name:var(--font-serif)] italic font-normal text-[#F45A0A]">
                  outside
                </span>{" "}
                the loop
              </>
            }
            intro="Orbit involves the whole school community, so student work is seen, supported, and questioned."
            className="mb-12"
          />

          <PerspectiveFlipGrid items={ecosystemFlipItems} columns={4} />
        </div>
      </section>

      <RelatedPages from="programme" />
      <SchoolPartnershipCta />
    </div>
  );
}
