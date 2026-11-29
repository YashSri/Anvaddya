"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, RotateCw } from "lucide-react";
import { Icon, type IconName } from "@/components/Icon";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/* ============================================================================
 * LAYOUT A: ASYMMETRIC BENTO GRID (ANIM-CRD-01 + ANIM-HVR-06)
 * ========================================================================== */
export interface BentoItem {
  num: string;
  title: string;
  body: string;
  tag?: string;
  featured?: boolean;
  icon?: IconName;
  href?: string;
}

export function BentoRevealGrid({ items }: { items: BentoItem[] }) {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        const ctx = gsap.context(() => {
          gsap.fromTo(
            ".bento-card",
            { opacity: 0, y: 28, scale: 0.97 },
            { opacity: 1, y: 0, scale: 1, duration: 0.65, ease: "power3.out", stagger: 0.06 }
          );
        }, gridRef);
        observer.unobserve(el);
        return () => ctx.revert();
      },
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={gridRef} className="grid gap-5 md:grid-cols-12">
      {items.map((item) => {
        const spanClass = item.featured ? "md:col-span-6 lg:col-span-7" : "md:col-span-6 lg:col-span-5";
        const isDark = item.featured;
        return (
          <div
            key={item.title}
            className={`bento-card group/card relative flex flex-col justify-between rounded-2xl border p-7 sm:p-8 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 ${spanClass} ${
              isDark
                ? "border-[#E9D8C0/18] bg-[#2B1810] text-white shadow-[0_8px_28px_rgba(43,24,16,0.12)] hover:shadow-[0_18px_40px_rgba(43,24,16,0.2)]"
                : "border-[#2B1810/12] bg-white text-[#2B1810] shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:border-[#F45A0A] hover:shadow-[0_12px_30px_rgba(0,0,0,0.06)]"
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span
                    className={`font-mono text-xs font-bold tracking-wider ${
                      isDark ? "text-[#E9D8C0]" : "text-[#F45A0A]"
                    }`}
                  >
                    {item.num}
                  </span>
                  {item.tag ? (
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[0.68rem] font-mono font-medium uppercase tracking-wider border ${
                        isDark
                          ? "border-white/20 bg-white/10 text-white/90"
                          : "border-[#2B1810/12] bg-[#FCFBF8] text-[#6A625C]"
                      }`}
                    >
                      {item.tag}
                    </span>
                  ) : null}
                </div>

                {item.icon ? (
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-xl border transition-transform duration-300 group-hover/card:-translate-y-0.5 group-hover/card:scale-105 ${
                      isDark
                        ? "border-white/20 bg-white/10 text-[#E9D8C0]"
                        : "border-[#2B1810/12] bg-[#FCFBF8] text-[#F45A0A]"
                    }`}
                  >
                    <Icon name={item.icon} className="h-5 w-5" />
                  </span>
                ) : null}
              </div>

              <span
                className={`my-4 block h-px w-8 ${isDark ? "bg-[#E9D8C0]/60" : "bg-[#F45A0A]/40"}`}
                aria-hidden="true"
              />

              <h3
                className={`text-xl sm:text-2xl font-bold tracking-tight transition-colors ${
                  isDark ? "text-white" : "text-[#2B1810] group-hover/card:text-[#F45A0A]"
                }`}
              >
                {item.title}
              </h3>

              <p
                className={`mt-2.5 text-sm sm:text-base leading-relaxed ${
                  isDark ? "text-white/85" : "text-[#6A625C]"
                }`}
              >
                {item.body}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-current/10 flex items-center justify-between">
              <span
                className={`text-xs font-mono font-medium uppercase tracking-wider ${
                  isDark ? "text-[#E9D8C0]" : "text-[#6A625C]"
                }`}
              >
                Orbit Standard
              </span>
              <span
                className={`flex h-8 w-8 items-center justify-center rounded-full border transition-all duration-300 ${
                  isDark
                    ? "border-white/25 text-white group-hover/card:bg-white group-hover/card:text-[#2B1810]"
                    : "border-[#2B1810/12] text-[#2B1810] group-hover/card:border-[#F45A0A] group-hover/card:bg-[#F45A0A] group-hover/card:text-white"
                }`}
              >
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/card:translate-x-0.5" />
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ============================================================================
 * LAYOUT B: ZIG-ZAG SPINE TIMELINE (ANIM-CRD-02 + ANIM-SVG-04)
 * ========================================================================== */
export interface SpineStepItem {
  badge: string;
  title: string;
  subtitle?: string;
  body: string;
  tags?: readonly string[];
}

export function ZigZagSpineTimeline({ items }: { items: SpineStepItem[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      if (pathRef.current) {
        const length = pathRef.current.getTotalLength();
        gsap.set(pathRef.current, { strokeDasharray: length, strokeDashoffset: length });
        gsap.to(pathRef.current, {
          strokeDashoffset: 0,
          duration: 1.4,
          ease: "power2.out",
          scrollTrigger: {
            trigger: container,
            start: "top 85%",
            once: true,
          },
        });
      }

      const cards = container.querySelectorAll<HTMLElement>(".zigzag-card");
      cards.forEach((card) => {
        const dir = card.dataset.dir;
        const xStart = dir === "right" ? 56 : -56;
        gsap.fromTo(
          card,
          { x: xStart, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.75,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 88%",
              once: true,
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative mx-auto max-w-6xl py-4">
      {/* Desktop Central Progressive SVG Route Line (ANIM-SVG-04) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 bottom-0 hidden w-24 -translate-x-1/2 lg:block"
      >
        <svg viewBox="0 0 96 800" fill="none" className="h-full w-full" preserveAspectRatio="none">
          <path
            d="M 48 0 C 80 140, 16 260, 48 400 C 80 540, 16 660, 48 800"
            stroke="rgba(43, 24, 16, 0.14)"
            strokeWidth="2"
            strokeDasharray="6 6"
          />
          <path
            ref={pathRef}
            d="M 48 0 C 80 140, 16 260, 48 400 C 80 540, 16 660, 48 800"
            stroke="#F45A0A"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div className="space-y-8 lg:space-y-12">
        {items.map((item, idx) => {
          const isLeft = idx % 2 === 0;
          return (
            <div
              key={item.title}
              className={`relative grid items-center gap-6 lg:grid-cols-12`}
            >
              {/* Node marker on spine */}
              <div
                aria-hidden="true"
                className="hidden lg:flex absolute left-1/2 top-1/2 z-10 h-5 w-5 -translate-x-1/2 -translate-y-1/2 items-center justify-center bg-[#FCFBF8]"
              >
                <span className="h-2.5 w-2.5 bg-[#F45A0A]" />
              </div>

              <div
                data-dir={isLeft ? "left" : "right"}
                className={`zigzag-card group rounded-2xl border border-[#2B1810/12] bg-white p-7 sm:p-8 shadow-[0_4px_20px_rgba(0,0,0,0.03)] transition-all duration-300 hover:border-[#F45A0A] hover:-translate-y-1 ${
                  isLeft ? "lg:col-span-5 lg:col-start-1" : "lg:col-span-5 lg:col-start-8"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#F45A0A]">
                    <span className="h-1.5 w-1.5 bg-[#F45A0A]" />
                    {item.badge}
                  </span>
                  <span className="font-mono text-xs font-semibold text-[#6A625C] tabular-nums">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="mt-4 text-2xl font-bold tracking-tight text-[#2B1810] group-hover:text-[#F45A0A] transition-colors">
                  {item.title}
                </h3>
                {item.subtitle ? (
                  <p className="mt-1 text-xs font-mono uppercase tracking-wider text-[#6A625C]">
                    {item.subtitle}
                  </p>
                ) : null}

                <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#6A625C]">{item.body}</p>

                {item.tags?.length ? (
                  <div className="mt-5 flex flex-wrap gap-2 pt-4 border-t border-[#E9D8C0/45]">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#2B1810/12] bg-[#FCFBF8] px-3 py-1 text-xs font-medium text-[#4E4039]"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#F45A0A]" />
                        {tag}
                      </span>
                    ))}
                  </div>
                ) : null}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ============================================================================
 * LAYOUT C: DOUBLE-SIDED 3D FLIP CARDS (ANIM-HVR-03)
 * ========================================================================== */
export interface FlipCardItem {
  num: string;
  title: string;
  frontSummary: string;
  backLabel: string;
  backBody: string;
  icon?: IconName;
  surface?: "light" | "dark";
}

export function PerspectiveFlipGrid({
  items,
  columns = 3,
}: {
  items: FlipCardItem[];
  columns?: 3 | 4;
}) {
  const [flippedIndex, setFlippedIndex] = useState<number | null>(null);
  const gridCols = columns === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-2 lg:grid-cols-3";

  return (
    <div className={`grid gap-5 ${gridCols}`}>
      {items.map((item, idx) => {
        const isFlipped = flippedIndex === idx;
        const isDarkSurface = item.surface === "dark";

        return (
          <div
            key={item.title}
            role="button"
            tabIndex={0}
            aria-pressed={isFlipped}
            aria-label={`${item.title} — flip card for details`}
            className="group relative cursor-pointer select-none rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F45A0A] focus-visible:ring-offset-2"
            style={{ perspective: "1000px", height: "310px" }}
            onClick={() => setFlippedIndex(isFlipped ? null : idx)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setFlippedIndex(isFlipped ? null : idx);
              }
            }}
            onMouseEnter={() => setFlippedIndex(idx)}
            onMouseLeave={() => setFlippedIndex(null)}
          >
            <div
              className="relative h-full w-full rounded-2xl will-change-transform"
              style={{
                transformStyle: "preserve-3d",
                transition: "transform 700ms cubic-bezier(0.23, 1, 0.32, 1)",
                transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
              }}
            >
              {/* FRONT FACE */}
              <div
                className={`absolute inset-0 flex h-full w-full flex-col justify-between rounded-2xl border p-7 ${
                  isDarkSurface
                    ? "border-white/15 bg-white/8 text-white"
                    : "border-[#2B1810/12] bg-white text-[#2B1810] shadow-[0_4px_20px_rgba(0,0,0,0.03)]"
                }`}
                style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}
              >
                <div>
                  <div className="flex items-center justify-between">
                    {item.icon ? (
                      <span
                        className={`flex h-11 w-11 items-center justify-center rounded-xl border ${
                          isDarkSurface
                            ? "border-white/20 bg-white/10 text-[#E9D8C0]"
                            : "border-[#2B1810/12] bg-[#FCFBF8] text-[#F45A0A]"
                        }`}
                      >
                        <Icon name={item.icon} className="h-5 w-5" />
                      </span>
                    ) : (
                      <span className="h-2 w-2 bg-[#F45A0A]" />
                    )}
                    <span
                      className={`font-mono text-xs font-bold ${
                        isDarkSurface ? "text-white/60" : "text-[#6A625C]"
                      }`}
                    >
                      {item.num}
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl sm:text-2xl font-bold tracking-tight">
                    {item.title}
                  </h3>
                  <p
                    className={`mt-2.5 text-sm leading-relaxed ${
                      isDarkSurface ? "text-white/80" : "text-[#6A625C]"
                    }`}
                  >
                    {item.frontSummary}
                  </p>
                </div>

                <div
                  className={`flex items-center justify-between pt-4 border-t text-xs font-mono ${
                    isDarkSurface ? "border-white/10 text-[#E9D8C0]" : "border-[#E9D8C0/45] text-[#F45A0A]"
                  }`}
                >
                  <span>Hover or tap to inspect</span>
                  <RotateCw className="h-3.5 w-3.5" />
                </div>
              </div>

              {/* BACK FACE */}
              <div
                className="absolute inset-0 flex h-full w-full flex-col justify-between rounded-2xl border border-[#F45A0A] bg-[#F45A0A] p-7 text-white shadow-lg"
                style={{
                  backfaceVisibility: "hidden",
                  WebkitBackfaceVisibility: "hidden",
                  transform: "rotateY(180deg)",
                }}
              >
                <div>
                  <div className="flex items-center justify-between border-b border-white/25 pb-3">
                    <span className="font-mono text-xs font-bold uppercase tracking-wider text-white/90">
                      {item.backLabel}
                    </span>
                    <span className="font-mono text-xs font-bold text-white/80">{item.num}</span>
                  </div>
                  <h4 className="mt-4 text-lg font-bold text-white">{item.title}</h4>
                  <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-white/95">
                    {item.backBody}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-white/25 text-xs font-mono text-white/90">
                  <span>Documented Practice</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ============================================================================
 * LAYOUT D: 3D PERSPECTIVE FOCUS DECK (ANIM-HVR-02)
 * ========================================================================== */
export interface FocusDeckItem {
  num: string;
  title: string;
  body: string;
  icon?: IconName;
  note?: string;
}

export function FocusPerspectiveDeck({ items }: { items: FocusDeckItem[] }) {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  return (
    <div
      className="flex flex-col lg:flex-row items-stretch justify-center gap-5 [perspective:1400px]"
      onMouseLeave={() => setActiveIdx(null)}
    >
      {items.map((item, idx) => {
        const isHovered = activeIdx === idx;
        const isAnyHovered = activeIdx !== null;

        let rotateAngle = 0;
        if (!isAnyHovered) {
          rotateAngle = idx === 0 ? 6 : idx === items.length - 1 ? -6 : 0;
        } else if (!isHovered) {
          rotateAngle = idx < activeIdx ? 8 : -8;
        }

        return (
          <div
            key={item.title}
            tabIndex={0}
            onMouseEnter={() => setActiveIdx(idx)}
            onFocus={() => setActiveIdx(idx)}
            onBlur={() => setActiveIdx(null)}
            style={{
              transform: `rotateY(${rotateAngle}deg) scale(${isHovered ? 1.02 : 0.99})`,
              transformStyle: "preserve-3d",
            }}
            className={`relative flex flex-col justify-between rounded-2xl border p-7 sm:p-8 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-default focus:outline-none ${
              isHovered
                ? "lg:flex-[1.25] border-[#E9D8C0/18] bg-[#2B1810] text-white shadow-[0_20px_48px_rgba(43,24,16,0.22)]"
                : "lg:flex-1 border-[#2B1810/12] bg-white text-[#2B1810] shadow-[0_4px_20px_rgba(0,0,0,0.03)]"
            }`}
          >
            <div>
              <div className="flex items-center justify-between">
                {item.icon ? (
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-xl border transition-colors ${
                      isHovered
                        ? "border-white/25 bg-white/10 text-[#E9D8C0]"
                        : "border-[#2B1810/12] bg-[#FCFBF8] text-[#F45A0A]"
                    }`}
                  >
                    <Icon name={item.icon} className="h-5 w-5" />
                  </span>
                ) : (
                  <span className={`h-2 w-2 ${isHovered ? "bg-[#E9D8C0]" : "bg-[#F45A0A]"}`} />
                )}
                <span
                  className={`font-mono text-xs font-bold ${
                    isHovered ? "text-[#E9D8C0]" : "text-[#6A625C]"
                  }`}
                >
                  {item.num}
                </span>
              </div>

              <span
                className={`my-5 block h-px w-8 ${isHovered ? "bg-[#E9D8C0]" : "bg-[#F45A0A]/40"}`}
                aria-hidden="true"
              />

              <h3 className="text-xl sm:text-2xl font-bold tracking-tight">{item.title}</h3>
              <p
                className={`mt-3 text-sm sm:text-base leading-relaxed ${
                  isHovered ? "text-white/90" : "text-[#6A625C]"
                }`}
              >
                {item.body}
              </p>
            </div>

            {item.note ? (
              <div
                className={`mt-6 pt-4 border-t text-xs font-mono ${
                  isHovered ? "border-white/20 text-[#E9D8C0]" : "border-[#E9D8C0/45] text-[#6A625C]"
                }`}
              >
                {item.note}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}

/* ============================================================================
 * LAYOUT E: COLOR-INVERTING STEP PROCESS CARDS (ANIM-HVR-05)
 * ========================================================================== */
export interface StepProcessItem {
  title: string;
  body: string;
  tag?: string;
}

export function ColorInvertStepGrid({
  items,
  columns = 5,
}: {
  items: StepProcessItem[];
  columns?: 3 | 5;
}) {
  const gridCols = columns === 3 ? "md:grid-cols-3" : "sm:grid-cols-2 lg:grid-cols-5";

  return (
    <div className={`grid gap-4 ${gridCols}`}>
      {items.map((item, i) => (
        <div
          key={item.title}
          className="group relative flex flex-col justify-between rounded-2xl border border-[#2B1810/12] bg-white p-6 sm:p-7 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 hover:scale-[1.01] hover:border-[#D94B06] hover:bg-[#F45A0A] hover:shadow-[0_18px_40px_rgba(244,90,10,0.22)]"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FCFBF8] border border-[#2B1810/12] font-mono text-sm font-bold text-[#F45A0A] transition-all duration-300 group-hover:bg-white/20 group-hover:border-white/30 group-hover:text-white group-hover:scale-108">
                {String(i + 1).padStart(2, "0")}
              </span>
              {item.tag ? (
                <span className="font-mono text-[0.68rem] uppercase tracking-wider text-[#6A625C] transition-colors group-hover:text-white/80">
                  {item.tag}
                </span>
              ) : null}
            </div>

            <h3 className="mt-5 text-lg sm:text-xl font-bold tracking-tight text-[#2B1810] transition-colors duration-300 group-hover:text-white">
              {item.title}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#6A625C] transition-colors duration-300 group-hover:text-white/90">
              {item.body}
            </p>
          </div>

          <div className="mt-6 pt-3 border-t border-[#E9D8C0/45] transition-colors duration-300 group-hover:border-white/20 flex items-center justify-between">
            <span className="font-mono text-[0.68rem] uppercase tracking-wider text-[#6A625C] group-hover:text-white/80">
              Step 0{i + 1}
            </span>
            <ArrowRight className="h-4 w-4 text-[#F45A0A] transition-all duration-300 group-hover:text-white group-hover:translate-x-1" />
          </div>
        </div>
      ))}
    </div>
  );
}

/* ============================================================================
 * LAYOUT F: 3D STACKING LAYER DECK (ANIM-PIN-01 ADAPTED)
 * ========================================================================== */
export interface StackDeckItem {
  badge: string;
  title: string;
  body: string;
  detail?: string;
}

export function StackingLayerDeck({ items }: { items: StackDeckItem[] }) {
  const [active, setActive] = useState(0);

  return (
    <div className="grid gap-8 lg:grid-cols-12 items-center">
      {/* Left Selector Rail */}
      <div className="lg:col-span-5 space-y-2.5">
        {items.map((item, idx) => {
          const isSelected = active === idx;
          return (
            <button
              key={item.title}
              type="button"
              onClick={() => setActive(idx)}
              className={`w-full text-left flex items-center justify-between gap-4 rounded-xl border px-5 py-4 transition-all duration-300 ${
                isSelected
                  ? "border-[#F45A0A] bg-white shadow-[0_6px_24px_rgba(0,0,0,0.05)]"
                  : "border-[#2B1810/12] bg-[#FCFBF8] hover:border-[#2B1810/25] hover:bg-white"
              }`}
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold transition-colors ${
                    isSelected ? "bg-[#F45A0A] text-white" : "bg-[#E9D8C0/45] text-[#6A625C]"
                  }`}
                >
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0">
                  <span className="block font-mono text-[0.65rem] uppercase tracking-wider text-[#F45A0A]">
                    {item.badge}
                  </span>
                  <span className="block truncate font-bold text-sm sm:text-base text-[#2B1810]">
                    {item.title}
                  </span>
                </div>
              </div>
              <ArrowRight
                className={`h-4 w-4 shrink-0 transition-transform duration-300 ${
                  isSelected ? "text-[#F45A0A] translate-x-0.5" : "text-[#6A625C]"
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* Right 3D Physical Layer Stack */}
      <div className="lg:col-span-7 relative h-[320px] sm:h-[340px]">
        {items.map((item, idx) => {
          const dist = idx - active;
          const absDist = Math.abs(dist);
          const translateY = Math.max(-44, Math.min(44, dist * 22));
          const scale = Math.max(0.88, 1 - Math.min(absDist, 3) * 0.045);
          const rotation = Math.max(-2.2, Math.min(2.2, dist * -0.9));
          const opacity = absDist === 0 ? 1 : Math.max(0.18, 1 - absDist * 0.34);
          const zIndex = 40 - absDist * 8;

          return (
            <div
              key={item.title}
              onClick={() => setActive(idx)}
              style={{
                transform: `translate3d(0, ${translateY}px, 0) scale(${scale}) rotate(${rotation}deg)`,
                opacity,
                zIndex,
                transition: "transform 480ms cubic-bezier(0.22, 1, 0.36, 1), opacity 380ms ease",
              }}
              className={`absolute inset-x-0 top-6 cursor-pointer rounded-2xl border p-7 sm:p-9 shadow-[0_14px_40px_rgba(17,17,17,0.08)] ${
                absDist === 0
                  ? "border-[#F45A0A] bg-white"
                  : "border-[#2B1810/12] bg-[#FCFBF8]"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#F45A0A]">
                  <span className="h-1.5 w-1.5 bg-[#F45A0A]" />
                  {item.badge}
                </span>
                <span className="font-mono text-xs font-semibold text-[#6A625C] tabular-nums">
                  {String(idx + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
                </span>
              </div>

              <h3 className="mt-5 text-2xl sm:text-3xl font-bold tracking-tight text-[#2B1810]">
                {item.title}
              </h3>

              <p className="mt-3 text-base leading-relaxed text-[#6A625C]">
                {item.body}
              </p>

              {item.detail ? (
                <div className="mt-6 pt-4 border-t border-[#E9D8C0/45] text-xs font-mono text-[#4E4039]">
                  {item.detail}
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ============================================================================
 * LAYOUT G: BORDER-DRAWN FRAME & CAPABILITY ROWS (ANIM-SVG-03 + ANIM-CRD-04)
 * ========================================================================== */
export interface CapabilityRowItem {
  num: string;
  tag?: string;
  title: string;
  body: string;
}

export function BorderDrawFrame({
  headerLabel,
  items,
}: {
  headerLabel: string;
  items: CapabilityRowItem[];
}) {
  const frameRef = useRef<HTMLDivElement>(null);
  const rectRef = useRef<SVGRectElement>(null);

  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        const ctx = gsap.context(() => {
          const tl = gsap.timeline();
          if (rectRef.current) {
            const len = rectRef.current.getTotalLength?.() || 2400;
            gsap.set(rectRef.current, { strokeDasharray: len, strokeDashoffset: len });
            tl.to(rectRef.current, {
              strokeDashoffset: 0,
              duration: 1.25,
              ease: "power3.out",
            });
          }
          tl.fromTo(
            ".cap-row",
            { opacity: 0, y: 22 },
            { opacity: 1, y: 0, duration: 0.55, stagger: 0.08, ease: "power3.out" },
            0.2
          );
        }, frameRef);
        observer.unobserve(el);
        return () => ctx.revert();
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={frameRef} className="relative rounded-2xl bg-white p-6 sm:p-10 shadow-[0_4px_20px_rgba(0,0,0,0.03)]">
      {/* ANIM-SVG-03 Single-Shot Perimeter Border Draw */}
      <svg className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
        <rect
          ref={rectRef}
          x="0.5"
          y="0.5"
          width="calc(100% - 1px)"
          height="calc(100% - 1px)"
          rx="16"
          ry="16"
          fill="none"
          stroke="#F45A0A"
          strokeOpacity="0.45"
          strokeWidth="1.5"
        />
      </svg>

      <div className="relative z-10 flex items-center justify-between pb-6 border-b border-[#2B1810/12]">
        <span className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#F45A0A]">
          <span className="h-1.5 w-1.5 bg-[#F45A0A]" />
          {headerLabel}
        </span>
        <span className="font-mono text-xs text-[#6A625C] tabular-nums">
          {items.length} Components
        </span>
      </div>

      <div className="relative z-10 divide-y divide-[#2B1810/12]">
        {items.map((row) => (
          <div
            key={row.title}
            className="cap-row group grid gap-3 py-6 sm:grid-cols-12 sm:items-center transition-colors"
          >
            <div className="sm:col-span-2 flex items-center gap-3">
              <span className="font-mono text-sm font-bold text-[#F45A0A] tabular-nums">{row.num}</span>
              {row.tag ? (
                <span className="font-mono text-[0.68rem] uppercase tracking-wider text-[#6A625C]">
                  {row.tag}
                </span>
              ) : null}
            </div>
            <h3 className="sm:col-span-4 text-lg font-bold tracking-tight text-[#2B1810] group-hover:text-[#F45A0A] transition-colors">
              {row.title}
            </h3>
            <p className="sm:col-span-6 text-sm sm:text-base leading-relaxed text-[#6A625C]">
              {row.body}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ============================================================================
 * LAYOUT H1: INTERACTIVE TILT + STORY DRAWER CARDS (ANIM-HVR-04)
 * ========================================================================== */
export interface DrawerTiltItem {
  num: string;
  label: string;
  title: string;
  body: string;
  drawerTitle: string;
  drawerNote: string;
}

export function DrawerTiltGrid({ items }: { items: DrawerTiltItem[] }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <div
          key={item.title}
          tabIndex={0}
          className="group relative min-h-[250px] overflow-hidden rounded-2xl border border-white/20 bg-white/8 p-7 text-white transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-1 hover:scale-[1.015] hover:-rotate-1 focus:outline-none"
        >
          {/* Default Face */}
          <div className="relative z-10 flex h-full flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-[#E9D8C0]">{item.num}</span>
                <span className="font-mono text-[0.68rem] uppercase tracking-wider text-white/60">
                  {item.label}
                </span>
              </div>
              <h3 className="mt-5 text-xl font-bold tracking-tight text-white">{item.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-white/80">{item.body}</p>
            </div>
            <div className="mt-6 pt-3 border-t border-white/15 flex items-center justify-between text-xs font-mono text-[#E9D8C0]">
              <span>Hover for session focus</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </div>
          </div>

          {/* Swiveling Story Drawer Overlay (ANIM-HVR-04) */}
          <div className="absolute top-1/2 left-1/2 z-20 flex h-full w-full flex-col justify-between bg-[#F45A0A] p-7 text-white transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] opacity-0 pointer-events-none -translate-x-1/2 -translate-y-1/2 scale-[0.94] -rotate-6 group-hover:opacity-100 group-hover:pointer-events-auto group-hover:scale-100 group-hover:rotate-0 group-focus-within:opacity-100 group-focus-within:scale-100 group-focus-within:rotate-0">
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-white/85">
                {item.drawerTitle}
              </span>
              <h4 className="mt-3 text-xl font-bold text-white">{item.title}</h4>
              <p className="mt-2.5 text-sm leading-relaxed text-white/95">{item.drawerNote}</p>
            </div>
            <div className="pt-3 border-t border-white/25 text-xs font-mono uppercase tracking-wider text-white/90">
              Practitioner Lens · {item.num}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ============================================================================
 * LAYOUT H2: DIAGONAL CORNER EXPANSION GRID (ANIM-HVR-01)
 * ========================================================================== */
export interface CornerExpandItem {
  num: string;
  title: string;
  body: string;
  tag?: string;
}

export function CornerExpandGrid({
  items,
  columns = 4,
}: {
  items: CornerExpandItem[];
  columns?: 2 | 3 | 4;
}) {
  const cols =
    columns === 2
      ? "sm:grid-cols-2"
      : columns === 3
        ? "sm:grid-cols-2 lg:grid-cols-3"
        : "sm:grid-cols-2 lg:grid-cols-4";

  return (
    <div className={`grid gap-5 ${cols}`}>
      {items.map((item) => (
        <div
          key={item.title}
          className="forge-corner-card group flex flex-col justify-between rounded-2xl border border-[#2B1810/12] bg-white p-6 sm:p-7 shadow-[0_4px_20px_rgba(0,0,0,0.03)] transition-all duration-300 hover:-translate-y-1 hover:border-[#F45A0A]"
        >
          {/* ANIM-HVR-01 Dual Diagonal Expanding Corners */}
          <span className="forge-corner forge-corner-tr" aria-hidden="true" />
          <span className="forge-corner forge-corner-bl" aria-hidden="true" />

          <div className="relative z-10">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold text-[#F45A0A]">{item.num}</span>
              <span className="h-1.5 w-1.5 bg-[#2B1810/12] group-hover:bg-[#F45A0A] transition-colors" />
            </div>
            <span className="my-3 block h-px w-6 bg-[#F45A0A]/45" aria-hidden="true" />
            <h3 className="text-lg font-bold tracking-tight text-[#2B1810] group-hover:text-[#F45A0A] transition-colors">
              {item.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#6A625C]">{item.body}</p>
          </div>

          {item.tag ? (
            <div className="relative z-10 mt-6 pt-3 border-t border-[#E9D8C0/45] text-xs font-mono text-[#6A625C]">
              {item.tag}
            </div>
          ) : null}
        </div>
      ))}
    </div>
  );
}
