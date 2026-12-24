"use client";

import { useState } from "react";
import Link from "next/link";
import SaFlagIcon from "../SaFlagIcon";

type Project = {
  name: string;
  href: string;
  meta: string;
  description: string;
  image: { src: string; alt: string };
};

const projects: Project[] = [
  {
    name: "Dotty",
    href: "https://www.dottyapp.co.za/",
    meta: "iPhone app • Swift • Claude Code • 2026",
    description:
      "I love a cute, cozy aesthetic, so I wanted to create a sticker-based app where I could quickly capture activities, events, or habits I care about. It's free, with no accounts, subscriptions, or streaks.",
    image: {
      src: "/dottyApp.webp",
      alt: "Dotty on an iPhone, with game nights marked by stickers on a monthly calendar",
    },
  },
  {
    name: "Pocket Realms: Step Quest",
    href: "https://genchang.github.io/pocketrealms_site/index.html",
    meta: "Apple Watch game • Claude Code • 2026",
    description:
      "A low-pressure pixel-art game that turns your daily steps into a little adventure. Your real steps move a hero along the trail to find treasure chests, collect cosy loot, and decorate their camp.",
    image: {
      src: "/pocketRealms.webp",
      alt: "Pocket Realms artwork above three Apple Watch screens: the Witch finding a treasure chest, the Ranger walking a trail, and the Witch's camp at night",
    },
  },
];

export default function SideQuestsPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { label: "Work", href: "/", active: false, external: false },
    { label: "Side quests", href: "/side-quests", active: true, external: false },
    { label: "About", href: "/about", active: false, external: false },
    { label: "Email", href: "mailto:hello@genchang.co.za", active: false, external: true },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/genchang/", active: false, external: true },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar - matches home */}
      <nav
        className="px-4 md:px-6 py-3 md:py-0 md:h-16 shrink-0"
        style={{ borderBottom: "1px solid rgba(50,64,79,0.1)" }}
      >
        <div className="flex items-center justify-between gap-4 md:h-full">
          <div className="flex items-center gap-3 md:gap-4">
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
            <span
              className="hidden lg:inline text-[15px] uppercase leading-[22.5px]"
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
          <div className="hidden md:flex items-center gap-x-6 lg:gap-x-8">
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

      {/* Main content */}
      <main className="flex-1 px-4 md:px-6">
        {/* Hero */}
        <section className="pt-12 pb-12 max-w-[900px]">
          <h1
            className="text-[36px] leading-[42px] md:text-[49.9px] md:leading-[57.2px] tracking-[-0.34px] text-[#32404f] mb-6"
            style={{ fontFamily: "var(--font-tiempos)", fontWeight: 300 }}
          >
            My showcase of creative detours because{" "}
            <em style={{ fontWeight: 400 }}>side quests &gt; main storyline</em>
          </h1>

          <p
            className="text-[16px] leading-[26px] max-w-[640px]"
            style={{
              fontFamily: "var(--font-geist-sans)",
              fontWeight: 400,
              color: "rgba(50,64,79,0.78)",
            }}
          >
            This is where my curiosity turns into side projects that let me
            explore new tools, technologies, and creative rabbit holes -
            somewhere between inspiration, experimentation, and avoiding
            sleep.
          </p>
        </section>

        {/* Side quest cards */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.href} project={project} />
          ))}
        </section>
      </main>

      {/* Footer - matches home */}
      <footer
        className="flex items-center justify-between px-6 py-[20px] mt-8"
        style={{ borderTop: "1px solid rgba(50,64,79,0.1)" }}
      >
        <div className="flex items-center gap-1">
          <span
            className="text-[15px] uppercase leading-[22.5px]"
            style={{
              fontFamily: "var(--font-geist-mono)",
              fontWeight: 400,
              color: "rgba(50,64,79,0.58)",
            }}
          >
            Designed with
          </span>
          <HeartIcon />
          <span
            className="text-[15px] uppercase leading-[22.5px]"
            style={{
              fontFamily: "var(--font-geist-mono)",
              fontWeight: 400,
              color: "rgba(50,64,79,0.58)",
            }}
          >
            by Gen • Cape Town
          </span>
          <SaFlagIcon />
        </div>
      </footer>
    </div>
  );
}

// The title link stretches over the whole card, so the image is clickable too.
function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="relative flex flex-col gap-2 group">
      <div
        className="w-full overflow-hidden"
        style={{ border: "1px solid rgba(50,64,79,0.1)" }}
      >
        <div
          className="w-full bg-[#f4f7f9] overflow-hidden"
          style={{ aspectRatio: "16 / 9" }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={project.image.src}
            alt={project.image.alt}
            className="block w-full h-full object-cover"
          />
        </div>
      </div>
      <div className="flex flex-col gap-3 pt-1">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h2
            className="text-[16px] tracking-[0.6px] text-[#32404f] leading-normal"
            style={{ fontFamily: "var(--font-tiempos)", fontWeight: 300 }}
          >
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 group-hover:text-[#e65f2e] transition-colors after:absolute after:inset-0"
            >
              {project.name}
              <span className="sr-only"> (opens in a new tab)</span>
              <ExternalArrow />
            </a>
          </h2>
          <span
            className="text-[13px] uppercase leading-[20px]"
            style={{
              fontFamily: "var(--font-geist-mono)",
              fontWeight: 400,
              color: "rgba(50,64,79,0.58)",
              letterSpacing: "0.3px",
            }}
          >
            {project.meta}
          </span>
        </div>
        <p
          className="text-[14px] leading-[22px] max-w-[600px]"
          style={{
            fontFamily: "var(--font-geist-sans)",
            fontWeight: 400,
            color: "rgba(50,64,79,0.78)",
          }}
        >
          {project.description}
        </p>
      </div>
    </div>
  );
}

function ExternalArrow() {
  return (
    <svg
      width="11"
      height="11"
      viewBox="0 0 11 11"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M3 8L8 3M8 3H3.5M8 3V7.5"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 15 15"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="mx-1"
      aria-hidden="true"
    >
      <path
        d="M7.5 13C7.5 13 1.5 9.2 1.5 5a3 3 0 0 1 6-0.4A3 3 0 0 1 13.5 5c0 4.2-6 8-6 8Z"
        stroke="rgba(50,64,79,0.58)"
        strokeWidth="1"
        strokeLinejoin="round"
      />
    </svg>
  );
}
