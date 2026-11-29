"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";

export interface SubpageHeroStat {
  value: string;
  label: string;
}

export interface SubpageHeroProps {
  crumbs: Crumb[];
  railIndex: number;
  railTotal?: number;
  eyebrow: string;
  title: React.ReactNode;
  intro: React.ReactNode;
  actions?: React.ReactNode;
  asideTitle?: string;
  asideSubtitle?: string;
  asideStats?: SubpageHeroStat[];
  asideNote?: React.ReactNode;
}

/**
 * Architectural 12-column blueprint subpage hero aligned with the Home HeroSection
 * and FORGE ANIM-TXT-01 / ANIM-TXT-03 entrance motion.
 */
export function SubpageHero({
  crumbs,
  railIndex,
  railTotal = 10,
  eyebrow,
  title,
  intro,
  actions,
  asideTitle = "Orbit Architecture",
  asideSubtitle,
  asideStats,
  asideNote,
}: SubpageHeroProps) {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || !heroRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".subhero-wing", {
        scaleX: 0,
        duration: 0.55,
        ease: "power3.out",
        transformOrigin: "left center",
        clearProps: "transform",
      });
      gsap.from(".subhero-anim-y", {
        y: 14,
        duration: 0.45,
        stagger: 0.05,
        ease: "power3.out",
        clearProps: "transform",
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const railNumbers = Array.from({ length: railTotal }, (_, idx) => idx + 1);
  const hasAside = Boolean(asideStats?.length || asideNote);

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden bg-[#FCFBF8] pt-8 pb-14 sm:pt-12 sm:pb-20 border-b border-[#2B1810/12]"
    >
      {/* Coordinate Blueprint Dot Grid */}
      <div className="pointer-events-none absolute inset-0 z-0 select-none overflow-hidden opacity-35" aria-hidden="true">
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id={`subhero-grid-${railIndex}`} width="60" height="60" patternUnits="userSpaceOnUse">
              <circle cx="30" cy="30" r="0.75" fill="#2B1810" fillOpacity="0.22" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#subhero-grid-${railIndex})`} />
        </svg>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1720px] px-4 sm:px-8 lg:px-12">
        <div className="flex items-stretch gap-6 lg:gap-10">
          {/* Far-Left Vertical Rail (matches Home HeroSection) */}
          <div className="hidden lg:flex w-12 shrink-0 flex-col justify-between py-2 border-r border-[#2B1810/12]/70 pr-4 select-none">
            <div className="flex flex-col items-center gap-2.5 font-mono text-xs">
              {railNumbers.map((num) => {
                const isActive = num === railIndex;
                return (
                  <React.Fragment key={num}>
                    <span className={isActive ? "font-bold text-[#F45A0A]" : "text-[#6A625C]"}>
                      {String(num).padStart(2, "0")}
                    </span>
                    {isActive && <span className="h-5 w-[2px] bg-[#F45A0A]" aria-hidden="true" />}
                  </React.Fragment>
                );
              })}
            </div>
            <div className="flex flex-col gap-1 text-[0.62rem] font-mono tracking-widest text-[#6A625C]">
              <span>IDEAS</span>
              <span>PEOPLE</span>
              <span>TECH</span>
              <span>IMPACT</span>
            </div>
          </div>

          {/* Main 12-Column Editorial Split */}
          <div className="flex-1">
            <div className="mb-6 sm:mb-8">
              <Breadcrumbs trail={crumbs} />
            </div>

            <div className="grid gap-10 lg:grid-cols-12 lg:gap-12 items-end">
              <div className={hasAside ? "lg:col-span-7 xl:col-span-8" : "lg:col-span-10"}>
                {/* Eyebrow with square coordinate node + ANIM-TXT-03 expanding wing */}
                <div className="flex items-center gap-2.5 mb-5 sm:mb-6">
                  <span className="subhero-node h-1.5 w-1.5 bg-[#F45A0A]" aria-hidden="true" />
                  <span className="subhero-eyebrow text-xs font-mono font-medium uppercase tracking-[0.16em] text-[#F45A0A]">
                    {eyebrow}
                  </span>
                  <span className="subhero-wing hidden sm:inline-block h-px w-12 bg-[#F45A0A]/40" aria-hidden="true" />
                </div>

                {/* Masked Headline (ANIM-TXT-01) */}
                <div className="overflow-hidden">
                  <h1 className="subhero-anim-y font-sans text-4xl sm:text-5xl lg:text-6xl xl:text-[4.25rem] font-bold leading-[1.06] tracking-[-0.03em] text-[#2B1810]">
                    {title}
                  </h1>
                </div>

                {/* Supporting Narrative */}
                <div className="subhero-anim-y mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-[#6A625C]">
                  {intro}
                </div>

                {actions ? (
                  <div className="subhero-anim-y mt-8 sm:mt-10 flex flex-wrap items-center gap-4">
                    {actions}
                  </div>
                ) : null}
              </div>

              {/* Optional Architectural Blueprint Panel on Right */}
              {hasAside ? (
                <div className="subhero-anim-y lg:col-span-5 xl:col-span-4">
                  <div className="relative rounded-2xl border border-[#2B1810/12] bg-white p-6 sm:p-7 shadow-[0_4px_20px_rgba(0,0,0,0.03)]">
                    {/* Corner Square Node */}
                    <span className="absolute -top-1.5 left-6 h-3 w-3 bg-[#F45A0A]" aria-hidden="true" />

                    <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#2B1810/12]">
                      <div>
                        <span className="font-mono text-[0.68rem] font-medium uppercase tracking-[0.16em] text-[#F45A0A]">
                          {asideTitle}
                        </span>
                        {asideSubtitle ? (
                          <p className="mt-1 text-xs text-[#6A625C]">{asideSubtitle}</p>
                        ) : null}
                      </div>
                      <span className="font-mono text-xs font-bold text-[#2B1810] tabular-nums">
                        {String(railIndex).padStart(2, "0")} / {String(railTotal).padStart(2, "0")}
                      </span>
                    </div>

                    {asideStats?.length ? (
                      <dl className="mt-5 grid grid-cols-2 gap-4">
                        {asideStats.map((st) => (
                          <div key={st.label} className="border-l-2 border-[#F45A0A]/30 pl-3">
                            <dd className="font-sans text-2xl sm:text-3xl font-bold tracking-tight text-[#2B1810] tabular-nums">
                              {st.value}
                            </dd>
                            <dt className="mt-0.5 text-xs leading-snug text-[#6A625C]">{st.label}</dt>
                          </div>
                        ))}
                      </dl>
                    ) : null}

                    {asideNote ? (
                      <div className="mt-5 pt-4 border-t border-[#E9D8C0/45] text-xs sm:text-sm leading-relaxed text-[#6A625C]">
                        {asideNote}
                      </div>
                    ) : null}
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
