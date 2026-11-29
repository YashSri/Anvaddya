"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { ExploreCardItem } from "@/content/exploreData";
import { ExploreCardIcon } from "./ExploreIcons";

interface SectionCardProps {
  card: ExploreCardItem;
  index: number;
  isLarge?: boolean;
}

export function SectionCard({ card, index, isLarge = false }: SectionCardProps) {
  const isFeatured = card.accentBorder || index === 0;

  return (
    <Link
      href={card.href}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl transition-all duration-300 ease-out border ${
        isFeatured
          ? "bg-[#3F251A] border-[#F45A0A] shadow-[0_8px_28px_rgba(0,0,0,0.22)]"
          : "bg-[#362016] border-[#E9D8C0]/16 hover:border-[#F45A0A] hover:bg-[#3F251A] hover:shadow-[0_12px_32px_rgba(0,0,0,0.28)]"
      } hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F45A0A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#2B1810]`}
      aria-label={`${card.num} — ${card.title}: ${card.description}`}
    >
      {/* Featured Orange Top Node Indicator */}
      {isFeatured && (
        <span
          className="absolute -top-1.5 left-8 z-30 h-3 w-3 rounded-xs bg-[#F45A0A]"
          aria-hidden="true"
        />
      )}

      {/* Main Card Content Container: Left Info Area + Right Angled Photo */}
      <div className="relative flex flex-1 items-stretch">
        {/* Left Info Column */}
        <div className={`relative z-10 flex flex-col justify-between p-5 sm:p-6 ${isLarge ? "w-[56%] sm:w-[58%]" : "w-[60%] sm:w-[62%]"}`}>
          <div>
            {/* Index Number + Orange Line */}
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs font-semibold text-[#F45A0A]">
                {card.num}
              </span>
              <span className="h-px w-6 bg-[#F45A0A] transition-all duration-300 group-hover:w-10" />
            </div>

            {/* Outline Icon */}
            <div className="mt-4 sm:mt-5 text-[#F45A0A] transition-transform duration-300 group-hover:scale-105">
              <ExploreCardIcon name={card.icon} size={28} className="h-7 w-7" />
            </div>

            {/* Card Title */}
            <h3 className={`mt-3.5 sm:mt-4 font-sans font-bold tracking-tight text-[#FCFBF8] transition-colors duration-200 group-hover:text-[#F45A0A] ${
              isLarge ? "text-xl sm:text-2xl leading-snug" : "text-lg sm:text-xl leading-snug"
            }`}>
              {card.title}
            </h3>

            {/* Card Description */}
            <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#E9D8C0]/85">
              {card.description}
            </p>
          </div>

          {/* Action Arrow Button at Bottom Left */}
          <div className="mt-6 pt-2">
            <span
              className={`flex h-9 w-9 items-center justify-center rounded-full transition-all duration-200 ${
                isFeatured
                  ? "bg-[#F45A0A] text-white shadow-xs group-hover:bg-[#D94B06] group-hover:scale-105"
                  : "border border-[#E9D8C0]/25 bg-[#2B1810]/60 text-[#F45A0A] group-hover:border-[#F45A0A] group-hover:bg-[#F45A0A] group-hover:text-white"
              }`}
            >
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </span>
          </div>
        </div>

        {/* Right Diagonally Clipped Photo Column */}
        <div
          className={`absolute right-0 top-0 bottom-0 overflow-hidden ${
            isLarge ? "w-[44%] sm:w-[42%]" : "w-[40%] sm:w-[38%]"
          }`}
          style={{
            clipPath: "polygon(18% 0%, 100% 0%, 100% 100%, 0% 100%)",
          }}
        >
          <div className="relative h-full w-full min-h-[220px] overflow-hidden bg-[#1C100B]">
            <Image
              src={card.image}
              alt={card.title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 25vw"
              className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-108"
            />
            <div className="absolute inset-0 bg-[#2B1810]/20 mix-blend-multiply pointer-events-none" />
          </div>
        </div>
      </div>
    </Link>
  );
}
