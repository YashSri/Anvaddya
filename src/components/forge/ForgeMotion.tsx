"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";

/**
 * ANIM-TXT-01 + ANIM-TXT-03: Section Header with expanding horizontal eyebrow wing
 * and architectural node, harmonized with the Home design system.
 */
export function SectionHeader({
  id,
  eyebrow,
  title,
  intro,
  tone = "light",
  className = "",
}: {
  id?: string;
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        const ctx = gsap.context(() => {
          const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
          tl.fromTo(".sec-wing", { scaleX: 0 }, { scaleX: 1, duration: 0.55, transformOrigin: "left center" })
            .fromTo(".sec-title", { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55 }, "-=0.35");
        }, ref);
        observer.unobserve(el);
        return () => ctx.revert();
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const isDark = tone === "dark";

  return (
    <div ref={ref} className={`max-w-3xl ${className}`}>
      <div className="flex items-center gap-2.5 mb-4">
        <span
          className={`h-1.5 w-1.5 ${isDark ? "bg-[#F45A0A]" : "bg-[#F45A0A]"}`}
          aria-hidden="true"
        />
        <span
          className={`text-xs font-mono font-medium uppercase tracking-[0.16em] ${
            isDark ? "text-[#E9D8C0]" : "text-[#F45A0A]"
          }`}
        >
          {eyebrow}
        </span>
        <span
          className={`sec-wing h-px w-10 ${isDark ? "bg-[#E9D8C0]/35" : "bg-[#F45A0A]/35"}`}
          aria-hidden="true"
        />
      </div>
      <h2
        id={id}
        className={`sec-title text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.08] tracking-tight ${
          isDark ? "text-[#FCFBF8]" : "text-[#2B1810]"
        }`}
      >
        {title}
      </h2>
      {intro ? (
        <div className={`mt-4 text-base sm:text-lg leading-relaxed ${isDark ? "text-[#E9D8C0]" : "text-[#6A625C]"}`}>
          {intro}
        </div>
      ) : null}
    </div>
  );
}

/**
 * ANIM-CRD-05: ScrollReveal lightweight observer wrapper with zero-flash SSR visibility
 * and reduced-motion fallback.
 */
export function ForgeReveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92) {
      gsap.from(el, {
        y: 16,
        duration: 0.5,
        delay: delay / 1000,
        ease: "power3.out",
        clearProps: "transform",
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          gsap.fromTo(
            el,
            { opacity: 0, y: 20 },
            {
              opacity: 1,
              y: 0,
              duration: 0.6,
              delay: delay / 1000,
              ease: "power3.out",
              clearProps: "transform,opacity",
            }
          );
          observer.unobserve(el);
        }
      },
      { threshold: 0.06 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/**
 * ANIM-BG-04: Subtle ambient drifting dashed blueprint arcs & nodal dots.
 */
export function ForgeBgArcs({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const stroke = tone === "dark" ? "#E9D8C0" : "#F45A0A";
  const opacityClass = tone === "dark" ? "opacity-20" : "opacity-15";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-0 overflow-hidden select-none ${opacityClass}`}
    >
      <svg viewBox="0 0 1440 600" fill="none" className="h-full w-full" preserveAspectRatio="none">
        <path
          d="M -40 340 C 380 120, 960 520, 1480 210"
          stroke={stroke}
          strokeWidth="1.2"
          strokeDasharray="6 8"
          className="animate-ambient-arc"
        />
        <circle
          cx="1240"
          cy="150"
          r="90"
          stroke={stroke}
          strokeWidth="1"
          strokeDasharray="4 6"
          className="animate-ambient-circle"
        />
        <rect x="260" y="218" width="6" height="6" fill={stroke} className="animate-ambient-dot" />
        <rect x="1150" y="395" width="6" height="6" fill={stroke} className="animate-ambient-dot" />
      </svg>
    </div>
  );
}

/**
 * ANIM-TXT-04: Scroll-triggered numeric ticker counter initialized to real value (zero SSR 0-flash).
 */
export function MetricTicker({
  value,
  suffix = "",
  className = "",
}: {
  value: number;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState<number>(value);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplay(value);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        const state = { v: 0 };
        gsap.to(state, {
          v: value,
          duration: 1.2,
          ease: "power2.out",
          onUpdate: () => setDisplay(Math.round(state.v)),
          onComplete: () => setDisplay(value),
        });
        observer.unobserve(el);
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {display}
      {suffix}
    </span>
  );
}
