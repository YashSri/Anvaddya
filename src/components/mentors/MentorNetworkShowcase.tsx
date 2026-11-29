"use client";

import React from "react";
import { CompanyMentorsSection } from "./CompanyMentorsSection";
import { InstitutionMentorsSection } from "./InstitutionMentorsSection";

export function MentorNetworkShowcase() {
  return (
    <section
      id="mentor-network"
      aria-label="Mentor Network and Institutional Ecosystem"
      className="relative overflow-hidden bg-[#FCFBF8] py-16 sm:py-20 lg:py-24 border-b border-[#2B1810]/12"
    >
      {/* =================================================================== */}
      {/* AMBIENT ORBITAL ARCS & ARCHITECTURAL NODAL MARKERS                  */}
      {/* =================================================================== */}
      <div
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
        aria-hidden="true"
      >
        <svg
          className="h-full w-full"
          viewBox="0 0 1600 900"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          {/* Top Orbital Arc */}
          <path
            d="M 50 180 C 350 -20 850 -20 1150 150 C 1300 240 1480 200 1600 120"
            stroke="#F45A0A"
            strokeWidth="0.85"
            strokeOpacity="0.25"
            fill="none"
          />

          {/* Center Dividing Orbital Arc */}
          <path
            d="M -50 510 C 250 480 650 440 900 480 C 1200 530 1450 460 1650 420"
            stroke="#F45A0A"
            strokeWidth="0.85"
            strokeOpacity="0.22"
            fill="none"
          />

          {/* Bottom Sweeping Orbital Arc */}
          <path
            d="M 50 560 C 450 780 1050 820 1450 630 C 1520 600 1580 610 1650 640"
            stroke="#F45A0A"
            strokeWidth="0.85"
            strokeOpacity="0.25"
            fill="none"
          />

          {/* Architectural Orange Nodes */}
          <rect x="420" y="125" width="8" height="8" fill="#F45A0A" />
          <rect x="712" y="38" width="8" height="8" fill="#F45A0A" />
          <rect x="1520" y="170" width="8" height="8" fill="#F45A0A" />
          <rect x="64" y="520" width="8" height="8" fill="#F45A0A" />
          <rect x="828" y="496" width="8" height="8" fill="#F45A0A" />
          <rect x="1520" y="435" width="8" height="8" fill="#F45A0A" />
        </svg>

        {/* Delicate Blueprint Micro-Grid */}
        <div className="absolute inset-0 opacity-15">
          <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern
                id="mentor-dots-grid"
                width="60"
                height="60"
                patternUnits="userSpaceOnUse"
              >
                <circle cx="30" cy="30" r="0.75" fill="#6A625C" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#mentor-dots-grid)" />
          </svg>
        </div>
      </div>

      {/* =================================================================== */}
      {/* MAIN CONTAINER CONTENT                                              */}
      {/* =================================================================== */}
      <div className="relative z-10 mx-auto w-full max-w-[1720px] px-4 sm:px-8 lg:px-12 xl:px-16">
        {/* Right Stage Index Indicator Rail */}
        <div
          className="hidden xl:flex flex-col items-center gap-2 absolute right-4 lg:right-6 top-[22%] z-20 pointer-events-none select-none text-[#6A625C]"
          aria-hidden="true"
        >
          <span className="text-[12px] font-semibold tracking-wider text-[#2B1810]">01</span>
          <span className="text-[12px] font-semibold tracking-wider text-[#6A625C]">02</span>
          <span className="h-px w-3 bg-[#2B1810]/20 my-0.5" />
        </div>

        {/* PART 1: Mentors from Leading Companies */}
        <div className="relative">
          <CompanyMentorsSection />
        </div>

        {/* Fine Editorial Connector between Sections */}
        <div className="relative my-14 sm:my-18 lg:my-22">
          <div className="h-px w-full bg-gradient-to-r from-transparent via-[#2B1810]/15 to-transparent" />
        </div>

        {/* PART 2: Mentors from Leading Institutions (Soft Coffee Froth Surface) */}
        <div className="relative rounded-3xl bg-[#E9D8C0]/35 px-4 py-10 sm:px-8 sm:py-12 border border-[#2B1810]/10">
          <InstitutionMentorsSection />
        </div>

        {/* =================================================================== */}
        {/* BOTTOM EDITORIAL METADATA STRIP                                     */}
        {/* =================================================================== */}
        <div className="mt-16 sm:mt-20 pt-6 sm:pt-8 border-t border-[#2B1810]/12 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs tracking-[0.18em] uppercase text-[#6A625C] font-medium select-none">
          <div className="flex items-center gap-2.5">
            <span>IDEAS</span>
            <span className="text-[#F45A0A] font-bold">•</span>
            <span>PEOPLE</span>
            <span className="text-[#F45A0A] font-bold">•</span>
            <span>IMPACT</span>
          </div>

          <div className="text-right">
            <span>A COMPLETE LEARNING ECOSYSTEM</span>
          </div>
        </div>
      </div>
    </section>
  );
}
