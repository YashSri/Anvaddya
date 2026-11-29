import type { Metadata } from "next";
import { ArrowDown } from "lucide-react";
import { Explorer } from "@/components/Explorer";
import { RelatedPages } from "@/components/RelatedPages";
import { SchoolPartnershipCta } from "@/components/cta/SchoolPartnershipCta";
import { SubpageHero } from "@/components/forge/SubpageHero";
import { SectionHeader } from "@/components/forge/ForgeMotion";
import { cta } from "@/content/site";
import { domains, tracks } from "@/content/tracks";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Technology & Real-World Domains | Anvaddya Orbit",
  description:
    "Five technology tracks — Robotics, IoT, AI & Data, Drones, and 3D Fabrication — applied across six real-world domains from agriculture to creative design.",
  path: "/technology-and-domains",
});

export default function TechnologyPage() {
  return (
    <div className="bg-[#FCFBF8] text-[#2B1810]">
      {/* HERO — UNIFIED ARCHITECTURAL BLUEPRINT SHELL */}
      <SubpageHero
        crumbs={[{ label: "Technology & Domains", href: "/technology-and-domains" }]}
        railIndex={3}
        eyebrow="Technology & Domains · 5 Tracks + 6 Problem Areas"
        title={
          <>
            Explore technology.{" "}
            <span className="font-[family-name:var(--font-serif)] italic font-normal text-[#F45A0A]">
              Apply it
            </span>{" "}
            to the world
          </>
        }
        intro="Orbit gives students opportunities to explore different technologies and apply them to meaningful problems. Students can begin with accessible, low-code or physical activities and progress toward more advanced technical work as their confidence grows."
        asideTitle="Lab Architecture"
        asideSubtitle="Hands-On Systems Matrix"
        asideStats={[
          { value: "5", label: "Core engineering tracks" },
          { value: "6", label: "Real-world domains" },
          { value: "0", label: "Prior coding barrier" },
          { value: "30+", label: "Progressive project paths" },
        ]}
        asideNote="Every technology build connects tools (robotics, IoT, AI, drones, CAD) to real civic, agricultural, health, and climate questions."
        actions={
          <>
            <a
              href="#tracks"
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-[#F45A0A] bg-[#F45A0A] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:bg-[#D94B06] hover:border-[#D94B06] active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-[#F45A0A] focus:ring-offset-2"
            >
              <span>See the five tracks</span>
              <ArrowDown className="h-4 w-4 transition-transform duration-150 group-hover:translate-y-0.5" />
            </a>

            <a
              href="#domains"
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-[#2B1810]/25 bg-white px-7 py-3.5 text-sm font-semibold text-[#2B1810] shadow-sm transition-all duration-150 hover:border-[#2B1810] hover:bg-[#E9D8C0]/45 active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-[#2B1810] focus:ring-offset-2"
            >
              <span>{cta.domains.label}</span>
              <ArrowDown className="h-4 w-4 transition-transform duration-150 group-hover:translate-y-0.5" />
            </a>
          </>
        }
      />

      {/* SECTION 1: TECHNOLOGY TRACKS — FORGE LAYOUT A: ASYMMETRIC BENTO CASCADE */}
      <section id="tracks" className="py-16 sm:py-24 border-b border-[#2B1810]/12 bg-[#FCFBF8]" aria-labelledby="tracks-title">
        <div className="mx-auto w-full max-w-[1720px] px-4 sm:px-8 lg:px-12">
          <SectionHeader
            id="tracks-title"
            eyebrow="Technology Tracks"
            title={
              <>
                Five tracks,{" "}
                <span className="font-[family-name:var(--font-serif)] italic font-normal text-[#F45A0A]">
                  no gatekeepers
                </span>
              </>
            }
            intro="No prior software or hardware experience is required. Select a track below to see what students explore and the kinds of projects it can lead to."
            className="mb-12"
          />

          <Explorer items={tracks} idPrefix="track" variant="bento" />
        </div>
      </section>

      {/* SECTION 2: REAL-WORLD DOMAINS — FORGE LAYOUT H2: DIAGONAL CORNER EXPANSION */}
      <section id="domains" className="py-16 sm:py-24 border-b border-[#2B1810]/12 bg-[#E9D8C0]/35" aria-labelledby="domains-title">
        <div className="mx-auto w-full max-w-[1720px] px-4 sm:px-8 lg:px-12">
          <SectionHeader
            id="domains-title"
            eyebrow="Real-World Domains"
            title={
              <>
                Six domains that give the{" "}
                <span className="font-[family-name:var(--font-serif)] italic font-normal text-[#F45A0A]">
                  work a reason
                </span>
              </>
            }
            intro="Technology builds are grounded in authentic problem areas. Select a domain below to see illustrative project ideas."
            className="mb-12"
          />

          <Explorer items={domains} idPrefix="domain" variant="corner" />

          <p className="mt-10 max-w-3xl font-mono text-xs text-[#6A625C] leading-relaxed">
            * Project ideas shown on this page are illustrative examples of the kind of work the programme is designed to support. They are not records of completed student projects.
          </p>
        </div>
      </section>

      <RelatedPages from="technology" />
      <SchoolPartnershipCta />
    </div>
  );
}
