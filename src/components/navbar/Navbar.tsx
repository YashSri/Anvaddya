"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Search, ChevronDown, ArrowUpRight, Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { cta } from "@/content/site";
import { SearchPanel } from "./SearchPanel";
import { MobileMenu } from "./MobileMenu";
import { SideMenuDrawer } from "../SideMenuDrawer";

function BrandLogoLockup() {
  return (
    <Link href="/" className="group flex items-center gap-2.5 focus:outline-none shrink-0" aria-label="Anvaddya Orbit — Home">
      {/* Anvaddya Flame Mark */}
      <img
        src="/logo-flame.png"
        alt=""
        aria-hidden="true"
        className="h-8 w-auto select-none"
        width={39}
        height={65}
      />

      {/* Wordmark */}
      <div className="flex flex-col leading-none">
        <span className="font-mono text-[0.62rem] font-bold uppercase tracking-[0.2em] text-[#6A625C]">
          ANVADDYA
        </span>
        <span className="font-sans text-[1.25rem] font-bold tracking-tight text-[#2B1810]">
          Orbit
        </span>
      </div>
    </Link>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [programmeOpen, setProgrammeOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isCompact, setIsCompact] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Stable sticky scroll tracking without jittery timer collapses
  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY || 0;
      setIsCompact(y > 40);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setProgrammeOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  // Keyboard shortcut Ctrl+K / Cmd+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const navLinks = [
    { label: "Technology & Domains", href: "/technology-and-domains" },
    { label: "Student Outcomes", href: "/student-outcomes" },
    { label: "For Schools", href: "/for-schools" },
    { label: "Events", href: "/events" },
  ];

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full px-4 sm:px-6 transition-all duration-300 ease-out ${
          isCompact ? "pt-2 pb-1" : "pt-4 pb-2"
        }`}
      >
        <div
          className={`mx-auto flex w-full max-w-[1360px] items-center justify-between rounded-full border border-[#2B1810]/12 bg-[#FCFBF8]/95 px-5 sm:px-8 shadow-[0_4px_24px_-4px_rgba(43,24,16,0.08)] relative overflow-hidden transition-all duration-300 ${
            isCompact ? "h-[58px] shadow-md" : "h-[68px]"
          }`}
        >
          {/* ANIM-BG-05: Specular Sheen Sweep across Navbar Capsule */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
          >
            <div className="absolute top-0 bottom-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#F45A0A]/08 to-transparent animate-glass-sweep-nav pointer-events-none" />
          </div>

          {/* LEFT: Logo Lockup & Divider */}
          <div className="relative z-10 flex items-center">
            <BrandLogoLockup />
            <div className="hidden lg:block h-6 w-px bg-[#2B1810]/12 ml-6 mr-8" aria-hidden="true" />
          </div>

          {/* CENTER: Navigation Links (Desktop) */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7 xl:gap-8">
            {/* Programme Dropdown with active orange underline */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setProgrammeOpen(true)}
              onMouseLeave={() => setProgrammeOpen(false)}
            >
              <button
                type="button"
                onClick={() => setProgrammeOpen((v) => !v)}
                className="group relative flex items-center gap-1.5 py-1 text-[0.92rem] font-medium text-[#2B1810] hover:text-[#F45A0A] transition-colors focus:outline-none"
                aria-expanded={programmeOpen}
              >
                <span>Programme</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 text-[#6A625C] transition-transform duration-200 ${
                    programmeOpen ? "rotate-180 text-[#F45A0A]" : "group-hover:text-[#F45A0A]"
                  }`}
                />
                {/* Active Orange Underline Bar */}
                <span
                  className="absolute -bottom-2 left-0 h-[2.5px] w-full bg-[#F45A0A] rounded-full"
                  aria-hidden="true"
                />
              </button>

              {/* Dropdown panel */}
              {programmeOpen && (
                <div className="absolute left-0 top-full pt-3 z-50">
                  <div className="w-80 rounded-2xl border border-[#2B1810]/12 bg-white p-2.5 shadow-xl">
                    <ul className="space-y-1">
                      {[
                        { title: "The Programme", href: "/programme", desc: "A year-round, school-embedded STEM layer" },
                        { title: "Curriculum Journey", href: "/curriculum", desc: "Classes 1–12 progression stage by stage" },
                        { title: "How We Learn", href: "/how-we-learn", desc: "See-the-Science and the FORGE loop" },
                        { title: "Stream Choice & Pathways", href: "/stream-choice", desc: "Evidence-driven guidance for senior school" },
                      ].map((item) => (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            onClick={() => setProgrammeOpen(false)}
                            className="block rounded-xl px-3.5 py-2.5 transition-colors hover:bg-[#E9D8C0]/45"
                          >
                            <span className="block text-sm font-semibold text-[#2B1810]">
                              {item.title}
                            </span>
                            <span className="block text-xs text-[#6A625C]">
                              {item.desc}
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>

            {/* Other Navigation Links */}
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`group relative py-1 text-[0.92rem] font-medium transition-colors ${
                    isActive ? "text-[#F45A0A] font-semibold" : "text-[#2B1810] hover:text-[#F45A0A]"
                  }`}
                >
                  <span>{link.label}</span>
                  <span
                    aria-hidden="true"
                    className={`absolute -bottom-1 left-0 h-[2px] w-full bg-[#F45A0A] rounded-full transition-transform duration-200 origin-left ${
                      isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* RIGHT: Search, Partner CTA, Menu Button */}
          <div className="flex items-center gap-3 sm:gap-3.5">
            {/* Divider */}
            <div className="hidden sm:block h-6 w-px bg-[#2B1810]/12 mr-1.5" aria-hidden="true" />

            {/* Circular Coffee Froth Search Button */}
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E9D8C0]/55 text-[#2B1810] transition-all hover:bg-[#E9D8C0] active:scale-95 focus:outline-none"
              aria-label="Search website (Ctrl+K)"
              title="Search (Ctrl+K)"
            >
              <Search className="h-4 w-4" />
            </button>

            {/* Solid Orange Pill Button: Partner With Us ↗ */}
            <Link
              href={cta.primary.href}
              className="group inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold text-white transition-all duration-150 active:scale-95 shadow-sm"
              style={{ backgroundColor: "#F45A0A" }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#D94B06")}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#F45A0A")}
            >
              <span>Partner With Us</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            {/* Circular Menu Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E9D8C0]/55 text-[#2B1810] transition-all hover:bg-[#E9D8C0] active:scale-95 focus:outline-none"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              title="Menu"
            >
              {mobileMenuOpen ? <X className="h-4 w-4 text-[#F45A0A]" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Search Modal */}
      <SearchPanel isOpen={searchOpen} onClose={() => setSearchOpen(false)} />

      {/* Mobile Menu Drawer */}
      <MobileMenu isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />

      {/* Desktop Side Menu Drawer */}
      <div className="hidden lg:block">
        <SideMenuDrawer isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
      </div>
    </>
  );
}
