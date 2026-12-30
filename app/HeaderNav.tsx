"use client";

import { useState } from "react";
import Link from "next/link";
import ExternalArrow from "./ExternalArrow";

type NavItem = {
  label: string;
  href: string;
  active?: boolean;
  external?: boolean;
};

export default function HeaderNav({
  navLinks,
  isHome,
}: {
  navLinks: NavItem[];
  isHome: boolean;
}) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav
      className="sticky top-0 z-20 bg-[#fafcfd] whitespace-nowrap px-4 md:px-6 py-3 md:py-0 md:h-16 shrink-0"
      style={{ borderBottom: "1px solid rgba(50,64,79,0.1)" }}
    >
      <div className="flex items-center justify-between gap-4 md:h-full">
        <div className="flex items-center gap-3 md:gap-4">
          {isHome ? (
            <span
              className="text-[15px] uppercase leading-[22.5px]"
              style={{
                fontFamily: "var(--font-geist-mono)",
                fontWeight: 500,
                color: "#32404f",
              }}
            >
              Gen Chang
            </span>
          ) : (
            <Link
              href="/"
              className="text-[15px] uppercase leading-[22.5px]"
              style={{
                fontFamily: "var(--font-geist-mono)",
                fontWeight: 500,
                color: "#32404f",
              }}
            >
              Gen Chang
            </Link>
          )}
          <span
            className="hidden xl:inline text-[15px] uppercase leading-[22.5px]"
            style={{
              fontFamily: "var(--font-geist-mono)",
              fontWeight: 400,
              color: "rgba(50,64,79,0.58)",
            }}
          >
            Product Designer + professional dabbler
          </span>
        </div>

        {/* Desktop nav links */}
        <div className="hidden md:flex items-center gap-x-5 min-[901px]:gap-x-6 lg:gap-x-8">
          {navLinks.map(({ label, href, active, external }) => (
            <Link
              key={label}
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              className={`text-[15px] uppercase leading-[22.5px] cursor-pointer inline-flex items-center gap-1.5 transition-colors ${active ? "text-[#e65f2e]" : "text-[rgba(50,64,79,0.58)] hover:text-[#e65f2e]"}`}
              style={{
                fontFamily: "var(--font-geist-mono)",
                fontWeight: 400,
              }}
            >
              {label}
              {external && <ExternalArrow />}
            </Link>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-expanded={isMenuOpen}
          aria-label="Toggle navigation menu"
          className="md:hidden text-[#32404f]"
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M3 7H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <path d="M3 12H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <path d="M3 17H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      {/* Mobile dropdown */}
      <div className={`${isMenuOpen ? "flex" : "hidden"} md:hidden flex-col items-start gap-2 mt-3`}>
        {navLinks.map(({ label, href, active, external }) => (
          <Link
            key={label}
            href={href}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            onClick={() => setIsMenuOpen(false)}
            className={`text-[15px] uppercase leading-[22.5px] cursor-pointer inline-flex items-center gap-1.5 transition-colors ${active ? "text-[#e65f2e]" : "text-[rgba(50,64,79,0.58)] hover:text-[#e65f2e]"}`}
            style={{
              fontFamily: "var(--font-geist-mono)",
              fontWeight: 400,
            }}
          >
            {label}
            {external && <ExternalArrow />}
          </Link>
        ))}
      </div>
    </nav>
  );
}
