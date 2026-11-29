import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import { Icon } from "@/components/Icon";
import { RelatedPages } from "@/components/RelatedPages";
import { SchoolPartnershipCta } from "@/components/cta/SchoolPartnershipCta";
import { SubpageHero } from "@/components/forge/SubpageHero";
import { ForgeBgArcs, ForgeReveal, SectionHeader } from "@/components/forge/ForgeMotion";
import {
  BorderDrawFrame,
  FocusPerspectiveDeck,
  type CapabilityRowItem,
  type FocusDeckItem,
} from "@/components/forge/ForgeCardLayouts";
import { academicPriorities, deliveryModel, orbitPillars, partnershipIncludes, partnershipSteps } from "@/content/schools";
import { cta } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "School Partnerships | Anvaddya Orbit",
  description:
    "A practical innovation programme designed around your school — structured sessions, dedicated facilitators, teacher collaboration, and a clear student-development pathway.",
  path: "/for-schools",
});

export default function ForSchoolsPage() {
  const deliverablesLedger: CapabilityRowItem[] = partnershipIncludes.map((item, i) => ({
    num: String(i + 1).padStart(2, "0"),
    tag: "Included",
    title: item,
    body: "Delivered collaboratively with school leadership and faculty champions within scheduled school periods.",
  }));

  const onboardingDeck: FocusDeckItem[] = partnershipSteps.map((step, i) => ({
    num: `Phase 0${i + 1}`,
    title: step.title,
    body: step.body,
    icon: i === 0 ? "compass" : i === 1 ? "people" : "calendar",
    note: `Institutional Alignment · Step 0${i + 1}`,
  }));

  return (
    <div className="bg-[#FCFBF8] text-[#2B1810]">
      {/* HERO — UNIFIED ARCHITECTURAL BLUEPRINT SHELL */}
      <SubpageHero
        crumbs={[{ label: "For Schools", href: "/for-schools" }]}
        railIndex={7}
        eyebrow="For Schools · Institutional Partnerships"
        title={
          <>
            A practical innovation programme,{" "}
            <br className="hidden sm:inline" />
            designed around{" "}
            <span className="font-[family-name:var(--font-serif)] italic font-normal text-[#F45A0A]">
              your school
            </span>
          </>
        }
        intro="Anvaddya Orbit partners with schools to introduce sustained applied STEM and innovation learning through structured sessions, dedicated facilitators, teacher collaboration, and a clear student-development pathway."
        asideTitle="School Integration"
        asideSubtitle="Turnkey Timetable-Friendly Delivery"
        asideStats={[
          { value: "7", label: "Core deliverables included" },
          { value: "4", label: "Academic safeguard commitments" },
          { value: "0", label: "Added homework burden" },
          { value: "100%", label: "School-specific scheduling" },
        ]}
        asideNote="Runs inside existing activity, laboratory, or co-curricular slots with dedicated on-campus facilitators."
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
              href={cta.programme.href}
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-[#2B1810/25] bg-white px-7 py-3.5 text-sm font-semibold text-[#2B1810] shadow-sm transition-all duration-150 hover:border-[#2B1810] hover:bg-[#E9D8C0/45] active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-[#2B1810] focus:ring-offset-2"
            >
              <span>{cta.programme.label}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
            </Link>

            <a
              href="#partnership-scope"
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-transparent px-5 py-3.5 text-sm font-semibold text-[#6A625C] transition-colors duration-150 hover:text-[#2B1810]"
            >
              <span>View Scope</span>
              <ArrowDown className="h-4 w-4 transition-transform duration-150 group-hover:translate-y-0.5" />
            </a>
          </>
        }
      />

      {/* SECTION 1: PARTNERSHIP SCOPE — FORGE LAYOUT G: SVG BORDER-DRAWN FRAME & CAPABILITY ROWS */}
      <section id="partnership-scope" className="py-16 sm:py-24 border-b border-[#2B1810/12] bg-[#FCFBF8]" aria-labelledby="includes-title">
        <div className="mx-auto w-full max-w-[1720px] px-4 sm:px-8 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-12 items-end mb-12">
            <div className="lg:col-span-6">
              <SectionHeader
                id="includes-title"
                eyebrow="The Partnership · Comprehensive Scope"
                title={
                  <>
                    What the partnership{" "}
                    <span className="font-[family-name:var(--font-serif)] italic font-normal text-[#F45A0A]">
                      includes
                    </span>
                  </>
                }
                intro="Orbit provides an end-to-end framework: curriculum, dedicated on-campus facilitators, hardware kits, and portfolio evaluation systems — designed to work seamlessly with your school's existing timetable."
              />
            </div>

            <div className="lg:col-span-6">
              <p className="text-xs font-mono font-bold uppercase tracking-[0.16em] text-[#6A625C] mb-3">
                Core Delivery Pillars
              </p>
              <div className="flex flex-wrap gap-2">
                {orbitPillars.map((pillar) => (
                  <span
                    key={pillar}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#2B1810/12] bg-white px-3.5 py-1.5 text-xs font-medium text-[#4E4039]"
                  >
                    <Sparkles className="h-3 w-3 text-[#F45A0A]" />
                    <span>{pillar}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          <BorderDrawFrame headerLabel="Programme Deliverables & Commitments" items={deliverablesLedger} />
        </div>
      </section>

      {/* SECTION 2: HOW DELIVERY WORKS — ARCHITECTURAL 4-COLUMN EDITORIAL BAND */}
      <section className="py-16 sm:py-24 border-b border-[#2B1810/12] bg-white" aria-labelledby="delivery-title">
        <div className="mx-auto w-full max-w-[1720px] px-4 sm:px-8 lg:px-12">
          <SectionHeader
            id="delivery-title"
            eyebrow="Delivery Architecture · On-Campus Execution"
            title={
              <>
                Built to work{" "}
                <span className="font-[family-name:var(--font-serif)] italic font-normal text-[#F45A0A]">
                  with
                </span>{" "}
                schools
              </>
            }
            intro="Orbit works with school teams to fit the programme into the academic environment. Dedicated facilitators, structured resources, teacher collaboration, and planned learning milestones help make delivery consistent across the year."
            className="mb-12"
          />

          <ForgeReveal className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {deliveryModel.map((item, i) => (
              <div
                key={item.title}
                className="border-t-2 border-[#F45A0A] pt-6 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-xs font-bold text-[#F45A0A] tracking-wider tabular-nums">
                    0{i + 1} · Operations
                  </span>
                  <h3 className="mt-4 text-xl font-bold tracking-tight text-[#2B1810]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#6A625C]">
                    {item.body}
                  </p>
                </div>
              </div>
            ))}
          </ForgeReveal>
        </div>
      </section>

      {/* SECTION 3: ACADEMIC PROTECTION & SAFEGUARDS (DEEP TERRACOTTA + ANIM-BG-04) */}
      <section className="relative overflow-hidden bg-[#2B1810] text-[#FCFBF8] py-16 sm:py-24 border-b border-[#E9D8C0/16]" aria-labelledby="priorities-title">
        <ForgeBgArcs tone="dark" />

        <div className="relative z-10 mx-auto w-full max-w-[1720px] px-4 sm:px-8 lg:px-12">
          <SectionHeader
            id="priorities-title"
            tone="dark"
            eyebrow="Academic Safeguards · Complementary Integration"
            title={
              <>
                Protecting academics,{" "}
                <span className="font-[family-name:var(--font-serif)] italic font-normal text-[#F45A0A]">
                  not
                </span>{" "}
                competing with them
              </>
            }
            intro="Orbit is intended to operate through suitable co-curricular, laboratory, and activity periods. Delivery can be adjusted around examination commitments, with lighter engagement for board classes and pauses during major board-exam periods as agreed with the school."
            className="mb-12"
          />

          <ForgeReveal className="grid gap-8 sm:grid-cols-2 border-t border-white/15 pt-10">
            {academicPriorities.map((item, i) => (
              <div
                key={item.title}
                className="flex items-start gap-5 border-l-2 border-[#F45A0A] pl-5 sm:pl-6"
              >
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#E9D8C0]/20 bg-[#E9D8C0]/10 text-[#F45A0A]">
                  <Icon name={item.icon} className="h-5 w-5" />
                </span>
                <div>
                  <span className="font-mono text-xs font-bold text-[#F45A0A] tabular-nums">
                    Safeguard 0{i + 1}
                  </span>
                  <h3 className="mt-1 text-xl font-bold tracking-tight text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#E9D8C0] leading-relaxed">
                    {item.body}
                  </p>
                </div>
              </div>
            ))}
          </ForgeReveal>
        </div>
      </section>

      {/* SECTION 4: FOR SCHOOL LEADERSHIP & GOVERNANCE */}
      <section className="py-16 sm:py-24 border-b border-[#2B1810/12] bg-[#FCFBF8]" aria-labelledby="leadership-title">
        <div className="mx-auto w-full max-w-[1720px] px-4 sm:px-8 lg:px-12">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeader
                id="leadership-title"
                eyebrow="School Leadership · Visible Impact"
                title={
                  <>
                    Make practical learning{" "}
                    <span className="font-[family-name:var(--font-serif)] italic font-normal text-[#F45A0A]">
                      visible
                    </span>
                  </>
                }
              />
            </div>

            <ForgeReveal className="lg:col-span-7 border-l-2 border-[#F45A0A] pl-6 sm:pl-10 space-y-4">
              <p className="text-base sm:text-xl leading-relaxed text-[#2B1810]">
                The programme gives schools a structured way to make practical learning visible, create opportunities for faculty collaboration, and communicate student work to families.
              </p>
              <p className="text-sm sm:text-base leading-relaxed text-[#6A625C]">
                Implementation details are finalised with each school rather than assumed to be identical everywhere. Timetabling, dedicated spaces, and milestone alignments are agreed collaboratively with leadership.
              </p>
            </ForgeReveal>
          </div>
        </div>
      </section>

      {/* SECTION 5: GETTING STARTED — FORGE LAYOUT D: 3D PERSPECTIVE FOCUS DECK */}
      <section className="py-16 sm:py-24 border-b border-[#2B1810/12] bg-white" aria-labelledby="steps-title">
        <div className="mx-auto w-full max-w-[1720px] px-4 sm:px-8 lg:px-12">
          <SectionHeader
            id="steps-title"
            eyebrow="Getting Started · Onboarding Roadmap"
            title={
              <>
                How a partnership{" "}
                <span className="font-[family-name:var(--font-serif)] italic font-normal text-[#F45A0A]">
                  begins
                </span>
              </>
            }
            intro="Every partnership starts with understanding your campus context, existing academic rhythms, and student learning goals."
            className="mb-12"
          />

          <FocusPerspectiveDeck items={onboardingDeck} />

          <div className="mt-12">
            <Link
              href={cta.primary.href}
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-[#F45A0A] bg-[#F45A0A] px-8 py-4 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:bg-[#D94B06] hover:border-[#D94B06] active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-[#F45A0A] focus:ring-offset-2"
            >
              <span>{cta.primary.label}</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </section>

      <RelatedPages from="forSchools" />
      <SchoolPartnershipCta />
    </div>
  );
}
