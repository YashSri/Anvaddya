"use client";

import React, { useRef, useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ACADEMIC_INSTITUTIONS } from "@/content/mentorNetworks";
import { LogoCard } from "./LogoCard";

export function InstitutionMentorsSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeftState, setScrollLeftState] = useState(0);

  const checkScrollability = useCallback(() => {
    if (!trackRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = trackRef.current;
    setCanScrollLeft(scrollLeft > 4);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 8);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    checkScrollability();
    el.addEventListener("scroll", checkScrollability, { passive: true });
    window.addEventListener("resize", checkScrollability);
    return () => {
      el.removeEventListener("scroll", checkScrollability);
      window.removeEventListener("resize", checkScrollability);
    };
  }, [checkScrollability]);

  const handlePrev = () => {
    if (!trackRef.current) return;
    const cardWidth = 240;
    trackRef.current.scrollBy({
      left: -cardWidth * 1.5,
      behavior: "smooth",
    });
  };

  const handleNext = () => {
    if (!trackRef.current) return;
    const cardWidth = 240;
    trackRef.current.scrollBy({
      left: cardWidth * 1.5,
      behavior: "smooth",
    });
  };

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      handlePrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      handleNext();
    }
  };

  // Mouse drag handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    if (!trackRef.current) return;
    setIsDragging(true);
    setStartX(e.pageX - trackRef.current.offsetLeft);
    setScrollLeftState(trackRef.current.scrollLeft);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !trackRef.current) return;
    e.preventDefault();
    const x = e.pageX - trackRef.current.offsetLeft;
    const walk = (x - startX) * 1.4;
    trackRef.current.scrollLeft = scrollLeftState - walk;
  };

  const handleMouseUpOrLeave = () => {
    setIsDragging(false);
  };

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
              leading institutions
            </span>
          </h2>

          {/* Supporting Copy */}
          <p className="mt-4 sm:mt-5 text-sm sm:text-base text-[#6A625C] leading-relaxed max-w-sm sm:max-w-md font-normal">
            Our mentors bring hands-on experience from world-renowned academic
            institutions.
          </p>

          {/* Minimalist Interactive CTA */}
          <Link
            href="/for-schools"
            className="group mt-6 sm:mt-8 inline-flex items-center gap-3 text-sm sm:text-base font-semibold text-[#2B1810] hover:text-[#F45A0A] transition-colors duration-200"
          >
            <span className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-[#F45A0A] text-white shadow-sm transition-transform duration-300 group-hover:scale-105 group-hover:translate-x-0.5">
              <ArrowRight className="h-4 w-4" />
            </span>
            <span>Our Institution Network</span>
            <span
              className="hidden sm:inline-block h-px w-10 sm:w-14 bg-[#F45A0A]/40 transition-all duration-300 group-hover:w-20 group-hover:bg-[#F45A0A]"
              aria-hidden="true"
            />
          </Link>
        </div>

        {/* =================================================================== */}
        {/* RIGHT COLUMN: Interactive Parallelogram Carousel with < and > Arrows*/}
        {/* =================================================================== */}
        <div className="lg:col-span-7 xl:col-span-8 w-full relative">
          <div className="relative flex items-center gap-2 sm:gap-3">
            {/* Left Carousel Navigation Button */}
            <button
              type="button"
              onClick={handlePrev}
              disabled={!canScrollLeft}
              aria-label="Previous institutions"
              className={`shrink-0 z-20 flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full 
                border border-[#2B1810]/15 bg-white/95 text-[#2B1810] shadow-xs backdrop-blur-xs
                transition-all duration-200 cursor-pointer 
                hover:border-[#F45A0A] hover:text-[#F45A0A] hover:shadow-md 
                disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:border-[#2B1810]/15 disabled:hover:text-[#2B1810]`}
            >
              <ArrowLeft className="h-4 w-4" />
            </button>

            {/* Scrollable Track with Parallelogram Institution Cards */}
            <div
              ref={trackRef}
              tabIndex={0}
              role="region"
              aria-label="Academic institutions carousel"
              onKeyDown={handleKeyDown}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUpOrLeave}
              onMouseLeave={handleMouseUpOrLeave}
              className={`flex items-center gap-4 sm:gap-5 lg:gap-6 overflow-x-auto scrollbar-none 
                py-3 px-3 sm:px-4 cursor-grab active:cursor-grabbing select-none w-full
                scroll-smooth focus:outline-hidden focus:ring-1 focus:ring-[#F45A0A]/30 rounded-xl`}
            >
              {ACADEMIC_INSTITUTIONS.map((inst, idx) => (
                <LogoCard
                  key={inst.id}
                  name={inst.name}
                  logo={inst.logo}
                  alt={inst.alt}
                  location={inst.location}
                  priority={idx < 3}
                  className="w-[185px] sm:w-[210px] lg:w-[225px] xl:w-[235px] h-[92px] sm:h-[104px] lg:h-[110px]"
                />
              ))}
            </div>

            {/* Right Carousel Navigation Button */}
            <button
              type="button"
              onClick={handleNext}
              disabled={!canScrollRight}
              aria-label="Next institutions"
              className={`shrink-0 z-20 flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full 
                border border-[#2B1810]/15 bg-white/95 text-[#2B1810] shadow-xs backdrop-blur-xs
                transition-all duration-200 cursor-pointer 
                hover:border-[#F45A0A] hover:text-[#F45A0A] hover:shadow-md 
                disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:border-[#2B1810]/15 disabled:hover:text-[#2B1810]`}
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
