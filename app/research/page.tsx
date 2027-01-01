import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowRight } from "../icons";
import SitePage from "../SitePage";
import s from "../site.module.css";
import { articleMetadata } from "./articleMetadata";
import { HARNESS } from "./harness";
import HarnessArt from "./HarnessArt";
import StudyFeature from "./StudyFeature";

export const metadata = articleMetadata({
  title: "Independent research",
  description:
    "Exploring AI, design systems and evolving design workflows through practical experiments.",
});

type Investigation = {
  slug: string;
  title: string;
  icon: string[];
  colours: { tint: string; icon: string; accent: string };
};

// Each investigation keeps its colour on its own page (see its article.css).
const investigations: Investigation[] = [
  {
    slug: "connecting-figma-and-storybook-with-ai",
    title: "Connecting Figma and Storybook with AI",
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
    icon: ["M7 8L3 12L7 16", "M17 8L21 12L17 16", "M14 5L10 19"],
    colours: { tint: "#e2eee6", icon: "#49765f", accent: "#3f6a54" },
  },
  {
    slug: "what-68-ai-generated-builds-taught-me",
    title: "What 68 AI-generated builds taught me",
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
    <SitePage current="/research">
      <section className={`${s.intro} ${s.pageHead} ${s.researchHead}`}>
        <h1>Independent research</h1>
        <div className={s.say}>
          <p>Exploring AI, design systems and evolving design workflows through practical experiments.</p>
        </div>
      </section>

      <section className={`${s.section} ${s.phase}`}>
        <h2>Phase 01 · Foundational research</h2>
        <StudyFeature>
          <p>Investigating how AI can capture design knowledge, audit inconsistencies and govern change.</p>
        </StudyFeature>
        <div className={s.supporting}>
          <h3>Supporting investigations</h3>
          <div className={s.investigations}>
            {investigations.map(({ slug, title, icon, colours }) => (
              <Link
                key={slug}
                href={`/research/${slug}`}
                className={s.investigation}
                style={{ "--accent": colours.accent } as CSSProperties}
              >
                <span className={s.tile} style={{ background: colours.tint }}>
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke={colours.icon}
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    {icon.map((d) => (
                      <path key={d} d={d} />
                    ))}
                  </svg>
                </span>
                <h4>{title}</h4>
                <svg className={s.arrow} width="17" height="17" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path
                    d="M4 10H16M11 5L16 10L11 15"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className={`${s.section} ${s.phase}`}>
        <h2>Phase 02 · Continuing the research</h2>
        <Link href={HARNESS.href} className={s.study}>
          <span className={s.picture}>
            <HarnessArt />
          </span>
          <div>
            <h3>{HARNESS.title}</h3>
            <p>{HARNESS.description}</p>
            <span className={s.arrowLink}>
              Explore the design harness <ArrowRight />
            </span>
          </div>
        </Link>
      </section>
    </SitePage>
  );
}
