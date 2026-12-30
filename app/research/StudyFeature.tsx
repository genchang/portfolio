import Link from "next/link";
import type { ReactNode } from "react";
import HoverVideo from "../HoverVideo";
import styles from "./research.module.css";

export const STUDY_HREF = "/research/design-systems-in-the-age-of-ai";

// The flagship study with its thumbnail, shown on the home and Research pages.
export default function StudyFeature({
  heading: Heading,
  eyebrow,
  children,
}: {
  heading: "h2" | "h3";
  eyebrow?: string;
  children: ReactNode;
}) {
  return (
    <div className={styles.container}>
      <Link href={STUDY_HREF} className={styles.study}>
        <span className={styles.thumbnail}>
          <HoverVideo
            src="/research/study-thumbnail.mp4"
            poster="/research/study-thumbnail.webp"
            aria="Design foundations lead to a screen built from them, then to a checklist with one item flagged, and a line loops back to the start"
            autoPlayOnMobile
          />
        </span>
        <div className={styles.studyText}>
          {eyebrow && <span className={styles.meta}>{eyebrow}</span>}
          <Heading className={styles.studyTitle}>Design systems in the age of AI</Heading>
          {children}
        </div>
      </Link>
    </div>
  );
}
