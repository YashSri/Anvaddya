"use client";

import React, { useEffect, useState } from "react";

export function SitePreloader() {
  const [isMounted, setIsMounted] = useState(false);
  const [isFadingContent, setIsFadingContent] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const [isDestroyed, setIsDestroyed] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    setIsMounted(true);

    // If preloaded already in this session, skip immediately to prevent blocking
    if (typeof window !== "undefined" && window.sessionStorage?.getItem("orbit_preloaded")) {
      setIsDestroyed(true);
      return;
    }

    // Check prefers-reduced-motion
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(motionQuery.matches);

    const handleMotionChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };
    motionQuery.addEventListener("change", handleMotionChange);

    // Prevent background scrolling while preloader is active
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const startTime = performance.now();
    const minDisplayTime = motionQuery.matches ? 150 : 350; // ms
    const maxFallbackTime = 800; // ms fallback

    let timerId: NodeJS.Timeout;

    const startExitSequence = () => {
      try {
        window.sessionStorage?.setItem("orbit_preloaded", "1");
      } catch {}

      // Step 1: Fade out circular ring & text
      setIsFadingContent(true);

      // Step 2: Fade out white background layer
      setTimeout(() => {
        setIsExiting(true);
      }, 120);

      // Step 3: Complete transition, restore body scroll, and unmount
      setTimeout(() => {
        document.body.style.overflow = originalOverflow;
        setIsDestroyed(true);
      }, 350);
    };

    const handleReady = () => {
      const elapsed = performance.now() - startTime;
      const remaining = Math.max(0, minDisplayTime - elapsed);

      timerId = setTimeout(() => {
        startExitSequence();
      }, remaining);
    };

    // Check if document is ready or interactive
    if (typeof document !== "undefined") {
      if (document.readyState === "complete" || document.readyState === "interactive") {
        handleReady();
      } else {
        window.addEventListener("DOMContentLoaded", handleReady, { once: true });
        window.addEventListener("load", handleReady, { once: true });
      }
    }

    // Safety fallback timer so preloader never blocks the user indefinitely
    const fallbackTimer = setTimeout(() => {
      startExitSequence();
    }, maxFallbackTime);

    return () => {
      clearTimeout(timerId);
      clearTimeout(fallbackTimer);
      motionQuery.removeEventListener("change", handleMotionChange);
      document.body.style.overflow = originalOverflow;
    };
  }, []);

  if (isDestroyed) {
    return null;
  }

  const letters = ["A", "n", "v", "a", "d", "d", "y", "a"];

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading Anvaddya Orbit"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 99999,
        backgroundColor: "#FCFBF8",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        height: "100dvh",
        width: "100vw",
        opacity: isExiting ? 0 : 1,
        pointerEvents: isExiting ? "none" : "auto",
        transition: "opacity 0.4s ease-out",
        userSelect: "none",
      }}
      className={`fixed inset-0 z-[99999] flex h-dvh w-screen select-none items-center justify-center bg-[#FCFBF8] transition-opacity duration-400 ease-out ${
        isExiting ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      {/* Central composition: Animated circular ring with centered Anvaddya text */}
      <div
        className={`relative flex items-center justify-center transition-all duration-300 ease-out w-[290px] h-[290px] sm:w-[360px] sm:h-[360px] md:w-[390px] md:h-[390px] ${
          isFadingContent ? "scale-98 opacity-0" : "scale-100 opacity-100"
        }`}
      >
        {/* Flat 2D Precision Circular Loader Ring */}
        <svg
          className={`absolute inset-0 h-full w-full ${
            prefersReducedMotion ? "" : "animate-preloader-spin"
          }`}
          viewBox="0 0 380 380"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Base stationary track circle (Coffee Froth) */}
          <circle
            cx="190"
            cy="190"
            r="176"
            stroke="#E9D8C0"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          {/* Active Brand Orange Arc */}
          <circle
            cx="190"
            cy="190"
            r="176"
            stroke="#F45A0A"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeDasharray="290 815"
          />

          {/* Precision Espresso Segment Marker */}
          <circle
            cx="190"
            cy="190"
            r="176"
            stroke="#2B1810"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray="42 1060"
            strokeDashoffset="-290"
          />

          {/* Subtle Orange Anchor Node */}
          <rect
            x="185"
            y="8"
            width="10"
            height="10"
            fill="#F45A0A"
            rx="2"
          />
        </svg>

        {/* Centered Word: Anvaddya */}
        <div
          className="relative z-10 flex items-center justify-center font-sans text-[30px] sm:text-[44px] md:text-[50px] lg:text-[54px] font-medium tracking-[0.06em] text-[#2B1810]"
          style={{
            fontFamily: "var(--font-inter), var(--font-manrope), sans-serif",
          }}
        >
          {letters.map((char, index) => (
            <span
              key={index}
              className={`inline-block ${
                prefersReducedMotion ? "opacity-100" : "animate-letter-wave"
              }`}
              style={{
                animationDelay: prefersReducedMotion ? "0ms" : `${index * 75}ms`,
              }}
            >
              {char}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
