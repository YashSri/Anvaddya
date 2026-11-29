import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { RelatedPages } from "@/components/RelatedPages";
import { SchoolPartnershipCta } from "@/components/cta/SchoolPartnershipCta";
import { SubpageHero } from "@/components/forge/SubpageHero";
import { ForgeBgArcs, SectionHeader } from "@/components/forge/ForgeMotion";
import {
  DrawerTiltGrid,
  ZigZagSpineTimeline,
  type DrawerTiltItem,
  type SpineStepItem,
} from "@/components/forge/ForgeCardLayouts";
import { events, masterclassFields } from "@/content/events";
import { cta } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Events & Experiences | Anvaddya Orbit",
  description:
    "The rhythm of the Orbit year: Summer Innovation Camp, October Challenge Camp, the January Innovation Expo & Symposium, and monthly Practitioner Masterclasses.",
  path: "/events",
});

export default function EventsPage() {
  const annualSpineItems: SpineStepItem[] = events.map((e, i) => ({
    badge: `Format 0${i + 1} · ${e.when}`,
    title: e.title,
    body: e.body,
    tags: e.tags,
  }));

  const masterclassDrawers: DrawerTiltItem[] = masterclassFields.map((m, i) => ({
    num: `0${i + 1}`,
    label: "Masterclass Field",
    title: m.title,
    body: m.body,
    drawerTitle: "Interactive Case Study",
    drawerNote: `${m.body} Students review authentic system constraints and live engineering trade-offs rather than generic career talks.`,
  }));

  return (
    <div className="bg-[#FCFBF8] text-[#2B1810]">
      {/* HERO — UNIFIED ARCHITECTURAL BLUEPRINT SHELL */}
      <SubpageHero
        crumbs={[{ label: "Events & Experiences", href: "/events" }]}
        railIndex={8}
        eyebrow="Events & Experiences · Annual Rhythm"
        title={
          <>
            A year with{" "}
            <span className="font-[family-name:var(--font-serif)] italic font-normal text-[#F45A0A]">
              moments
            </span>{" "}
            to share the work
          </>
        }
        intro="Signature formats give students regular opportunities to build intensively, collaborate across grades, and present their work to real audiences."
        asideTitle="Annual Calendar"
        asideSubtitle="Milestones & Live Showcases"
        asideStats={[
          { value: "4", label: "Signature annual formats" },
          { value: "6", label: "Practitioner field lenses" },
          { value: "Jan", label: "Annual Expo & Symposium" },
          { value: "Monthly", label: "Applied masterclasses" },
        ]}
        asideNote="Every event serves as a deadline and stage for students to test builds and defend reasoning."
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
              href="#annual-timeline"
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-[#2B1810/25] bg-white px-7 py-3.5 text-sm font-semibold text-[#2B1810] shadow-sm transition-all duration-150 hover:border-[#2B1810] hover:bg-[#E9D8C0/45] active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-[#2B1810] focus:ring-offset-2"
            >
              <span>Four Signature Formats</span>
              <ArrowDown className="h-4 w-4 transition-transform duration-150 group-hover:translate-y-0.5" />
            </a>

            <a
              href="#masterclasses"
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-transparent px-5 py-3.5 text-sm font-semibold text-[#6A625C] transition-colors duration-150 hover:text-[#2B1810]"
            >
              <span>Practitioner Masterclasses</span>
              <ArrowDown className="h-4 w-4 transition-transform duration-150 group-hover:translate-y-0.5" />
            </a>
          </>
        }
      />

      {/* SECTION 1: FOUR SIGNATURE FORMATS — FORGE LAYOUT B: ZIG-ZAG SPINE TIMELINE */}
      <section id="annual-timeline" className="py-16 sm:py-24 border-b border-[#2B1810/12] bg-[#FCFBF8]" aria-labelledby="formats-title">
        <div className="mx-auto w-full max-w-[1720px] px-4 sm:px-8 lg:px-12">
          <SectionHeader
            id="formats-title"
            eyebrow="Programme Formats · Annual Calendar"
            title={
              <>
                Four signature{" "}
                <span className="font-[family-name:var(--font-serif)] italic font-normal text-[#F45A0A]">
                  formats
                </span>
              </>
            }
            intro="These are planned programme components. Dates and details are confirmed with each partner school."
            className="mb-14"
          />

          <ZigZagSpineTimeline items={annualSpineItems} />
        </div>
      </section>

      {/* SECTION 2: PRACTITIONER MASTERCLASSES — FORGE LAYOUT H1: TILT + DRAWER OVERLAY */}
      <section id="masterclasses" className="relative overflow-hidden bg-[#2B1810] text-[#FCFBF8] py-16 sm:py-24 border-b border-[#E9D8C0/16]" aria-labelledby="masterclass-title">
        <ForgeBgArcs tone="dark" />

        <div className="relative z-10 mx-auto w-full max-w-[1720px] px-4 sm:px-8 lg:px-12">
          <SectionHeader
            id="masterclass-title"
            tone="dark"
            eyebrow="Practitioner Masterclasses · Applied Perspectives"
            title={
              <>
                Real challenges from people who{" "}
                <span className="font-[family-name:var(--font-serif)] italic font-normal text-[#F45A0A]">
                  do the work
                </span>
              </>
            }
            intro="Monthly structured sessions are designed to draw on practitioners from fields like these. No individual practitioners are named; sessions focus on authentic technical constraints."
            className="mb-12"
          />

          <DrawerTiltGrid items={masterclassDrawers} />
        </div>
      </section>

      <RelatedPages from="events" />
      <SchoolPartnershipCta />
    </div>
  );
}
