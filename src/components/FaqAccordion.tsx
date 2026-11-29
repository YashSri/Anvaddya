"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import type { Faq } from "@/content/faqs";
import { Plus } from "lucide-react";

/**
 * FORGE ANIM-ACC-01 + ANIM-CRD-04: Smooth Accordion Expand/Collapse with Plus morph
 * and staggered entrance cascade.
 */
export function FaqAccordion({ faqs }: { faqs: Faq[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        const ctx = gsap.context(() => {
          gsap.fromTo(
            ".faq-row-item",
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.55, stagger: 0.06, ease: "power3.out" }
          );
        }, listRef);
        observer.unobserve(el);
        return () => ctx.revert();
      },
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={listRef} className="space-y-4">
      {faqs.map((f, i) => {
        const isOpen = openIndex === i;
        const panelId = `faq-panel-${i}`;
        return (
          <div
            key={f.q}
            className={`faq-row-item rounded-2xl border bg-white transition-all duration-300 ${
              isOpen
                ? "border-[#F45A0A] shadow-[0_6px_24px_rgba(244,90,10,0.08)]"
                : "border-[#2B1810/12] hover:border-[#F45A0A]/50"
            }`}
          >
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : i)}
                className="flex w-full cursor-pointer items-center justify-between gap-4 p-6 text-left focus:outline-none"
              >
                <span className="flex items-start gap-4">
                  <span className="mt-1 font-mono text-xs font-bold text-[#F45A0A] tabular-nums">
                    0{i + 1}
                  </span>
                  <span
                    className={`text-lg sm:text-xl font-bold tracking-tight transition-colors ${
                      isOpen ? "text-[#F45A0A]" : "text-[#2B1810]"
                    }`}
                  >
                    {f.q}
                  </span>
                </span>

                <span
                  className={`ml-4 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                    isOpen
                      ? "rotate-45 border-[#F45A0A] bg-[#F45A0A] text-white"
                      : "border-[#2B1810/12] bg-[#FCFBF8] text-[#6A625C]"
                  }`}
                >
                  <Plus className="h-4 w-4" />
                </span>
              </button>
            </h3>

            {/* ANIM-ACC-01 smooth max-h & opacity collapse */}
            <div
              id={panelId}
              className={`overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isOpen ? "max-h-[400px] opacity-100" : "max-h-0 opacity-0"
              }`}
            >
              <div className="px-6 pb-6 pt-1 pl-12 sm:pl-14">
                <div className="h-px w-full bg-[#E9D8C0/45] mb-4" />
                <p className="text-base leading-relaxed text-[#6A625C] max-w-3xl">
                  {f.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
