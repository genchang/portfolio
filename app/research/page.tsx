import Link from "next/link";
import type { CSSProperties } from "react";
import SaFlagIcon from "../SaFlagIcon";
import SiteHeader from "../SiteHeader";
import { articleMetadata } from "./articleMetadata";
import StudyFeature from "./StudyFeature";
import styles from "./research.module.css";

export const metadata = articleMetadata({
  title: "Independent research",
  description:
    "Exploring the intersection of design systems, AI and evolving design workflows through practical experiments.",
});

type Investigation = {
  slug: string;
  title: string;
  description: string;
  icon: string[];
  colours: { tint: string; icon: string; accent: string };
};

// Each investigation keeps its colour on its own page (see its article.css).
const investigations: Investigation[] = [
  {
    slug: "connecting-figma-and-storybook-with-ai",
    title: "Connecting Figma and Storybook with AI",
    description:
      "Keeping design and implementation aligned through AI-assisted workflows.",
    icon: [
      "M9 15L15 9",
      "M11 6L11.5 5.5A5 5 0 0 1 18.5 12.5L18 13",
      "M13 18L12.4 18.5A5 5 0 0 1 5.4 11.5L6 11",
    ],
    colours: { tint: "#e6e9f8", icon: "#5663a5", accent: "#4c5894" },
  },
  {
    slug: "ai-readable-design-system-knowledge",
    title: "Turning design decisions into AI-readable knowledge",
    description: "Capturing patterns, usage rules and design expertise.",
    icon: ["M7 8L3 12L7 16", "M17 8L21 12L17 16", "M14 5L10 19"],
    colours: { tint: "#e2eee6", icon: "#49765f", accent: "#3f6a54" },
  },
  {
    slug: "what-68-ai-generated-builds-taught-me",
    title: "What 68 AI-generated builds taught me",
    description:
      "Investigating failures, refining checks and challenging assumptions.",
    icon: [
      "M3 13L9 7L13 11L21 3",
      "M4 18V21",
      "M8 14V21",
      "M12 16V21",
      "M16 13V21",
      "M20 9V21",
    ],
    colours: { tint: "#f8e3d3", icon: "#aa512e", accent: "#a94421" },
  },
  {
    slug: "making-legacy-design-systems-ai-ready",
    title: "Making legacy design systems AI-ready",
    description: "Applying the approach to existing Figma libraries.",
    icon: [
      "M6 4H18L22 9.5C22 10.5 21.5 11 20.5 11H3.5C2.5 11 2 10.5 2 9.5Z",
      "M3 15H21",
      "M4 19H20",
    ],
    colours: { tint: "#f3eacc", icon: "#8d7130", accent: "#765c20" },
  },
];

export default function ResearchPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader current="/research" />

      {/* Main content */}
      <main className="flex-1 px-4 md:px-6">
        {/* Hero */}
        <section className="pt-12 max-w-[900px]">
          <h1
            className="text-[36px] leading-[42px] md:text-[49.9px] md:leading-[57.2px] tracking-[-0.34px] text-[#32404f] mb-6"
            style={{ fontFamily: "var(--font-tiempos)", fontWeight: 300 }}
          >
            Independent research
          </h1>
          <p
            className="text-[16px] leading-[26px] max-w-[640px]"
            style={{
              fontFamily: "var(--font-geist-sans)",
              fontWeight: 400,
              color: "rgba(50,64,79,0.78)",
            }}
          >
            Exploring the intersection of design systems, AI and evolving design
            workflows through practical experiments.
          </p>
        </section>

        <hr className={styles.rule} />

        <section>
          <span className={styles.sectionLabel}>
            Research study • December 2026
          </span>
          <StudyFeature heading="h2">
            <p className={styles.lead}>
              An investigation into how AI can work with existing design systems
              to capture design knowledge, audit inconsistencies and govern
              change.
            </p>
            <p className={styles.small}>
              Overview • Findings • Practical recommendations
            </p>
            <span className={styles.button}>Read the study →</span>
          </StudyFeature>
        </section>

        <hr className={styles.rule} />

        <section>
          <h2 className={styles.detailTitle}>Explore the research in detail</h2>
          <p className={`${styles.lead} mt-3 mb-6`}>
            Four investigations into the methods, experiments and findings
            behind the study.
          </p>
          {investigations.map((item, i) => (
            <InvestigationCard key={item.slug} item={item} number={i + 1} />
          ))}
        </section>
      </main>

      {/* Footer - matches home */}
      <footer
        className="flex items-center justify-between px-4 md:px-6 py-[20px] mt-8"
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

function InvestigationCard({
  item,
  number,
}: {
  item: Investigation;
  number: number;
}) {
  return (
    <Link
      href={`/research/${item.slug}`}
      className={styles.card}
      style={
        {
          "--tint": item.colours.tint,
          "--icon": item.colours.icon,
          "--accent": item.colours.accent,
        } as CSSProperties
      }
    >
      <span className={styles.icon}>
        <svg
          width="30"
          height="30"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          {item.icon.map((d) => (
            <path key={d} d={d} />
          ))}
        </svg>
      </span>
      <div className={styles.cardText}>
        <span className={styles.meta}>Investigation 0{number}</span>
        <h3 className={styles.cardTitle}>{item.title}</h3>
        <p>{item.description}</p>
      </div>
      <svg
        className={styles.arrow}
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M4 10H16M11 5L16 10L11 15"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </Link>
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
