"use client";

import React from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

export function TechnologyDomainsIntro({
  currentIndex,
  totalSlides,
  onPrev,
  onNext,
  canPrev,
  canNext,
}: {
  currentIndex: number;
  totalSlides: number;
  onPrev: () => void;
  onNext: () => void;
  canPrev: boolean;
  canNext: boolean;
}) {
  const currentNum = String(currentIndex + 1).padStart(2, "0");
  const totalNum = String(totalSlides).padStart(2, "0");
  const progressPercent = ((currentIndex + 1) / totalSlides) * 100;

  return (
    <div className="flex flex-col justify-between h-full py-1">
      {/* Top Editorial Narrative */}
      <div>
        {/* Eyebrow */}
        <div className="flex items-center gap-2.5">
          <span className="h-1.5 w-1.5 bg-[#F45A0A]" aria-hidden="true" />
          <span className="text-xs font-mono font-medium uppercase tracking-[0.15em] text-[#F45A0A]">
            Technology Domains
          </span>
          <span className="h-px w-8 bg-[#F45A0A]/30" aria-hidden="true" />
        </div>

        {/* Headline with signature serif accent */}
        <h2 className="mt-5 text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.08] tracking-[-0.03em] text-[#2B1810]">
          Explore our{" "}
          <span className="font-[family-name:var(--font-serif)] italic font-normal text-[#F45A0A]">
            domains
          </span>
        </h2>

        {/* Supporting copy */}
        <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#6A625C] max-w-sm">
          From sky to soil, from health to climate — students work on real-world challenges across diverse technology domains.
        </p>
      </div>

      {/* Bottom Controls Cluster */}
      <div className="mt-8 sm:mt-12 flex flex-col gap-4">
        {/* Previous and Next Buttons */}
        <div className="flex items-center gap-3">
          {/* Left Arrow Button */}
          <button
            type="button"
            onClick={onPrev}
            disabled={!canPrev}
            aria-label="Previous domain slide"
            className={`flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-150 active:scale-95 ${
              canPrev
                ? "border-[#2B1810]/25 text-[#2B1810] hover:border-[#2B1810] hover:bg-white"
                : "border-[#2B1810]/10 text-[#6A625C]/40 cursor-not-allowed opacity-50"
            }`}
          >
            <ArrowLeft className="h-4 w-4" />
          </button>

          {/* Right Arrow Button (Solid Orange) */}
          <button
            type="button"
            onClick={onNext}
            disabled={!canNext}
            aria-label="Next domain slide"
            className={`flex h-11 w-11 items-center justify-center rounded-full transition-all duration-150 shadow-sm active:scale-95 ${
              canNext
                ? "bg-[#F45A0A] text-white hover:bg-[#D94B06]"
                : "bg-[#E9D8C0] text-[#6A625C] cursor-not-allowed opacity-60"
            }`}
          >
            <ArrowRight className="h-4 w-4" />
          </button>

          {/* Slide Counter */}
          <div className="ml-2 font-mono text-xs font-semibold text-[#2B1810]">
            <span className="text-[#F45A0A]">{currentNum}</span>
            <span className="text-[#6A625C]/60 mx-1">/</span>
            <span className="text-[#6A625C]">{totalNum}</span>
          </div>

          {/* Thin Progress Indicator Line */}
          <div className="ml-1 h-[2px] w-16 bg-[#E9D8C0] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#F45A0A] transition-all duration-300 ease-out"
              style={{ width: `${progressPercent}%` }}
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
