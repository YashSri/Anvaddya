import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { pages, related, type PageKey } from "@/content/pages";
import { Icon } from "./Icon";

/** "Keep exploring" — harmonized architectural cards linking connected tabs. */
export function RelatedPages({ from }: { from: PageKey }) {
  const keys = related[from];
  if (!keys?.length) return null;

  return (
    <section
      aria-labelledby="related-title"
      className="border-t border-[#2B1810/12] bg-[#FCFBF8] py-16 sm:py-20"
    >
      <div className="mx-auto w-full max-w-[1720px] px-4 sm:px-8 lg:px-12">
        <div className="flex items-center gap-2.5">
          <span className="h-1.5 w-1.5 bg-[#F45A0A]" aria-hidden="true" />
          <h2
            id="related-title"
            className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#F45A0A]"
          >
            Keep exploring
          </h2>
          <span className="h-px w-10 bg-[#F45A0A]/30" aria-hidden="true" />
        </div>

        <ul className="mt-8 grid gap-5 md:grid-cols-3">
          {keys.map((k) => {
            const p = pages[k];
            return (
              <li key={k}>
                <Link
                  href={p.href}
                  className="group flex h-full items-start gap-4 rounded-2xl border border-[#2B1810/12] bg-white p-6 shadow-[0_4px_20px_rgba(0,0,0,0.03)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-[#F45A0A] hover:shadow-[0_12px_28px_rgba(0,0,0,0.05)]"
                >
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#2B1810/12] bg-[#FCFBF8] text-[#F45A0A] transition-colors group-hover:border-[#F45A0A] group-hover:bg-[#F45A0A] group-hover:text-white">
                    <Icon name={p.icon} className="h-5 w-5" />
                  </span>
                  <span className="flex-1 min-w-0">
                    <span className="flex items-center justify-between gap-2 text-lg font-bold tracking-tight text-[#2B1810] group-hover:text-[#F45A0A] transition-colors">
                      {p.title}
                      <ArrowRight className="h-4 w-4 shrink-0 text-[#F45A0A] transition-transform duration-200 group-hover:translate-x-1" />
                    </span>
                    <span className="mt-1.5 block text-sm leading-relaxed text-[#6A625C]">
                      {p.summary}
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
