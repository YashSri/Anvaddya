"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface ExploreOrbitIntroProps {
  inView: boolean;
}

export function ExploreOrbitIntro({ inView }: ExploreOrbitIntroProps) {
  return (
    <div className="flex flex-col justify-between h-full pt-1">
      {/* Upper Area: Eyebrow, 2-line Headline, Description, and CTA */}
      <div>
        {/* Eyebrow */}
        <div className="explore-intro-elem flex items-center gap-2.5">
          <span className="h-1.5 w-1.5 bg-[#F45A0A]" />
          <span
            id="explore-title"
            className="font-mono text-xs font-medium uppercase tracking-[0.15em] text-[#F45A0A]"
          >
            Explore Orbit
          </span>
          <span className="h-px w-10 bg-[#F45A0A]/45" />
        </div>

        {/* Headline: "Find what matters to you" with Anvaddya Orange italic serif accent */}
        <h2 className="explore-intro-elem mt-6 font-sans text-4xl font-bold tracking-[-0.035em] text-[#FCFBF8] sm:text-5xl lg:text-[3.5rem] xl:text-[4.15rem] leading-[1.06]">
          <span className="block overflow-hidden">
            <span className="block">Find what</span>
          </span>
          <span className="block overflow-hidden">
            <span className="block">
              <span className="font-[family-name:var(--font-serif)] font-normal italic text-[#F45A0A]">matters</span>{" "}
              to you
            </span>
          </span>
        </h2>

        {/* Supporting Paragraph (Coffee Froth) */}
        <p className="explore-intro-elem mt-6 max-w-md text-base sm:text-lg leading-relaxed text-[#E9D8C0]">
          Each part of the programme has its own page. Start wherever is most useful.
        </p>

        {/* Functional CTA: Browse all sections */}
        <div className="explore-intro-elem mt-8 sm:mt-10 flex items-center gap-4">
          <Link
            href="/programme"
            className="group inline-flex items-center gap-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F45A0A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#2B1810] rounded-full"
            aria-label="Browse all programme sections"
          >
            {/* Solid orange circular arrow button */}
            <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F45A0A] text-white shadow-sm transition-all duration-200 group-hover:bg-[#D94B06] group-hover:scale-105 active:scale-95">
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </span>
            <span className="text-sm sm:text-base font-semibold text-[#FCFBF8] transition-colors duration-200 group-hover:text-[#F45A0A]">
              Browse all sections
            </span>
            {/* Extending horizontal orange connector */}
            <span className="hidden sm:inline-block h-0.5 w-16 bg-[#F45A0A]/50 transition-all duration-300 group-hover:w-28 group-hover:bg-[#F45A0A]" />
          </Link>
        </div>
      </div>

      {/* Bottom Area: Editorial Motif & Ecosystem Caption */}
      <div className="explore-intro-elem mt-12 sm:mt-20 pt-8 border-t border-[#E9D8C0]/16">
        {/* Stacked micro-text: IDEAS / PEOPLE / TECH / IMPACT */}
        <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#E9D8C0]/75 leading-relaxed">
          <p className="font-semibold text-[#FCFBF8]">IDEAS</p>
          <p>PEOPLE</p>
          <p>TECH</p>
          <p className="text-[#F45A0A]">IMPACT</p>
        </div>

        {/* Separator line and caption */}
        <div className="mt-4 pt-4 border-t border-[#E9D8C0]/12">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#E9D8C0]/75">
            A COMPLETE LEARNING ECOSYSTEM
          </span>
        </div>
      </div>
    </div>
  );
}
