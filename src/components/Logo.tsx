import Link from "next/link";

/**
 * Anvaddya flame mark and wordmark logo.
 */
export function OrbitMark({ className = "h-8 w-auto" }: { className?: string }) {
  return (
    <img
      src="/logo-flame.png"
      alt=""
      aria-hidden="true"
      className={`nav-logo-mark select-none ${className}`}
      width={39}
      height={65}
    />
  );
}

export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const text = tone === "light" ? "text-[#FCFBF8]" : "text-[#2B1810]";
  const sub = tone === "light" ? "text-[#E9D8C0]/80" : "text-[#6A625C]";
  return (
    <Link href="/" className={`group flex items-center gap-2.5 ${text} focus:outline-none`} aria-label="Anvaddya Orbit — Home">
      <OrbitMark />
      <span className="nav-logo-text flex flex-col leading-none">
        <span className={`text-[0.65rem] font-bold uppercase tracking-[0.22em] ${sub} group-hover:text-[#F45A0A] transition-colors`}>
          Anvaddya
        </span>
        <span className={`font-sans text-[1.35rem] font-bold leading-none tracking-tight ${text}`}>
          Orbit
        </span>
      </span>
    </Link>
  );
}
