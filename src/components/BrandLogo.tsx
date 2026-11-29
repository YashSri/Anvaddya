import Link from "next/link";

export function BrandMark({
  className = "h-8 w-auto",
}: {
  className?: string;
  tone?: "orange" | "monochrome" | "white";
}) {
  return (
    <img
      src="/logo-flame.png"
      alt=""
      aria-hidden="true"
      className={`select-none ${className}`}
      width={39}
      height={65}
    />
  );
}

export function BrandLogo({
  tone = "dark",
  compact = false,
}: {
  tone?: "dark" | "light";
  compact?: boolean;
}) {
  const titleColor = tone === "light" ? "text-[#FCFBF8]" : "text-[#2B1810]";
  const subColor = tone === "light" ? "text-[#E9D8C0]/80" : "text-[#6A625C]";

  return (
    <Link
      href="/"
      className="group inline-flex items-center gap-2.5 focus:outline-none"
      aria-label="Anvaddya Orbit — Home"
    >
      <BrandMark className="h-8 w-auto transition-transform group-hover:scale-95" />
      <div className="flex flex-col leading-none">
        <span
          className={`text-[0.62rem] font-mono font-bold uppercase tracking-[0.24em] ${subColor} transition-colors group-hover:text-[#F45A0A]`}
        >
          Anvaddya
        </span>
        <span
          className={`font-sans text-[1.25rem] font-bold tracking-tight ${titleColor}`}
        >
          Orbit
        </span>
      </div>
    </Link>
  );
}
