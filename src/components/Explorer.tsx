"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Plus, CheckCircle2 } from "lucide-react";
import type { ExplorerItem } from "@/content/tracks";
import { Icon } from "./Icon";

/**
 * Interactive expandable Explorer for Tracks (Bento Cascade ANIM-CRD-01 + ANIM-HVR-06)
 * and Real-World Domains (Diagonal Corner Expansion ANIM-HVR-01), with smooth ANIM-ACC-01 reveal.
 */
export function Explorer({
  items,
  idPrefix,
  variant = "bento",
}: {
  items: ExplorerItem[];
  idPrefix: string;
  variant?: "bento" | "corner";
}) {
  const [open, setOpen] = useState<string | null>(null);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        const ctx = gsap.context(() => {
          gsap.fromTo(
            ".explorer-card-item",
            { opacity: 0, y: 26, scale: 0.97 },
            { opacity: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.06, ease: "power3.out" }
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

  const isBento = variant === "bento";

  return (
    <ul
      ref={listRef}
      className={`grid items-start gap-5 ${
        isBento ? "md:grid-cols-12" : "sm:grid-cols-2 lg:grid-cols-3"
      }`}
    >
      {items.map((item, i) => {
        const isOpen = open === item.id;
        const panelId = `${idPrefix}-${item.id}`;
        const bentoSpan = isBento
          ? i < 2
            ? "md:col-span-6"
            : "md:col-span-4"
          : "";

        return (
          <li
            key={item.id}
            className={`explorer-card-item group rounded-2xl border bg-white transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${bentoSpan} ${
              variant === "corner" ? "forge-corner-card" : "overflow-hidden"
            } ${
              isOpen
                ? "border-[#F45A0A] shadow-[0_8px_28px_rgba(244,90,10,0.1)] -translate-y-1"
                : "border-[#2B1810/12] shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:border-[#F45A0A] hover:-translate-y-1.5 hover:shadow-[0_12px_30px_rgba(0,0,0,0.06)]"
            }`}
          >
            {variant === "corner" && (
              <>
                <span className="forge-corner forge-corner-tr" aria-hidden="true" />
                <span className="forge-corner forge-corner-bl" aria-hidden="true" />
              </>
            )}

            <h3 className="relative z-10">
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : item.id)}
                className="flex w-full items-start gap-4 p-6 sm:p-7 text-left focus:outline-none"
              >
                <span
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border transition-all duration-300 ${
                    isOpen
                      ? "border-[#F45A0A] bg-[#F45A0A] text-white"
                      : "border-[#2B1810/12] bg-[#FCFBF8] text-[#2B1810] group-hover:border-[#F45A0A] group-hover:text-[#F45A0A] group-hover:-translate-y-0.5 group-hover:scale-105"
                  }`}
                >
                  <Icon name={item.icon} className="h-6 w-6" />
                </span>

                <span className="flex-1 min-w-0">
                  <span className="block font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#F45A0A]">
                    {String(i + 1).padStart(2, "0")} · {isBento ? "Track" : "Domain"}
                  </span>
                  <span className="mt-1 block text-xl font-bold tracking-tight text-[#2B1810] group-hover:text-[#F45A0A] transition-colors">
                    {item.title}
                  </span>
                  <span className="mt-2 block text-sm leading-relaxed text-[#6A625C]">
                    {item.short}
                  </span>
                </span>

                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                    isOpen
                      ? "border-[#F45A0A] bg-[#F45A0A] text-white rotate-45"
                      : "border-[#2B1810/12] text-[#6A625C] group-hover:border-[#F45A0A] group-hover:text-[#F45A0A]"
                  }`}
                >
                  <Plus className="h-4 w-4" />
                </span>
              </button>
            </h3>

            {/* ANIM-ACC-01 Smooth Expandable Detail Drawer */}
            <div
              id={panelId}
              className={`relative z-10 overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isOpen ? "max-h-[460px] opacity-100" : "max-h-0 opacity-0"
              }`}
            >
              <div className="border-t border-[#2B1810/12] bg-[#FCFBF8] p-6 sm:p-7">
                <p className="text-sm leading-relaxed text-[#2B1810]">{item.detail}</p>
                <div className="mt-5">
                  <span className="inline-flex rounded-full border border-[#2B1810/12] bg-white px-3 py-1 font-mono text-[0.68rem] font-bold uppercase tracking-[0.14em] text-[#F45A0A]">
                    Illustrative Project Ideas
                  </span>
                  <ul className="mt-3.5 space-y-2.5">
                    {item.examples.map((ex) => (
                      <li key={ex} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#4E4039]">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F45A0A]" />
                        <span>{ex}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
