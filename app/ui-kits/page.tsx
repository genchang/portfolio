import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SaFlagIcon from "../SaFlagIcon";
import SiteHeader from "../SiteHeader";
import KitCard from "./KitCard";
import { visibleKits } from "./kits";

export function generateMetadata(): Metadata {
  if (visibleKits.length === 0) return {};
  return {
    title: "UI kits - Gen Chang",
    description: "AI-ready starter design systems by Gen Chang.",
  };
}

export default function UiKitsPage() {
  if (visibleKits.length === 0) notFound();

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader current="/ui-kits" />

      {/* Main content */}
      <main className="flex-1 px-4 md:px-6">
        {/* Hero */}
        <section className="pt-12 pb-12 max-w-[900px]">
          <h1
            className="text-[36px] leading-[42px] md:text-[49.9px] md:leading-[57.2px] tracking-[-0.34px] text-[#32404f] mb-6"
            style={{ fontFamily: "var(--font-tiempos)", fontWeight: 300 }}
          >
            Starter design systems,{" "}
            <em style={{ fontWeight: 400 }}>ready for AI</em>
          </h1>

          <p
            className="text-[16px] leading-[26px] max-w-[640px]"
            style={{
              fontFamily: "var(--font-geist-sans)",
              fontWeight: 400,
              color: "rgba(50,64,79,0.78)",
            }}
          >
            Each kit pairs design tokens and components with usage rules that
            AI tools can follow, so new screens stay consistent.
          </p>
        </section>

        {/* Kit cards */}
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-6">
          {visibleKits.map((kit) => (
            <KitCard key={kit.url} kit={kit} />
          ))}
        </ul>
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
