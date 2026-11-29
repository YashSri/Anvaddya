"use client";

import React from "react";
import Image from "next/image";

interface LogoCardProps {
  name: string;
  logo: string;
  alt: string;
  category?: string;
  location?: string;
  className?: string;
  priority?: boolean;
}

export function LogoCard({
  name,
  logo,
  alt,
  category,
  location,
  className = "",
  priority = false,
}: LogoCardProps) {
  return (
    <div
      role="group"
      aria-label={name}
      className={`group relative shrink-0 select-none bg-white rounded-2xl border border-[#2B1810]/12 
        shadow-[0_6px_24px_rgba(43,24,16,0.03)] hover:shadow-[0_14px_34px_rgba(43,24,16,0.08)] 
        hover:border-[#F45A0A]/45 transition-all duration-300 ease-out 
        -skew-x-[12deg] overflow-visible ${className}`}
    >
      {/* Subtle top-right orange node on hover */}
      <div
        className="pointer-events-none absolute -top-1 -right-1 h-2 w-2 rounded-full bg-[#F45A0A] opacity-0 
        group-hover:opacity-100 transition-opacity duration-300"
        aria-hidden="true"
      />

      {/* Counter-skewed interior container ensuring pristine, unskewed brand logos */}
      <div className="flex h-full w-full items-center justify-center p-4 sm:p-5 lg:p-6 skew-x-[12deg]">
        <div className="relative flex h-full w-full items-center justify-center">
          <Image
            src={logo}
            alt={alt}
            width={240}
            height={80}
            priority={priority}
            unoptimized={logo.endsWith(".svg")}
            draggable={false}
            className="max-h-[52px] sm:max-h-[58px] lg:max-h-[64px] w-auto max-w-[85%] object-contain 
              filter group-hover:scale-[1.03] transition-transform duration-300 ease-out"
          />
        </div>
      </div>
    </div>
  );
}
