import Link from "next/link";
import type { ReactNode } from "react";
import HoverVideo from "../HoverVideo";
import { ArrowRight, Clock } from "../icons";
import s from "../site.module.css";
import Summary from "./Summary";

export const STUDY_HREF = "/research/design-systems-in-the-age-of-ai";

// The flagship study with its thumbnail, shown on the home and Research pages.
// The whole card opens the study, apart from the button for its summary.
export default function StudyFeature({ eyebrow, children }: { eyebrow?: string; children: ReactNode }) {
  return (
    <div className={s.study}>
      <span className={s.picture}>
        <HoverVideo
          src="/research/study-thumbnail.mp4"
          poster="/research/study-thumbnail.webp"
          alt="A set of design foundations leads to a screen built from them, then to a checklist with one item flagged, and a line loops back to the start"
          autoPlay
        />
      </span>
      <div>
        {eyebrow && <span className={s.meta}>{eyebrow}</span>}
        <h3>Design systems in the age of AI</h3>
        {children}
        <div className={s.studyLinks}>
          <Link href={STUDY_HREF} className={s.arrowLink}>
            Read the study <ArrowRight />
          </Link>
          <span>or</span>
          <button type="button" aria-haspopup="dialog" data-summary-open="">
            <Clock />
            <span>2-min summary</span>
          </button>
        </div>
      </div>
      <Summary />
    </div>
  );
}
