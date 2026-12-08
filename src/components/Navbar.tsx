"use client";

import React, { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Overview", href: "#overview" },
  { label: "Bhasma Aarti", href: "#bhasma-aarti" },
  { label: "Mahakal Lok", href: "#mahakal-lok" },
  { label: "Explore Ujjain", href: "#explore-ujjain" },
  { label: "Stay", href: "#stay" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    const onResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[rgba(9,9,9,0.75)] backdrop-blur-xl border-b border-white/[0.08] py-3"
          : "bg-transparent border-b border-transparent py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-4">
        {/* Left: Minimal Brand Wordmark */}
        <a
          href="#overview"
          className="font-serif text-lg sm:text-xl font-semibold tracking-[0.22em] text-[#F5F0E7] hover:text-[#C6A66B] transition-colors"
        >
          MAHAKAL
        </a>

        {/* Center: Minimalist Links (Desktop) */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 lg:gap-9"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs font-medium tracking-wide text-white/70 hover:text-[#F5F0E7] transition-colors relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-px after:bg-[#C6A66B] hover:after:w-full after:transition-all after:duration-300"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right: Primary CTA */}
        <div className="flex items-center gap-3">
          <a
            href="#plan-visit"
            className="hidden sm:inline-flex items-center justify-center px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide text-[#F5F0E7] bg-[#15120F]/90 gold-border-glow"
          >
            Plan Your Visit
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-lg text-[#F5F0E7]/80 hover:text-[#F5F0E7] hover:bg-white/5 transition-colors"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden bg-[#090909]/95 backdrop-blur-xl border-b border-white/10 px-6 py-5 space-y-4">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="text-sm font-medium text-white/80 hover:text-[#C6A66B] transition-colors py-1"
              >
                {item.label}
              </a>
            ))}
          </div>
          <a
            href="#plan-visit"
            onClick={() => setMobileOpen(false)}
            className="inline-flex w-full items-center justify-center px-4 py-2.5 rounded-full text-xs font-semibold tracking-wide text-[#F5F0E7] bg-[#15120F] gold-border-glow"
          >
            Plan Your Visit
          </a>
        </div>
      )}
    </header>
  );
}
