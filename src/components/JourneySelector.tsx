"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { CheckCircle2, Clock } from "lucide-react";
import { stages } from "@/content/journey";

/** Accessible tab interface for the seven curriculum stages (WAI-ARIA tabs pattern). */
export function JourneySelector() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const stage = stages[active];

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const last = stages.length - 1;
    let next: number | null = null;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = active === last ? 0 : active + 1;
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = active === 0 ? last : active - 1;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = last;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <div className="w-full">
      {/* Progress rail */}
      <div className="relative">
        {/* Rail spans first-to-last column centre (each column is 1/7 wide, so inset 1/14 each side). */}
        <div
          aria-hidden
          className="absolute left-[calc(100%/14)] right-[calc(100%/14)] top-[1.375rem] hidden h-[2px] bg-[#2B1810/12] md:block"
        >
          <div
            className="h-full bg-[#F45A0A] transition-[width] duration-300 ease-out"
            style={{ width: `${(active / (stages.length - 1)) * 100}%` }}
          />
        </div>

        <div
          role="tablist"
          aria-label="Curriculum stages"
          className="relative -mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-3 md:mx-0 md:grid md:grid-cols-7 md:overflow-visible md:px-0"
        >
          {stages.map((s, i) => {
            const selected = i === active;
            return (
              <button
                key={s.id}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                role="tab"
                id={`stage-tab-${s.id}`}
                aria-selected={selected}
                aria-controls={`stage-panel-${s.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(i)}
                onKeyDown={onKeyDown}
                className="group flex shrink-0 snap-start flex-col items-start gap-2.5 text-left md:items-center md:text-center focus:outline-none"
              >
                <span
                  className={`flex h-11 w-11 items-center justify-center rounded-full border text-xs font-mono font-bold transition-all duration-200 ${
                    selected
                      ? "border-[#F45A0A] bg-[#F45A0A] text-white shadow-sm scale-105"
                      : i < active
                        ? "border-[#F45A0A] bg-white text-[#F45A0A]"
                        : "border-[#2B1810/12] bg-white text-[#6A625C] group-hover:border-[#2B1810] group-hover:text-[#2B1810]"
                  }`}
                >
                  {s.short}
                </span>
                <span
                  className={`whitespace-nowrap font-mono text-[0.68rem] font-bold uppercase tracking-[0.16em] transition-colors ${
                    selected ? "text-[#F45A0A]" : "text-[#6A625C] group-hover:text-[#2B1810]"
                  }`}
                >
                  {s.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Stage Detail Card */}
      <div
        key={stage.id}
        role="tabpanel"
        id={`stage-panel-${stage.id}`}
        aria-labelledby={`stage-tab-${stage.id}`}
        tabIndex={0}
        className="mt-8 grid gap-8 rounded-2xl border border-[#2B1810/12] bg-white p-6 sm:p-9 lg:grid-cols-12 shadow-[0_4px_20px_rgba(0,0,0,0.03)] animate-modal-dialog"
      >
        <div className="lg:col-span-7 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 bg-[#F45A0A]" aria-hidden="true" />
              <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#F45A0A]">
                {stage.classes} · {stage.focus}
              </p>
            </div>

            <h3 className="font-sans mt-3 text-4xl sm:text-5xl font-bold tracking-tight text-[#2B1810]">
              {stage.name}
            </h3>

            <p className="mt-4 max-w-xl text-base sm:text-lg leading-relaxed text-[#6A625C]">
              {stage.summary}
            </p>
          </div>

          {stage.senior && (
            <div className="mt-6 flex items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#2B1810/12] bg-[#FCFBF8] px-3.5 py-1.5 text-xs font-semibold text-[#2B1810]">
                <Clock className="h-3.5 w-3.5 text-[#F45A0A]" />
                <span>Senior-school pathway{stage.rhythm ? ` · ${stage.rhythm}` : ""}</span>
              </span>
            </div>
          )}
        </div>

        <div className="lg:col-span-5 border-t border-[#2B1810/12] pt-6 lg:border-t-0 lg:border-l lg:pl-8 lg:pt-0">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#2B1810] mb-4">
            WHAT IT INVOLVES
          </p>
          <ul className="space-y-3">
            {stage.involves.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-[#4E4039]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F45A0A]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
