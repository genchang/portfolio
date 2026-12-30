"use client";

import Link from "next/link";
import { useState } from "react";
import ExternalArrow from "./ExternalArrow";
import s from "./site.module.css";

type NavItem = { label: string; href: string; external?: boolean };

export default function HeaderNav({ links, current }: { links: NavItem[]; current: string }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const items = links.map(({ label, href, external }) => {
    const isCurrent = href === current;
    // The home page is its own first tab, so it isn't lit there.
    const isLit = isCurrent && href !== "/";
    return (
      <Link
        key={label}
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        aria-current={isCurrent ? "page" : undefined}
        className={isLit ? s.lit : undefined}
        onClick={() => setIsMenuOpen(false)}
      >
        {label}
        {external && (
          <>
            {" "}
            <ExternalArrow />
          </>
        )}
      </Link>
    );
  });

  return (
    <header className={s.header}>
      <nav className={s.nav} aria-label="Main">
        <Link href="/" className={s.brand}>
          Gen Chang
        </Link>
        <div className={s.links}>{items}</div>
        <button
          type="button"
          className={s.menuButton}
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-expanded={isMenuOpen}
          aria-label="Toggle navigation menu"
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M3 7H21M3 12H21M3 17H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
      </nav>
      {isMenuOpen && <div className={s.menu}>{items}</div>}
    </header>
  );
}
