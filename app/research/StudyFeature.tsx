import Link from "next/link";
import type { ReactNode } from "react";
import HoverVideo from "../HoverVideo";
import { ArrowRight } from "../icons";
import s from "../site.module.css";

export const STUDY_HREF = "/research/design-systems-in-the-age-of-ai";

// The flagship study with its thumbnail, shown on the home and Research pages.
export default function StudyFeature({ eyebrow, children }: { eyebrow: string; children: ReactNode }) {
  return (
    <Link href={STUDY_HREF} className={s.study}>
      <span className={s.picture}>
        <HoverVideo
          src="/research/study-thumbnail.mp4"
          poster="/research/study-thumbnail.webp"
          alt="A set of design foundations leads to a screen built from them, then to a checklist with one item flagged, and a line loops back to the start"
          autoPlay
        />
      </span>
      <div>
        <span className={s.meta}>{eyebrow}</span>
        <h3>Design systems in the age of AI</h3>
        {children}
        <span className={s.arrowLink}>
          Read the study <ArrowRight />
        </span>
      </div>
    </Link>
  );
}
