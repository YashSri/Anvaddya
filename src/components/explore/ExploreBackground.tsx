"use client";

import React from "react";

interface ExploreBackgroundProps {
  inView: boolean;
  activeCardIndex: number | null;
}

export function ExploreBackground({ inView, activeCardIndex }: ExploreBackgroundProps) {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-0 select-none overflow-hidden"
      aria-hidden="true"
    >
      {/* 1. Dotted Coordinate Blueprint Grid */}
      <svg className="absolute inset-0 h-full w-full opacity-25" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="explore-bg-grid" width="48" height="48" patternUnits="userSpaceOnUse">
            <circle cx="24" cy="24" r="0.75" fill="#E9D8C0" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#explore-bg-grid)" />
      </svg>

      {/* 2. Technical Blueprint Vector Geometry (Sweeping Arc & Connector Paths on Espresso) */}
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Subtle Drifting Guide Lines */}
        <g className="explore-guide-drift opacity-25">
          <line x1="0" y1="120" x2="1600" y2="120" stroke="#E9D8C0" strokeWidth="0.75" strokeDasharray="4 6" />
          <line x1="0" y1="520" x2="1600" y2="520" stroke="#E9D8C0" strokeWidth="0.75" strokeDasharray="3 6" />
          <line x1="0" y1="820" x2="1600" y2="820" stroke="#E9D8C0" strokeWidth="0.75" />
          <line x1="420" y1="0" x2="420" y2="900" stroke="#E9D8C0" strokeOpacity="0.4" strokeWidth="0.75" />
          <line x1="1500" y1="0" x2="1500" y2="900" stroke="#E9D8C0" strokeWidth="0.75" />
        </g>

        {/* Large sweeping circular arc on left side */}
        <path
          d="M 400 0 C 120 180, 0 420, 100 680 C 180 840, 360 900, 420 900"
          stroke={inView ? "#F45A0A" : "#E9D8C0"}
          strokeWidth="1.2"
          strokeOpacity={inView ? "0.6" : "0.2"}
          strokeDasharray="1400"
          strokeDashoffset={inView ? "0" : "1400"}
          className="transition-all duration-1000 ease-out"
        />

        {/* Outer concentric subtle arc */}
        <path
          d="M 440 0 C 180 200, 60 450, 160 700 C 240 850, 420 900, 480 900"
          stroke="#E9D8C0"
          strokeWidth="0.75"
          strokeDasharray="6 8"
          strokeOpacity="0.22"
        />

        {/* Square Anchor Node on Left Arc */}
        <rect
          x="91"
          y="586"
          width="8"
          height="8"
          fill="#F45A0A"
          className="transition-transform duration-500"
        />

        {/* Horizontal Connector Path with square node */}
        <g className="transition-all duration-500">
          <path
            d="M 100 700 H 360 C 380 700, 390 710, 400 720 V 780 H 420"
            stroke="#F45A0A"
            strokeWidth="1"
            strokeOpacity="0.45"
          />
          <rect x="386" y="716" width="6" height="6" fill="#F45A0A" />

          {/* Top route line above Card 01 */}
          <path
            d="M 780 110 H 1080 V 100 H 1100"
            stroke="#F45A0A"
            strokeWidth="1"
            strokeOpacity="0.6"
          />
          <rect x="1076" y="96" width="7" height="7" fill="#F45A0A" />

          {/* Right vertical connector line to index rail */}
          <line
            x1="1500"
            y1="60"
            x2="1500"
            y2="820"
            stroke="#E9D8C0"
            strokeOpacity="0.2"
            strokeWidth="0.75"
          />
          <rect
            x="1496"
            y="265"
            width="8"
            height="8"
            fill="#F45A0A"
            className="transition-all duration-300"
          />
          <line
            x1="1470"
            y1="269"
            x2="1496"
            y2="269"
            stroke="#F45A0A"
            strokeWidth="1"
          />
        </g>
      </svg>

      {/* 3. Bottom-Right Blueprint Metadata */}
      <div className="absolute bottom-8 right-6 hidden select-none text-right font-mono text-[10px] uppercase tracking-[0.25em] text-[#E9D8C0]/70 sm:right-10 lg:block xl:right-14">
        <div className="mb-2 flex items-center justify-end">
          <span className="text-[#F45A0A] font-sans font-light text-xs">+</span>
        </div>
        <div className="leading-relaxed">
          <p className="font-semibold text-[#FCFBF8]">REAL</p>
          <p>CHALLENGES</p>
          <p className="font-semibold text-[#F45A0A]">REAL</p>
          <p>LEARNING</p>
        </div>
      </div>

      <style jsx>{`
        @keyframes subtleDrift {
          0% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(2.5px);
          }
          100% {
            transform: translateY(0px);
          }
        }
        .explore-guide-drift {
          animation: subtleDrift 8s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .explore-guide-drift {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}
