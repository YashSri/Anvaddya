export function HeroEyebrow({ className = "" }: { className?: string }) {
  return (
    <div className={`hero-eyebrow flex flex-wrap items-center gap-2.5 sm:gap-3 ${className}`}>
      {/* Orange circle dot */}
      <span className="hero-eyebrow-dot h-2 w-2 rounded-full bg-[#F45A0A] shrink-0" aria-hidden="true" />

      {/* Eyebrow Label */}
      <span className="text-xs sm:text-[13px] font-semibold tracking-wider uppercase text-[#F45A0A]">
        School Innovation Ecosystem
      </span>

      {/* Delicate horizontal rule */}
      <span className="hero-eyebrow-line hidden sm:inline-block h-px w-8 bg-[#F45A0A]/40 origin-left" aria-hidden="true" />

      {/* Concrete Curriculum Grade Band */}
      <span className="text-xs font-medium text-[#6A625C]">
        Classes 1 to 12 · Applied STEM Framework
      </span>
    </div>
  );
}

