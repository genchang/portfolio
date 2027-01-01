import Link from "next/link";
import HoverVideo from "./HoverVideo";
import { ArrowRight, ArrowUpRight } from "./icons";
import SitePage from "./SitePage";
import { HARNESS } from "./research/harness";
import HarnessArt from "./research/HarnessArt";
import StudyFeature from "./research/StudyFeature";
import s from "./site.module.css";

export default function Home() {
  return (
    <SitePage current="/">
      <section className={s.intro}>
        <h1>
          <b>I’m Gen.</b> Product designer by trade, <em>tinkerer by nature.</em>
        </h1>
        <div className={s.say}>
          <p>
            I design digital products and design&nbsp;systems, and explore
            how&nbsp;AI&nbsp;can support the way we&nbsp;work.
          </p>
          <Link href="/about" className={s.arrowLink}>
            About me <ArrowUpRight />
          </Link>
        </div>
      </section>

      <section className={s.section}>
        <h2>Latest research</h2>
        <StudyFeature eyebrow="Independent research · 2026">
          <p>
            Exploring how AI can help design teams capture knowledge, audit and
            evolve their systems.
          </p>
        </StudyFeature>
        <Link href={HARNESS.href} className={s.followUp}>
          <span className={s.picture}>
            <HarnessArt />
          </span>
          <div>
            <span className={s.meta}>Continuing the research</span>
            <h3>{HARNESS.title}</h3>
            <p>{HARNESS.description}</p>
            <span className={s.arrowLink}>
              Explore the next phase <ArrowRight />
            </span>
          </div>
        </Link>
      </section>

      <section className={s.section}>
        <h2>Selected case studies</h2>
        <div className={s.caseStudies}>
          <Link href="/vitality" className={s.caseStudy}>
            <span className={s.picture}>
              <span className={s.cropVitality}>
                <HoverVideo
                  src="/home/vitality.mp4"
                  poster="/home/vitality.jpg"
                  alt="Discovery Vitality project illustration of a runner in a park"
                />
              </span>
            </span>
            <div>
              <span className={s.meta}>Discovery Vitality · 2025</span>
              <h3>Built once, shipped everywhere</h3>
              <p>A global rewards platform across 10+ markets.</p>
            </div>
          </Link>
          <Link href="/vision-bank" className={s.caseStudy}>
            <span className={s.picture}>
              <span className={s.cropBank}>
                <HoverVideo
                  src="/home/bank.mp4"
                  poster="/home/bank.jpg"
                  alt="Vision Bank project illustration of bank cards above a tab bar"
                />
              </span>
            </span>
            <div>
              <span className={s.meta}>Vision Bank · 2022</span>
              <h3>Designing the foundations of&nbsp;a&nbsp;digital&nbsp;bank</h3>
              <p>Reusable mobile and tablet design foundations.</p>
            </div>
          </Link>
        </div>
      </section>
    </SitePage>
  );
}
