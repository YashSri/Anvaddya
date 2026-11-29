import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "./Icon";

type Variant = "primary" | "secondary" | "onNight" | "onNightOutline" | "onBrand";

const styles: Record<Variant, string> = {
  primary: "bg-[#F45A0A] text-white hover:bg-[#D94B06] shadow-sm shadow-[#2B1810]/10",
  secondary: "border border-[#2B1810] text-[#2B1810] hover:bg-[#2B1810] hover:text-[#FCFBF8] bg-transparent",
  onNight: "bg-[#F45A0A] text-white hover:bg-[#D94B06]",
  onNightOutline: "border border-[#E9D8C0]/30 text-[#FCFBF8] hover:border-[#F45A0A] hover:text-[#F45A0A]",
  onBrand: "bg-[#FCFBF8] text-[#2B1810] hover:bg-[#E9D8C0]",
};

const base =
  "group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-[0.95rem] font-semibold transition-all duration-200 active:scale-[0.98]";

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
  arrow = true,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  arrow?: boolean;
}) {
  return (
    <Link href={href} className={`${base} ${styles[variant]} ${className}`}>
      <span>{children}</span>
      {arrow ? (
        <Icon name="arrow" className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
      ) : null}
    </Link>
  );
}

export function TextLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-1.5 font-semibold text-[#F45A0A] underline-offset-4 hover:underline ${className}`}
    >
      {children}
      <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}

export const buttonClasses = { base, ...styles };
