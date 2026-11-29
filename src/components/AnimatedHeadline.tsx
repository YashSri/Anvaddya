export function AnimatedHeadline({ className = "" }: { className?: string }) {
  return (
    <h1
      className={`hero-headline font-sans text-[2.75rem] font-bold leading-[1.08] tracking-tight text-[#2B1810] sm:text-6xl lg:text-[4.25rem] xl:text-[4.75rem] ${className}`}
    >
      {/* Line 1 */}
      <span className="block overflow-hidden">
        <span className="hero-headline-line block translate-y-0 opacity-100 will-change-transform">
          Real learning for a
        </span>
      </span>

      {/* Line 2: Signature Editorial Serif Italic */}
      <span className="block overflow-hidden mt-1 sm:mt-1.5">
        <span className="hero-headline-line block translate-y-0 opacity-100 will-change-transform">
          <span className="font-[family-name:var(--font-serif)] italic font-normal text-[#F45A0A] tracking-normal text-[3.15rem] sm:text-7xl lg:text-[5rem] xl:text-[5.4rem]">
            bolder generation
          </span>
        </span>
      </span>
    </h1>
  );
}

