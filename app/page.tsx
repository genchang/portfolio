import Link from "next/link";
import HomeHero from "./HomeHero";
import HoverVideo from "./HoverVideo";
import SaFlagIcon from "./SaFlagIcon";
import SiteHeader from "./SiteHeader";
import StudyFeature from "./research/StudyFeature";
import styles from "./research/research.module.css";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader current="/" />

      {/* Main content */}
      <main className="flex-1 px-4 md:px-6">
        <HomeHero />

        <section className="pt-8">
          <h2 className={styles.sectionLabel}>Latest research</h2>
          <StudyFeature heading="h3" eyebrow="Independent research • 2026">
            <p className={styles.lead}>
              Exploring AI-assisted design governance, knowledge engineering and
              the evolution of existing design systems.
            </p>
            <span className={styles.textLink}>Explore the research →</span>
          </StudyFeature>
        </section>

        <hr className={styles.rule} />

        {/* Project cards */}
        <h2 className={styles.sectionLabel}>Selected work</h2>
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-6">
          {/* Card 1 - Discovery Vitality */}
          <Link href="/vitality" className="flex flex-col gap-2 group">
            <div
              className="w-full overflow-hidden"
              style={{ border: "1px solid rgba(50,64,79,0.1)" }}
            >
              <div
                className="w-full bg-[#f4f7f9] overflow-hidden"
                style={{ aspectRatio: "16 / 9" }}
              >
                <HoverVideo
                  src="/vitality.mp4"
                  aria="Discovery Vitality project illustration"
                  autoPlayOnMobile
                />
              </div>
            </div>
            <div className="flex flex-col gap-3 pt-1">
              <div className="flex flex-col items-start gap-1">
                <span
                  className="text-[16px] tracking-[0.6px] text-[#32404f] leading-normal"
                  style={{ fontFamily: "var(--font-tiempos)", fontWeight: 300 }}
                >
                  Built Once, Shipped Everywhere
                </span>
                <span
                  className="text-[13px] uppercase leading-[20px]"
                  style={{
                    fontFamily: "var(--font-geist-mono)",
                    fontWeight: 400,
                    color: "rgba(50,64,79,0.58)",
                    letterSpacing: "0.3px"
                  }}
                >
                  Discovery Vitality • 2025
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
                Scaling a global rewards platform across 10+ markets - from
                adaptive AI goals to localisation-ready design systems.
              </p>
            </div>
          </Link>

          {/* Card 2 - Vision Bank */}
          <Link href="/vision-bank" className="flex flex-col gap-2 group">
            <div
              className="w-full overflow-hidden"
              style={{ border: "1px solid rgba(50,64,79,0.1)" }}
            >
              <div
                className="w-full bg-[#eff2f7] overflow-hidden"
                style={{ aspectRatio: "16 / 9" }}
              >
                <HoverVideo
                  src="/bank.mp4"
                  aria="Vision Bank project illustration"
                  autoPlayOnMobile
                />
              </div>
            </div>
            <div className="flex flex-col gap-3 pt-1">
              <div className="flex flex-col items-start gap-1">
                <span
                  className="text-[16px] tracking-[0.6px] text-[#32404f] leading-normal"
                  style={{ fontFamily: "var(--font-tiempos)", fontWeight: 300 }}
                >
                  Designing the foundations of a digital bank
                </span>
                <span
                  className="text-[13px] uppercase leading-[20px]"
                  style={{
                    fontFamily: "var(--font-geist-mono)",
                    fontWeight: 400,
                    color: "rgba(50,64,79,0.58)",
                    letterSpacing: "0.3px"
                  }}
                >
                  Vision Bank • 2022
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
                Helping shape customer journeys, white-label systems, and
                reusable design foundations across mobile and tablet
                devices.
              </p>
            </div>
          </Link>
        </section>
      </main>

      {/* Footer */}
      <footer
        className="flex items-center justify-between px-4 md:px-6 py-[20px] mt-8"
        style={{ borderTop: "1px solid rgba(50,64,79,0.1)" }}
      >
        {/* Left: credit */}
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
