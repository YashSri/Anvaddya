"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { COMPANY_MENTORS } from "@/content/mentorNetworks";
import { LogoCard } from "./LogoCard";

export function CompanyMentorsSection() {
  const row1 = COMPANY_MENTORS.slice(0, 4); // Wipro, Adobe, Google, Microsoft (or Vivo)
  const row2 = COMPANY_MENTORS.slice(4, 8); // Infosys, Nothing, Vivo, GSoC

  return (
    <div className="relative w-full">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-14 items-center">
        {/* =================================================================== */}
        {/* LEFT COLUMN: Editorial Headline, Subtext, & Minimalist CTA          */}
        {/* =================================================================== */}
        <div className="lg:col-span-5 xl:col-span-4 flex flex-col items-start pr-0 lg:pr-4 z-10">
          {/* Section Indicator Pill */}
          <div className="flex items-center gap-2 mb-3 sm:mb-4">
            <span className="h-2 w-2 rounded-full bg-[#F45A0A]" aria-hidden="true" />
            <span className="text-xs sm:text-[13px] font-bold tracking-[0.16em] uppercase text-[#F45A0A]">
              OUR MENTORS
            </span>
          </div>

          {/* Section Headline with Editorial Serif Italic Accent */}
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] xl:text-[48px] font-bold text-[#2B1810] leading-[1.12] tracking-tight">
            Mentors from <br />
            <span className="font-[family-name:var(--font-serif)] italic font-normal text-[#F45A0A] tracking-normal">
              leading companies
            </span>
          </h2>

          {/* Supporting Copy */}
          <p className="mt-4 sm:mt-5 text-sm sm:text-base text-[#6A625C] leading-relaxed max-w-sm sm:max-w-md font-normal">
            Our mentors bring experience from leading technology companies and
            open-source programmes.
          </p>

          {/* Minimalist Interactive CTA */}
          <Link
            href="/programme"
            className="group mt-6 sm:mt-8 inline-flex items-center gap-3 text-sm sm:text-base font-semibold text-[#2B1810] hover:text-[#F45A0A] transition-colors duration-200"
          >
            <span className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-[#F45A0A] text-white shadow-sm transition-transform duration-300 group-hover:scale-105 group-hover:translate-x-0.5">
              <ArrowRight className="h-4 w-4" />
            </span>
            <span>Our Company Network</span>
            <span
              className="hidden sm:inline-block h-px w-10 sm:w-14 bg-[#F45A0A]/40 transition-all duration-300 group-hover:w-20 group-hover:bg-[#F45A0A]"
              aria-hidden="true"
            />
          </Link>
        </div>

        {/* =================================================================== */}
        {/* RIGHT COLUMN: Art-Directed Parallelogram Logo Grid Layout           */}
        {/* =================================================================== */}
        <div className="lg:col-span-7 xl:col-span-8 w-full overflow-x-auto lg:overflow-visible pb-4 lg:pb-0 scrollbar-none">
          <div className="flex flex-col gap-4 sm:gap-5 min-w-[620px] lg:min-w-0 px-2 sm:px-4">
            {/* Row 1 - Parallelogram Cards */}
            <div className="flex items-center gap-4 sm:gap-5 lg:gap-6 pl-2 sm:pl-4">
              {row1.map((company, idx) => (
                <LogoCard
                  key={company.id}
                  name={company.name}
                  logo={company.logo}
                  alt={company.alt}
                  category={company.category}
                  priority={idx < 2}
                  className="w-[180px] sm:w-[210px] lg:w-[220px] xl:w-[235px] h-[90px] sm:h-[102px] lg:h-[108px]"
                />
              ))}
            </div>

            {/* Row 2 - Slightly Offset / Staggered Parallelogram Cards */}
            <div className="flex items-center gap-4 sm:gap-5 lg:gap-6 pl-8 sm:pl-12 lg:pl-14">
              {row2.map((company) => (
                <LogoCard
                  key={company.id}
                  name={company.name}
                  logo={company.logo}
                  alt={company.alt}
                  category={company.category}
                  className="w-[180px] sm:w-[210px] lg:w-[220px] xl:w-[235px] h-[90px] sm:h-[102px] lg:h-[108px]"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
