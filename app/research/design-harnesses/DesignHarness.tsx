"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useState, type CSSProperties } from "react";
import { exploreView, type Area } from "./explore";
import { FIRST_SIZE, PRESET, layoutView, type Size } from "./sizing";
import { STEP_TIMERS, storyView } from "./story";

const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// The whole article: its text, the clickable diagram (explore.ts) and the
// eight-step story (story.ts). Both are drawn at a fixed size and scaled to fit.
export default function DesignHarness() {
  const [picked, setPicked] = useState<{ area: Area; count: number }>({ area: "harness", count: 0 });
  const [story, setStory] = useState({ step: 0, tick: 0 });
  const [size, setSize] = useState<Size>(FIRST_SIZE);

  useLayoutEffect(() => {
    let seen = false;
    const measure = () => {
      const width = document.documentElement.clientWidth;
      const height = window.innerHeight - 50;
      const first = !seen;
      seen = true;
      setSize((was) => {
        const sameWidth = width === was.width;
        if (sameWidth && height === was.height) return was;
        // A phone's address bar sliding away must not resize the diagram.
        if (!first && sameWidth && width < 1000 && Math.abs(height - was.height) < 130) return was;
        return { width, height };
      });
    };
    const observer = new ResizeObserver(measure);
    observer.observe(document.documentElement);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  // Steps 6 to 8 carry on by themselves once opened.
  useEffect(() => {
    const timer = STEP_TIMERS[story.step];
    if (!timer || story.tick >= timer.ticks) return;
    const id = setTimeout(
      () => setStory((s) => ({ ...s, tick: s.tick + 1 })),
      timer.pauses?.[story.tick] ?? (story.tick === 0 ? timer.first : timer.each),
    );
    return () => clearTimeout(id);
  }, [story]);

  const show = (to: number) => {
    const step = Math.max(0, Math.min(7, to));
    if (step !== story.step) setStory({ step, tick: calm() ? (STEP_TIMERS[step]?.ticks ?? 0) : 0 });
  };
  const pick = (area: Area) => () => setPicked((p) => ({ area, count: p.count + 1 }));

  const layout = layoutView(size);
  const view = {
    ...exploreView(picked.area, picked.count),
    ...storyView(story.step, story.tick, size),
    ...layout,
    pickHarness: pick("harness"),
    pickDs: pick("ds"),
    pickKn: pick("kn"),
    pickAi: pick("ai"),
    pickDsk: pick("dsk"),
    pickDsai: pick("dsai"),
    pickKnai: pick("knai"),
    next: () => show(story.step === 7 ? 0 : story.step + 1),
    back: () => show(story.step - 1),
    p0: () => show(0),
    p1: () => show(1),
    p2: () => show(2),
    p3: () => show(3),
    p4: () => show(4),
    p5: () => show(5),
    p6: () => show(6),
    p7: () => show(7),
  };

  return (
    <div
      id="harness"
      className={layout.className}
      style={layout.style as CSSProperties}
      suppressHydrationWarning
    >
      <script dangerouslySetInnerHTML={{ __html: PRESET }} />
      <header
        style={{
          position: "sticky",
          top: "0px",
          zIndex: "20",
          height: "50px",
          boxSizing: "border-box",
          background: "#FCF7F4",
          borderBottom: "1px solid #EADDD1",
        }}
      >
        <div
          style={{
            maxWidth: "1280px",
            height: "100%",
            margin: "0 auto",
            boxSizing: "border-box",
            padding: "0 var(--pad)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "24px",
            fontSize: "14px",
            lineHeight: "20px",
          }}
          className="bar"
        >
          <Link
            href="/research"
            className="bk"
            style={{ display: "inline-flex", alignItems: "center", height: "44px", fontWeight: "500" }}
          >
            ← Back to research
          </Link>
          <Link href="/" style={{ display: "inline-flex", alignItems: "center", height: "44px" }}>
            Gen Chang / Portfolio
          </Link>
        </div>
      </header>
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          boxSizing: "border-box",
          padding: "var(--g1) var(--pad) 0",
        }}
      >
        <p className="eb" style={{ margin: "0", color: "#A94421" }}>
          Follow-up research
        </p>
        <h1
          style={{
            margin: "12px 0 0",
            fontSize: "42px",
            lineHeight: "50px",
            fontWeight: "700",
            letterSpacing: "-0.025em",
            color: "#1F2A35",
            textWrap: "balance",
          }}
        >
          From design systems to design harnesses
        </h1>
        <p
          className="ld"
          style={{ margin: "12px 0 0", fontSize: "20px", lineHeight: "30px", color: "#1F2A35" }}
        >
          Exploring how design systems and collective product knowledge could form a design harness for AI.
        </p>
        <p
          className="ap"
          style={{
            margin: "32px 0 0",
            maxWidth: "680px",
            fontSize: "17px",
            lineHeight: "28px",
            color: "#1F2A35",
            textWrap: "pretty",
          }}
        >
          In <Link href="/research/design-systems-in-the-age-of-ai">my research with ds-fintech</Link>, I
          built a design system for AI to work from. It left me with a new question: how could an established
          team help AI understand the products they already have, without rebuilding their design systems or
          documenting everything first?
        </p>
        <p
          className="ap"
          style={{
            margin: "20px 0 0",
            maxWidth: "680px",
            fontSize: "17px",
            lineHeight: "28px",
            color: "#1F2A35",
            textWrap: "pretty",
          }}
        >
          The concept of a design harness offers an interesting way to explore this.
        </p>
      </div>
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          boxSizing: "border-box",
          padding: "var(--g2) var(--pad) 32px",
        }}
      >
        <h2
          style={{
            margin: "0",
            fontSize: "30px",
            lineHeight: "38px",
            fontWeight: "600",
            letterSpacing: "-0.02em",
            color: "#1F2A35",
            textWrap: "balance",
          }}
        >
          A design system is only part of the picture.
        </h2>
      </div>
      <div className="vw" style={{ position: "relative", width: "100%", height: view.vnH }}>
        <section
          className="ex"
          aria-label="Explore the design harness"
          style={{
            position: "absolute",
            left: "50%",
            top: "0px",
            marginLeft: "-576px",
            transform: view.vnK,
            transformOrigin: "top center",
            width: "1152px",
            height: "868px",
            boxSizing: "border-box",
            padding: "40px 40px 0",
            borderRadius: "14px",
            background: "#E8EFEA",
            color: "#1F2A35",
            display: "flex",
            flexDirection: "column",
            gap: "32px",
          }}
        >
          <div className="exp">
            <div
              className="exh"
              style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "32px" }}
            >
              <h3
                style={{
                  margin: "0",
                  fontSize: "24px",
                  lineHeight: "32px",
                  fontWeight: "600",
                  letterSpacing: "-0.02em",
                }}
              >
                Explore the design harness
              </h3>
              <p
                style={{
                  margin: "0",
                  flexShrink: "0",
                  display: "flex",
                  gap: "10px",
                  alignItems: "center",
                  fontSize: "14px",
                  lineHeight: "20px",
                  fontWeight: "500",
                  color: "#1F2A35",
                }}
              >
                <span style={{ display: "flex" }}>
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    style={{ flexShrink: "0" }}
                  >
                    <path
                      d="M3 2.5l9.5 4.2-4 1.5-1.6 4.1z"
                      fill="currentColor"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinejoin="round"
                    ></path>
                  </svg>
                </span>
                Select any area to explore what it offers and what&apos;s missing.
              </p>
            </div>
            <p style={{ margin: "6px 0 0", fontSize: "16px", lineHeight: "24px", color: "#5D5A58" }}>
              Connecting AI to your design system and the collective knowledge behind your product.
            </p>
          </div>
          <div
            className="exr"
            style={{
              display: "flex",
              flexDirection: "row",
              gap: "24px",
              alignItems: "center",
              height: "692px",
            }}
          >
            <div
              className="vb"
              style={{
                position: "relative",
                marginLeft: "-12px",
                width: "600px",
                height: "560px",
                flexShrink: "0",
              }}
            >
              <div
                aria-hidden="true"
                className={view.cls.ds}
                style={
                  {
                    "--c": "#84B292",
                    "--h": "rgba(132, 178, 146, 0.25)",
                    position: "absolute",
                    left: "20px",
                    top: "0px",
                    width: "380px",
                    height: "380px",
                    borderRadius: "50%",
                    background: "rgba(132, 178, 146, 0.30)",
                    border: "1.5px solid #84B292",
                  } as CSSProperties
                }
              ></div>
              <div
                aria-hidden="true"
                className={view.cls.kn}
                style={
                  {
                    "--c": "#E0A07E",
                    "--h": "rgba(224, 160, 126, 0.25)",
                    position: "absolute",
                    left: "200px",
                    top: "0px",
                    width: "380px",
                    height: "380px",
                    borderRadius: "50%",
                    background: "rgba(232, 160, 122, 0.28)",
                    border: "1.5px solid #E0A07E",
                  } as CSSProperties
                }
              ></div>
              <div
                aria-hidden="true"
                className={view.cls.ai}
                style={
                  {
                    "--c": "#8CA3B2",
                    "--h": "rgba(140, 163, 178, 0.28)",
                    position: "absolute",
                    left: "110px",
                    top: "160px",
                    width: "380px",
                    height: "380px",
                    borderRadius: "50%",
                    background: "rgba(120, 150, 170, 0.24)",
                    border: "1.5px solid #8CA3B2",
                  } as CSSProperties
                }
              ></div>
              <svg
                aria-hidden="true"
                width="0"
                height="0"
                style={{ position: "absolute", width: "0", height: "0" }}
              >
                <defs>
                  <clipPath id="vA">
                    <circle cx="210" cy="190" r="190"></circle>
                  </clipPath>
                  <clipPath id="vB">
                    <circle cx="390" cy="190" r="190"></circle>
                  </clipPath>
                  <mask id="m-ds" maskUnits="userSpaceOnUse" x="0" y="0" width="600" height="560">
                    <rect width="600" height="560" fill="black"></rect>
                    <circle cx="210" cy="190" r="190" fill="white"></circle>
                    <circle cx="390" cy="190" r="190" fill="black"></circle>
                    <circle cx="300" cy="350" r="190" fill="black"></circle>
                  </mask>
                  <mask id="m-kn" maskUnits="userSpaceOnUse" x="0" y="0" width="600" height="560">
                    <rect width="600" height="560" fill="black"></rect>
                    <circle cx="390" cy="190" r="190" fill="white"></circle>
                    <circle cx="210" cy="190" r="190" fill="black"></circle>
                    <circle cx="300" cy="350" r="190" fill="black"></circle>
                  </mask>
                  <mask id="m-ai" maskUnits="userSpaceOnUse" x="0" y="0" width="600" height="560">
                    <rect width="600" height="560" fill="black"></rect>
                    <circle cx="300" cy="350" r="190" fill="white"></circle>
                    <circle cx="210" cy="190" r="190" fill="black"></circle>
                    <circle cx="390" cy="190" r="190" fill="black"></circle>
                  </mask>
                  <mask id="m-dsk" maskUnits="userSpaceOnUse" x="0" y="0" width="600" height="560">
                    <rect width="600" height="560" fill="black"></rect>
                    <g clipPath="url(#vA)">
                      <circle cx="390" cy="190" r="190" fill="white"></circle>
                    </g>
                    <circle cx="300" cy="350" r="190" fill="black"></circle>
                  </mask>
                  <mask id="m-dsai" maskUnits="userSpaceOnUse" x="0" y="0" width="600" height="560">
                    <rect width="600" height="560" fill="black"></rect>
                    <g clipPath="url(#vA)">
                      <circle cx="300" cy="350" r="190" fill="white"></circle>
                    </g>
                    <circle cx="390" cy="190" r="190" fill="black"></circle>
                  </mask>
                  <mask id="m-knai" maskUnits="userSpaceOnUse" x="0" y="0" width="600" height="560">
                    <rect width="600" height="560" fill="black"></rect>
                    <g clipPath="url(#vB)">
                      <circle cx="300" cy="350" r="190" fill="white"></circle>
                    </g>
                    <circle cx="210" cy="190" r="190" fill="black"></circle>
                  </mask>
                  <mask id="m-harness" maskUnits="userSpaceOnUse" x="0" y="0" width="600" height="560">
                    <rect width="600" height="560" fill="black"></rect>
                    <g clipPath="url(#vA)">
                      <g clipPath="url(#vB)">
                        <circle cx="300" cy="350" r="190" fill="white"></circle>
                      </g>
                    </g>
                  </mask>
                </defs>
              </svg>
              {view.hl.ds && (
                <>
                  <svg
                    aria-hidden="true"
                    className="hl"
                    width="600"
                    height="560"
                    viewBox="0 0 600 560"
                    style={{
                      position: "absolute",
                      left: "0px",
                      top: "0px",
                      width: "600px",
                      height: "560px",
                      pointerEvents: "none",
                    }}
                  >
                    <rect width="600" height="560" fill="#1F2A35" fillOpacity="0.24" mask="url(#m-ds)"></rect>
                  </svg>
                </>
              )}
              {view.hl.kn && (
                <>
                  <svg
                    aria-hidden="true"
                    className="hl"
                    width="600"
                    height="560"
                    viewBox="0 0 600 560"
                    style={{
                      position: "absolute",
                      left: "0px",
                      top: "0px",
                      width: "600px",
                      height: "560px",
                      pointerEvents: "none",
                    }}
                  >
                    <rect width="600" height="560" fill="#1F2A35" fillOpacity="0.24" mask="url(#m-kn)"></rect>
                  </svg>
                </>
              )}
              {view.hl.ai && (
                <>
                  <svg
                    aria-hidden="true"
                    className="hl"
                    width="600"
                    height="560"
                    viewBox="0 0 600 560"
                    style={{
                      position: "absolute",
                      left: "0px",
                      top: "0px",
                      width: "600px",
                      height: "560px",
                      pointerEvents: "none",
                    }}
                  >
                    <rect width="600" height="560" fill="#1F2A35" fillOpacity="0.24" mask="url(#m-ai)"></rect>
                  </svg>
                </>
              )}
              {view.hl.dsk && (
                <>
                  <svg
                    aria-hidden="true"
                    className="hl"
                    width="600"
                    height="560"
                    viewBox="0 0 600 560"
                    style={{
                      position: "absolute",
                      left: "0px",
                      top: "0px",
                      width: "600px",
                      height: "560px",
                      pointerEvents: "none",
                    }}
                  >
                    <rect
                      width="600"
                      height="560"
                      fill="#1F2A35"
                      fillOpacity="0.24"
                      mask="url(#m-dsk)"
                    ></rect>
                  </svg>
                </>
              )}
              {view.hl.dsai && (
                <>
                  <svg
                    aria-hidden="true"
                    className="hl"
                    width="600"
                    height="560"
                    viewBox="0 0 600 560"
                    style={{
                      position: "absolute",
                      left: "0px",
                      top: "0px",
                      width: "600px",
                      height: "560px",
                      pointerEvents: "none",
                    }}
                  >
                    <rect
                      width="600"
                      height="560"
                      fill="#1F2A35"
                      fillOpacity="0.24"
                      mask="url(#m-dsai)"
                    ></rect>
                  </svg>
                </>
              )}
              {view.hl.knai && (
                <>
                  <svg
                    aria-hidden="true"
                    className="hl"
                    width="600"
                    height="560"
                    viewBox="0 0 600 560"
                    style={{
                      position: "absolute",
                      left: "0px",
                      top: "0px",
                      width: "600px",
                      height: "560px",
                      pointerEvents: "none",
                    }}
                  >
                    <rect
                      width="600"
                      height="560"
                      fill="#1F2A35"
                      fillOpacity="0.24"
                      mask="url(#m-knai)"
                    ></rect>
                  </svg>
                </>
              )}
              {view.hl.harness && (
                <>
                  <svg
                    aria-hidden="true"
                    className="hl"
                    width="600"
                    height="560"
                    viewBox="0 0 600 560"
                    style={{
                      position: "absolute",
                      left: "0px",
                      top: "0px",
                      width: "600px",
                      height: "560px",
                      pointerEvents: "none",
                    }}
                  >
                    <rect
                      width="600"
                      height="560"
                      fill="#1F2A35"
                      fillOpacity="0.24"
                      mask="url(#m-harness)"
                    ></rect>
                  </svg>
                </>
              )}
              <button
                type="button"
                className="pk"
                onClick={view.pickDs}
                style={{
                  position: "absolute",
                  left: "50px",
                  top: "96px",
                  width: "150px",
                  padding: "8px",
                  border: "none",
                  borderRadius: "12px",
                  background: "transparent",
                  textAlign: "center",
                  color: "#1F2A35",
                  outline: view.ring.ds,
                  outlineOffset: "2px",
                }}
              >
                <span className="na" style={{ display: "block", fontSize: "17px", fontWeight: "600" }}>
                  Design system
                </span>
                <span
                  className="nb"
                  style={{ display: "block", fontSize: "13px", color: "#3E5A50", marginTop: "2px" }}
                >
                  What to use
                </span>
              </button>
              <button
                type="button"
                className="pk"
                onClick={view.pickKn}
                style={{
                  position: "absolute",
                  left: "392px",
                  top: "96px",
                  width: "172px",
                  padding: "8px 4px",
                  border: "none",
                  borderRadius: "12px",
                  background: "transparent",
                  textAlign: "center",
                  color: "#1F2A35",
                  outline: view.ring.kn,
                  outlineOffset: "2px",
                }}
              >
                <span className="na" style={{ display: "block", fontSize: "17px", fontWeight: "600" }}>
                  Product knowledge
                </span>
                <span
                  className="nb"
                  style={{ display: "block", fontSize: "13px", color: "#8F3C1C", marginTop: "2px" }}
                >
                  How and why it works
                </span>
              </button>
              <button
                type="button"
                className="pk"
                onClick={view.pickAi}
                style={{
                  position: "absolute",
                  left: "205px",
                  top: "436px",
                  width: "190px",
                  padding: "8px",
                  border: "none",
                  borderRadius: "12px",
                  background: "transparent",
                  textAlign: "center",
                  color: "#1F2A35",
                  outline: view.ring.ai,
                  outlineOffset: "2px",
                }}
              >
                <span className="na" style={{ display: "block", fontSize: "17px", fontWeight: "600" }}>
                  AI model
                </span>
                <span
                  className="nb"
                  style={{ display: "block", fontSize: "13px", color: "#3C5260", marginTop: "2px" }}
                >
                  Generates and evaluates
                </span>
              </button>
              <button
                type="button"
                className="pk b1"
                onClick={view.pickDsk}
                style={{
                  position: "absolute",
                  left: "252px",
                  top: "92px",
                  width: "96px",
                  padding: "6px 4px",
                  border: "none",
                  borderRadius: "10px",
                  background: "transparent",
                  textAlign: "center",
                  fontSize: "13px",
                  lineHeight: "17px",
                  fontWeight: "500",
                  color: "#1F2A35",
                  outline: view.ring.dsk,
                  outlineOffset: "2px",
                }}
              >
                People-led design
              </button>
              <button
                type="button"
                className="pk b2"
                onClick={view.pickDsai}
                style={{
                  position: "absolute",
                  left: "140px",
                  top: "312px",
                  width: "114px",
                  textWrap: "balance",
                  padding: "6px 4px",
                  border: "none",
                  borderRadius: "10px",
                  background: "transparent",
                  textAlign: "center",
                  fontSize: "13px",
                  lineHeight: "17px",
                  fontWeight: "500",
                  color: "#1F2A35",
                  outline: view.ring.dsai,
                  outlineOffset: "2px",
                }}
              >
                Consistent, lacks context
              </button>
              <button
                type="button"
                className="pk b3"
                onClick={view.pickKnai}
                style={{
                  position: "absolute",
                  left: "346px",
                  top: "312px",
                  width: "114px",
                  textWrap: "balance",
                  padding: "6px 4px",
                  border: "none",
                  borderRadius: "10px",
                  background: "transparent",
                  textAlign: "center",
                  fontSize: "13px",
                  lineHeight: "17px",
                  fontWeight: "500",
                  color: "#1F2A35",
                  outline: view.ring.knai,
                  outlineOffset: "2px",
                }}
              >
                Product-aware, lacks system
              </button>
              <button
                type="button"
                onClick={view.pickHarness}
                style={{
                  position: "absolute",
                  left: "236px",
                  top: "180px",
                  width: "128px",
                  height: "128px",
                  borderRadius: "50%",
                  border: "none",
                  background: "#1F2A35",
                  color: "#FFFFFF",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "2px",
                  outline: view.ring.harness,
                  outlineOffset: "4px",
                }}
              >
                <span className="hn" style={{ fontSize: "16px", fontWeight: "600", lineHeight: "20px" }}>
                  Design
                  <br />
                  harness
                </span>
              </button>
            </div>
            <div
              className="dt"
              aria-live="polite"
              aria-atomic="true"
              style={{
                flex: "1",
                minWidth: "0",
                boxSizing: "border-box",
                background: "#FFFDFB",
                border: "1px solid #D5E0D8",
                borderRadius: "12px",
                padding: "26px 28px",
                display: "flex",
                flexDirection: "column",
                gap: "20px",
              }}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <span
                  style={{
                    alignSelf: "flex-start",
                    marginBottom: "4px",
                    fontSize: "13px",
                    fontWeight: "500",
                    padding: "4px 10px",
                    borderRadius: "999px",
                    background: view.d.tagBg,
                    color: view.d.tagFg,
                  }}
                >
                  {view.d.kicker}
                </span>
                <h4
                  style={{
                    margin: "0",
                    fontSize: "26px",
                    lineHeight: "32px",
                    fontWeight: "600",
                    letterSpacing: "-0.02em",
                    color: "#1F2A35",
                  }}
                >
                  {view.d.title}
                </h4>
                <p style={{ margin: "0", fontSize: "16px", lineHeight: "24px", color: "#5D5A58" }}>
                  {view.d.body}
                </p>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "12px" }}>
                <div style={{ background: "#EEF4EF", borderRadius: "12px", padding: "14px 16px" }}>
                  <p style={{ margin: "0 0 4px", fontSize: "12px", fontWeight: "600", color: "#3E5A50" }}>
                    What you get
                  </p>
                  <p style={{ margin: "0", fontSize: "15px", lineHeight: "22px", color: "#1F2A35" }}>
                    {view.d.get}
                  </p>
                </div>
                <div style={{ background: "#FBEDE4", borderRadius: "12px", padding: "14px 16px" }}>
                  <p style={{ margin: "0 0 4px", fontSize: "12px", fontWeight: "600", color: "#8F3C1C" }}>
                    What&apos;s missing
                  </p>
                  <p style={{ margin: "0", fontSize: "15px", lineHeight: "22px", color: "#1F2A35" }}>
                    {view.d.missing}
                  </p>
                </div>
              </div>
              {view.isHarness && (
                <>
                  <div style={{ display: "flex", flexDirection: "column", gap: "9px" }}>
                    <p style={{ margin: "0", fontSize: "12px", fontWeight: "600", color: "#5D5A58" }}>
                      Inside the harness
                    </p>
                    {view.parts.map((p, index) => (
                      <div
                        key={index}
                        style={{
                          display: "flex",
                          gap: "12px",
                          alignItems: "baseline",
                          borderTop: "1px solid #EADDD1",
                          paddingTop: "10px",
                        }}
                      >
                        <span
                          style={{
                            width: "84px",
                            flexShrink: "0",
                            fontSize: "14px",
                            lineHeight: "20px",
                            fontWeight: "600",
                            color: "#1F2A35",
                          }}
                        >
                          {p.name}
                        </span>
                        <span style={{ fontSize: "14px", lineHeight: "20px", color: "#5D5A58" }}>
                          {p.text}
                        </span>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </section>
      </div>
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          boxSizing: "border-box",
          padding: "40px var(--pad) 0",
        }}
      >
        <p
          className="ap"
          style={{
            margin: "0px 0 0",
            maxWidth: "680px",
            fontSize: "17px",
            lineHeight: "28px",
            color: "#1F2A35",
            textWrap: "pretty",
          }}
        >
          A component library tells AI what is available, but not necessarily when, where or why to use it.
          Established products also contain years of design decisions, user research, business requirements
          and intentional exceptions.
        </p>
        <p
          className="ap"
          style={{
            margin: "20px 0 0",
            maxWidth: "680px",
            fontSize: "17px",
            lineHeight: "28px",
            color: "#1F2A35",
            textWrap: "pretty",
          }}
        >
          A design harness helps AI access this collective knowledge, apply it to its work and evaluate the
          result.
        </p>
      </div>
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          boxSizing: "border-box",
          padding: "var(--g2) var(--pad) 64px",
        }}
      >
        <h2
          style={{
            margin: "0",
            fontSize: "30px",
            lineHeight: "38px",
            fontWeight: "600",
            letterSpacing: "-0.02em",
            color: "#1F2A35",
            textWrap: "balance",
          }}
        >
          What if AI helped build its own harness?
        </h2>
        <p
          className="ap"
          style={{
            margin: "20px 0 0",
            maxWidth: "680px",
            fontSize: "17px",
            lineHeight: "28px",
            color: "#1F2A35",
            textWrap: "pretty",
          }}
        >
          A harness can sound like an engineering project, but much of the infrastructure behind ds-fintech
          came out of conversations with Claude.
        </p>
        <p
          className="ap"
          style={{
            margin: "20px 0 0",
            maxWidth: "680px",
            fontSize: "17px",
            lineHeight: "28px",
            color: "#1F2A35",
            textWrap: "pretty",
          }}
        >
          An established team could take a similar approach, starting with its existing files and guidelines.
          AI could help organise the knowledge, create reusable skills and identify what still needs
          clarification.
        </p>
        <p
          className="ap"
          style={{
            margin: "20px 0 0",
            maxWidth: "680px",
            fontSize: "17px",
            lineHeight: "28px",
            color: "#1F2A35",
            textWrap: "pretty",
          }}
        >
          Rather than documenting everything upfront, the harness could grow through everyday design work.
        </p>
      </div>
      <section
        className="dk"
        style={{ position: "relative", width: "100%", background: "#1F2A35", height: view.pgH }}
      >
        <div
          className="s1"
          style={{ position: "relative", width: "100%", height: view.stH, overflow: "hidden" }}
        >
          <div
            className="s2"
            style={{
              position: "absolute",
              left: "50%",
              top: view.stT,
              width: "1280px",
              height: "800px",
              marginLeft: "-640px",
              color: "#1F2A35",
              transform: view.stK,
              transformOrigin: "top center",
            }}
          >
            <div
              className="s3"
              role="region"
              aria-label="How to build a design harness, in eight steps"
              style={{
                position: "absolute",
                left: "0px",
                top: "0px",
                width: "1280px",
                height: "800px",
                overflow: "hidden",
              }}
            >
              <div className="stg">
                <div
                  className="bg"
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    left: "464px",
                    top: "48px",
                    width: "752px",
                    height: "704px",
                    borderRadius: "14px",
                    background: "#FFFDFB",
                  }}
                ></div>
                <div
                  className="dg"
                  style={{
                    position: "absolute",
                    left: "490px",
                    top: "95px",
                    width: "760px",
                    height: "680px",
                    transform: "scale(0.92)",
                    transformOrigin: "top left",
                  }}
                >
                  <div
                    aria-hidden="true"
                    className="mv"
                    style={{
                      position: "absolute",
                      left: view.g.ds.l,
                      top: view.g.ds.t,
                      width: view.g.ds.w,
                      height: view.g.ds.w,
                      opacity: view.g.ds.o,
                      boxSizing: "border-box",
                      borderRadius: "50%",
                      background: "rgba(132, 178, 146, 0.30)",
                      border: "1.5px solid #84B292",
                      boxShadow: "0 0 0 3px #84B292, 0 0 0 10px rgba(132, 178, 146, 0.25)",
                    }}
                  ></div>
                  <div
                    aria-hidden="true"
                    className="mv"
                    style={{
                      position: "absolute",
                      left: view.g.kn.l,
                      top: view.g.kn.t,
                      width: view.g.kn.w,
                      height: view.g.kn.w,
                      opacity: view.g.kn.o,
                      boxSizing: "border-box",
                      borderRadius: "50%",
                      background: "rgba(232, 160, 122, 0.28)",
                      border: "1.5px solid #E0A07E",
                      boxShadow: "0 0 0 3px #E0A07E, 0 0 0 10px rgba(224, 160, 126, 0.25)",
                    }}
                  ></div>
                  <div
                    aria-hidden="true"
                    className="mv"
                    style={{
                      position: "absolute",
                      left: view.g.ai.l,
                      top: view.g.ai.t,
                      width: view.g.ai.w,
                      height: view.g.ai.w,
                      opacity: view.g.ai.o,
                      boxSizing: "border-box",
                      borderRadius: "50%",
                      background: "rgba(120, 150, 170, 0.24)",
                      border: "1.5px solid #8CA3B2",
                      boxShadow: "0 0 0 3px #8CA3B2, 0 0 0 10px rgba(140, 163, 178, 0.28)",
                    }}
                  ></div>
                  <div
                    className="mv"
                    style={{
                      position: "absolute",
                      left: view.lb.ds.l,
                      top: view.lb.ds.t,
                      width: "160px",
                      opacity: view.lb.ds.o,
                      textAlign: "center",
                    }}
                  >
                    <span
                      className="na"
                      style={{ display: "block", fontSize: "17px", lineHeight: "24px", fontWeight: "600" }}
                    >
                      Design system
                    </span>
                    <span
                      className="nb"
                      style={{ display: "block", fontSize: "13px", lineHeight: "20px", color: "#3E5A50" }}
                    >
                      What to use
                    </span>
                  </div>
                  <div
                    className="mv"
                    style={{
                      position: "absolute",
                      left: view.lb.kn.l,
                      top: view.lb.kn.t,
                      width: "160px",
                      opacity: view.lb.kn.o,
                      textAlign: "center",
                    }}
                  >
                    <span
                      className="na"
                      style={{ display: "block", fontSize: "17px", lineHeight: "24px", fontWeight: "600" }}
                    >
                      Product knowledge
                    </span>
                    <span
                      className="nb"
                      style={{ display: "block", fontSize: "13px", lineHeight: "20px", color: "#8F3C1C" }}
                    >
                      How and why it works
                    </span>
                  </div>
                  <div
                    className="mv"
                    style={{
                      position: "absolute",
                      left: view.lb.ai.l,
                      top: view.lb.ai.t,
                      width: "160px",
                      opacity: view.lb.ai.o,
                      textAlign: "center",
                    }}
                  >
                    <span
                      className="na"
                      style={{ display: "block", fontSize: "17px", lineHeight: "24px", fontWeight: "600" }}
                    >
                      AI model
                    </span>
                    <span
                      className="nb"
                      style={{ display: "block", fontSize: "13px", lineHeight: "20px", color: "#3C5260" }}
                    >
                      Generates and evaluates
                    </span>
                  </div>
                  <div
                    role="img"
                    aria-label={view.gridLabel}
                    aria-hidden={view.hideGrid}
                    style={{
                      position: "absolute",
                      left: "0px",
                      top: "0px",
                      width: "760px",
                      height: "680px",
                      pointerEvents: "none",
                    }}
                  >
                    {view.screens.map((s, index) => (
                      <div
                        key={index}
                        className="scr"
                        style={{
                          position: "absolute",
                          left: s.l,
                          top: s.t,
                          width: "100px",
                          height: "200px",
                          boxSizing: "border-box",
                          borderRadius: "14px",
                          background: "#FFFFFF",
                          border: `1px solid ${s.bd}`,
                          boxShadow: s.ring,
                          overflow: "hidden",
                          opacity: s.o,
                          transform: s.tf,
                          transitionDelay: s.dl,
                        }}
                      >
                        <div
                          className="dot"
                          style={{
                            position: "absolute",
                            left: "0px",
                            top: "0px",
                            width: "100px",
                            height: s.hh,
                            background: s.hc,
                            transitionDelay: s.fd,
                          }}
                        ></div>
                        <div
                          className="dot"
                          style={{
                            position: "absolute",
                            left: s.pl,
                            top: s.pt,
                            width: s.pw,
                            height: "18px",
                            borderRadius: s.pr,
                            background: s.pc,
                            transitionDelay: s.fd,
                          }}
                        ></div>
                        <div
                          style={{
                            position: "absolute",
                            left: "12px",
                            top: "92px",
                            width: "74px",
                            height: "6px",
                            borderRadius: "3px",
                            background: "#EADDD1",
                          }}
                        ></div>
                        <div
                          style={{
                            position: "absolute",
                            left: "12px",
                            top: "106px",
                            width: "56px",
                            height: "6px",
                            borderRadius: "3px",
                            background: "#EADDD1",
                          }}
                        ></div>
                        <div
                          style={{
                            position: "absolute",
                            left: "12px",
                            top: "120px",
                            width: "66px",
                            height: "6px",
                            borderRadius: "3px",
                            background: "#EADDD1",
                          }}
                        ></div>
                        <div
                          className="dot"
                          style={{
                            position: "absolute",
                            left: s.bl,
                            top: "164px",
                            width: s.bw,
                            height: "20px",
                            borderRadius: s.br,
                            background: s.bc,
                            transitionDelay: s.fd,
                          }}
                        ></div>
                        <span
                          className="dot xc"
                          style={{
                            position: "absolute",
                            left: "12px",
                            top: "6px",
                            width: "76px",
                            fontSize: "12px",
                            lineHeight: "16px",
                            fontWeight: "600",
                            textAlign: "center",
                            color: "#8F3C1C",
                            opacity: s.ex,
                          }}
                        >
                          Exception
                        </span>
                        <span
                          className="tag tg"
                          style={{
                            position: "absolute",
                            left: "10px",
                            top: "134px",
                            width: "78px",
                            height: "22px",
                            boxSizing: "border-box",
                            borderRadius: "11px",
                            border: `1px solid ${s.tc}`,
                            background: s.tb,
                            color: s.tf2,
                            fontSize: "12px",
                            lineHeight: "20px",
                            fontWeight: "600",
                            textAlign: "center",
                            opacity: s.to,
                          }}
                        >
                          {s.tt}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div
                    aria-hidden="true"
                    className={view.hzCls}
                    style={{
                      position: "absolute",
                      left: view.g.r3.l,
                      top: view.g.r3.t,
                      width: view.g.r3.w,
                      height: view.g.r3.w,
                      opacity: view.g.r3.o,
                      boxSizing: "border-box",
                      borderRadius: "50%",
                      background: "#F9E3D7",
                      border: "1.5px solid #E0A07E",
                    }}
                  ></div>
                  <div
                    aria-hidden="true"
                    className={view.hzCls}
                    style={{
                      position: "absolute",
                      left: view.g.r2.l,
                      top: view.g.r2.t,
                      width: view.g.r2.w,
                      height: view.g.r2.w,
                      opacity: view.g.r2.o,
                      boxSizing: "border-box",
                      borderRadius: "50%",
                      background: view.toolBg,
                      border: "1.5px solid #8CA3B2",
                    }}
                  ></div>
                  <div
                    className={view.hzCls}
                    style={{
                      position: "absolute",
                      left: view.g.hz.l,
                      top: view.g.hz.t,
                      width: view.g.hz.w,
                      height: view.g.hz.w,
                      boxSizing: "border-box",
                      borderRadius: "50%",
                      border: `2px ${view.hzLine} ${view.hzBd}`,
                      background: view.hzBg,
                    }}
                  ></div>
                  <div
                    className={`${view.hzCls} hl2`}
                    style={{
                      position: "absolute",
                      left: view.tl,
                      top: view.tt,
                      width: "160px",
                      opacity: view.ttO,
                      textAlign: "center",
                      fontSize: "17px",
                      lineHeight: "24px",
                      fontWeight: "600",
                    }}
                  >
                    Design harness
                  </div>
                  <div
                    className="fade cw"
                    style={{
                      position: "absolute",
                      left: "320px",
                      top: "305px",
                      width: "120px",
                      opacity: view.venn,
                      textAlign: "center",
                      fontSize: "14px",
                      lineHeight: "20px",
                      fontWeight: "600",
                      color: view.hzFg,
                    }}
                  >
                    {view.coreWord}
                  </div>
                  <div
                    className={`${view.rlCls} rl`}
                    style={{
                      position: "absolute",
                      left: "320px",
                      top: view.t2,
                      width: "120px",
                      opacity: view.toolO,
                      textAlign: "center",
                      fontSize: "13px",
                      lineHeight: "20px",
                      fontWeight: "600",
                      color: "#1F2A35",
                    }}
                  >
                    + Tools &amp; skills
                  </div>
                  <div
                    className={`${view.rlCls} rl`}
                    style={{
                      position: "absolute",
                      left: "320px",
                      top: view.t3,
                      width: "120px",
                      opacity: view.checkO,
                      textAlign: "center",
                      fontSize: "13px",
                      lineHeight: "20px",
                      fontWeight: "600",
                      color: "#8F3C1C",
                    }}
                  >
                    + Checks
                  </div>
                  {view.dots.map((d, index) => (
                    <div
                      key={index}
                      aria-hidden="true"
                      className="fly"
                      style={{
                        position: "absolute",
                        left: d.l,
                        top: d.t,
                        width: d.w,
                        height: d.w,
                        borderRadius: "50%",
                        background: d.c,
                        opacity: d.o,
                        transitionDelay: d.dl,
                      }}
                    ></div>
                  ))}
                  <div
                    className="fade"
                    aria-hidden={view.hideFeat}
                    style={{
                      position: "absolute",
                      left: "0px",
                      top: "0px",
                      width: "760px",
                      height: "680px",
                      pointerEvents: "none",
                      opacity: view.featO,
                    }}
                  >
                    <span
                      className="na"
                      style={{
                        position: "absolute",
                        left: "10px",
                        top: "124px",
                        width: "170px",
                        textAlign: "center",
                        fontSize: "17px",
                        lineHeight: "24px",
                        fontWeight: "600",
                      }}
                    >
                      New feature
                    </span>
                    <div
                      style={{
                        position: "absolute",
                        left: "10px",
                        top: "160px",
                        width: "170px",
                        height: "320px",
                        boxSizing: "border-box",
                        border: "1px solid #DFCFC1",
                        borderRadius: "24px",
                        background: "#FFFFFF",
                      }}
                    ></div>
                    <div
                      className="fb"
                      style={{
                        position: "absolute",
                        left: "24px",
                        top: "170px",
                        width: "142px",
                        height: "52px",
                        boxSizing: "border-box",
                        paddingLeft: "14px",
                        borderRadius: "14px",
                        background: "#EEF1F0",
                        display: "flex",
                        alignItems: "center",
                        fontSize: "13px",
                        lineHeight: "18px",
                        fontWeight: "500",
                      }}
                    >
                      Account header
                    </div>
                    <div
                      aria-hidden="true"
                      className="fade"
                      style={{
                        position: "absolute",
                        left: "478px",
                        top: "170px",
                        width: "64px",
                        height: "52px",
                        boxSizing: "border-box",
                        border: "1.5px solid #4F8A66",
                        borderRadius: "12px",
                        background: "#FFFFFF",
                        overflow: "hidden",
                        opacity: view.ft.r0,
                      }}
                    >
                      <span
                        style={{
                          position: "absolute",
                          left: "0px",
                          top: "0px",
                          width: "66px",
                          height: "16px",
                          borderRadius: "0px",
                          background: "#1F2A35",
                        }}
                      ></span>
                      <span
                        style={{
                          position: "absolute",
                          left: "9px",
                          top: "25px",
                          width: "46px",
                          height: "5px",
                          borderRadius: "3px",
                          background: "#D5E0E5",
                        }}
                      ></span>
                      <span
                        style={{
                          position: "absolute",
                          left: "9px",
                          top: "36px",
                          width: "32px",
                          height: "5px",
                          borderRadius: "3px",
                          background: "#D5E0E5",
                        }}
                      ></span>
                    </div>
                    <div
                      className="fade"
                      style={{
                        position: "absolute",
                        left: "560px",
                        top: "172px",
                        width: "212px",
                        textWrap: "pretty",
                        opacity: view.ft.r0,
                      }}
                    >
                      <span
                        className="rt"
                        style={{
                          display: "block",
                          fontSize: "17px",
                          lineHeight: "24px",
                          fontWeight: "600",
                          color: "#3E6B50",
                        }}
                      >
                        Approved
                      </span>
                      <span
                        className="rs"
                        style={{ display: "block", fontSize: "13px", lineHeight: "18px", color: "#5D5A58" }}
                      >
                        Account header: ready to reuse
                      </span>
                    </div>
                    <div
                      className="fb"
                      style={{
                        position: "absolute",
                        left: "24px",
                        top: "250px",
                        width: "142px",
                        height: "52px",
                        boxSizing: "border-box",
                        paddingLeft: "14px",
                        borderRadius: "14px",
                        background: "#EEF1F0",
                        display: "flex",
                        alignItems: "center",
                        fontSize: "13px",
                        lineHeight: "18px",
                        fontWeight: "500",
                      }}
                    >
                      Amount picker
                    </div>
                    <div
                      aria-hidden="true"
                      className="fade"
                      style={{
                        position: "absolute",
                        left: "478px",
                        top: "250px",
                        width: "64px",
                        height: "52px",
                        boxSizing: "border-box",
                        border: "1.5px solid #C94A1D",
                        borderRadius: "12px",
                        background: "#FFFFFF",
                        overflow: "hidden",
                        opacity: view.ft.r1,
                      }}
                    >
                      <span
                        style={{
                          position: "absolute",
                          left: "9px",
                          top: "9px",
                          width: "46px",
                          height: "13px",
                          borderRadius: "7px",
                          background: "#C94A1D",
                        }}
                      ></span>
                      <span
                        style={{
                          position: "absolute",
                          left: "9px",
                          top: "29px",
                          width: "46px",
                          height: "13px",
                          borderRadius: "2px",
                          background: "#8CA3B2",
                        }}
                      ></span>
                    </div>
                    <div
                      className="fade"
                      style={{
                        position: "absolute",
                        left: "560px",
                        top: "252px",
                        width: "212px",
                        textWrap: "pretty",
                        opacity: view.ft.r1,
                      }}
                    >
                      <span
                        className="rt"
                        style={{
                          display: "block",
                          fontSize: "17px",
                          lineHeight: "24px",
                          fontWeight: "600",
                          color: "#8F3C1C",
                        }}
                      >
                        Conflicting
                      </span>
                      <span
                        className="rs"
                        style={{ display: "block", fontSize: "13px", lineHeight: "18px", color: "#5D5A58" }}
                      >
                        Amount picker: two competing patterns
                      </span>
                    </div>
                    <div
                      className="fb"
                      style={{
                        position: "absolute",
                        left: "24px",
                        top: "330px",
                        width: "142px",
                        height: "52px",
                        boxSizing: "border-box",
                        paddingLeft: "14px",
                        borderRadius: "14px",
                        background: "#EEF1F0",
                        display: "flex",
                        alignItems: "center",
                        fontSize: "13px",
                        lineHeight: "18px",
                        fontWeight: "500",
                      }}
                    >
                      Split by item
                    </div>
                    <div
                      aria-hidden="true"
                      className="fade"
                      style={{
                        position: "absolute",
                        left: "478px",
                        top: "330px",
                        width: "64px",
                        height: "52px",
                        boxSizing: "border-box",
                        border: "2px dashed #C94A1D",
                        borderRadius: "12px",
                        background: "#FFFFFF",
                        overflow: "hidden",
                        opacity: view.ft.r2,
                      }}
                    >
                      <span
                        style={{
                          position: "absolute",
                          left: "0px",
                          top: "0px",
                          width: "60px",
                          height: "48px",
                          fontSize: "26px",
                          lineHeight: "46px",
                          fontWeight: "500",
                          textAlign: "center",
                          color: "#C94A1D",
                        }}
                      >
                        +
                      </span>
                    </div>
                    <div
                      className="fade"
                      style={{
                        position: "absolute",
                        left: "560px",
                        top: "332px",
                        width: "212px",
                        textWrap: "pretty",
                        opacity: view.ft.r2,
                      }}
                    >
                      <span
                        className="rt"
                        style={{
                          display: "block",
                          fontSize: "17px",
                          lineHeight: "24px",
                          fontWeight: "600",
                          color: "#8F3C1C",
                        }}
                      >
                        Missing
                      </span>
                      <span
                        className="rs"
                        style={{ display: "block", fontSize: "13px", lineHeight: "18px", color: "#5D5A58" }}
                      >
                        Split by item: propose a new pattern
                      </span>
                    </div>
                    <div
                      className="fb"
                      style={{
                        position: "absolute",
                        left: "24px",
                        top: "410px",
                        width: "142px",
                        height: "52px",
                        boxSizing: "border-box",
                        paddingLeft: "14px",
                        borderRadius: "14px",
                        background: "#EEF1F0",
                        display: "flex",
                        alignItems: "center",
                        fontSize: "13px",
                        lineHeight: "18px",
                        fontWeight: "500",
                      }}
                    >
                      Refund limit
                    </div>
                    <div
                      aria-hidden="true"
                      className="fade"
                      style={{
                        position: "absolute",
                        left: "478px",
                        top: "410px",
                        width: "64px",
                        height: "52px",
                        boxSizing: "border-box",
                        border: "1.5px solid #C94A1D",
                        borderRadius: "12px",
                        background: "#FFFFFF",
                        overflow: "hidden",
                        opacity: view.ft.r3,
                      }}
                    >
                      <span
                        style={{
                          position: "absolute",
                          left: "9px",
                          top: "9px",
                          width: "46px",
                          height: "5px",
                          borderRadius: "3px",
                          background: "#EEDDD3",
                        }}
                      ></span>
                      <span
                        style={{
                          position: "absolute",
                          left: "9px",
                          top: "38px",
                          width: "28px",
                          height: "5px",
                          borderRadius: "3px",
                          background: "#EEDDD3",
                        }}
                      ></span>
                      <span
                        style={{
                          position: "absolute",
                          left: "0px",
                          top: "0px",
                          width: "61px",
                          height: "49px",
                          fontSize: "26px",
                          lineHeight: "48px",
                          fontWeight: "600",
                          textAlign: "center",
                          color: "#8F3C1C",
                        }}
                      >
                        ?
                      </span>
                    </div>
                    <div
                      className="fade"
                      style={{
                        position: "absolute",
                        left: "560px",
                        top: "412px",
                        width: "212px",
                        textWrap: "pretty",
                        opacity: view.ft.r3,
                      }}
                    >
                      <span
                        className="rt"
                        style={{
                          display: "block",
                          fontSize: "17px",
                          lineHeight: "24px",
                          fontWeight: "600",
                          color: "#8F3C1C",
                        }}
                      >
                        Unclear
                      </span>
                      <span
                        className="rs"
                        style={{ display: "block", fontSize: "13px", lineHeight: "18px", color: "#5D5A58" }}
                      >
                        Refund limit: needs clarification
                      </span>
                    </div>
                    <div
                      className="fade"
                      aria-live="polite"
                      style={{
                        position: "absolute",
                        left: "478px",
                        top: "500px",
                        width: "276px",
                        opacity: view.ft.done,
                      }}
                    >
                      <span
                        className="s12"
                        style={{ display: "block", fontSize: "13px", lineHeight: "18px", fontWeight: "600" }}
                      >
                        Summary
                      </span>
                      <span
                        style={{
                          display: "grid",
                          gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
                          columnGap: "6px",
                          marginTop: "10px",
                        }}
                      >
                        <span
                          className="seg"
                          style={{
                            display: "block",
                            height: "12px",
                            borderRadius: "6px",
                            boxSizing: "border-box",
                            background: "#4F8A66",
                            transform: `scaleX(${view.ft.sx})`,
                            transformOrigin: "left",
                            transitionDelay: "0.00s",
                          }}
                        ></span>
                        <span
                          className="seg"
                          style={{
                            display: "block",
                            height: "12px",
                            borderRadius: "6px",
                            boxSizing: "border-box",
                            background: "#FFFDFB",
                            border: "2px solid #C94A1D",
                            transform: `scaleX(${view.ft.sx})`,
                            transformOrigin: "left",
                            transitionDelay: "0.14s",
                          }}
                        ></span>
                        <span
                          className="seg"
                          style={{
                            display: "block",
                            height: "12px",
                            borderRadius: "6px",
                            boxSizing: "border-box",
                            background: "#FFFDFB",
                            border: "2px solid #C94A1D",
                            transform: `scaleX(${view.ft.sx})`,
                            transformOrigin: "left",
                            transitionDelay: "0.28s",
                          }}
                        ></span>
                        <span
                          className="seg"
                          style={{
                            display: "block",
                            height: "12px",
                            borderRadius: "6px",
                            boxSizing: "border-box",
                            background: "#FFFDFB",
                            border: "2px solid #C94A1D",
                            transform: `scaleX(${view.ft.sx})`,
                            transformOrigin: "left",
                            transitionDelay: "0.42s",
                          }}
                        ></span>
                        <span
                          className="sl"
                          style={{ gridColumn: "span 1", display: "block", marginTop: "6px" }}
                        >
                          <span
                            className="s28"
                            style={{
                              display: "block",
                              fontSize: "28px",
                              lineHeight: "34px",
                              fontWeight: "600",
                              color: "#3E6B50",
                            }}
                          >
                            1
                          </span>
                          <span
                            className="s12"
                            style={{
                              display: "block",
                              fontSize: "13px",
                              lineHeight: "18px",
                              fontWeight: "500",
                              color: "#5D5A58",
                            }}
                          >
                            ready to reuse
                          </span>
                        </span>
                        <span
                          className="sl"
                          style={{ gridColumn: "span 3", display: "block", marginTop: "6px" }}
                        >
                          <span
                            className="s28"
                            style={{
                              display: "block",
                              fontSize: "28px",
                              lineHeight: "34px",
                              fontWeight: "600",
                              color: "#8F3C1C",
                            }}
                          >
                            3
                          </span>
                          <span
                            className="s12"
                            style={{
                              display: "block",
                              fontSize: "13px",
                              lineHeight: "18px",
                              fontWeight: "500",
                              color: "#5D5A58",
                            }}
                          >
                            need review
                          </span>
                        </span>
                      </span>
                    </div>
                  </div>
                  {view.toks.map((d, index) => (
                    <div
                      key={index}
                      aria-hidden="true"
                      className="fly"
                      style={{
                        position: "absolute",
                        left: d.l,
                        top: d.t,
                        width: d.w,
                        height: d.w,
                        boxSizing: "border-box",
                        borderRadius: "50%",
                        border: `3px solid ${d.b}`,
                        background: d.c,
                        opacity: d.o,
                        transitionDelay: d.dl,
                      }}
                    ></div>
                  ))}
                  <span
                    className="fade"
                    style={{
                      position: "absolute",
                      left: "109px",
                      top: "120px",
                      whiteSpace: "nowrap",
                      fontSize: "14px",
                      lineHeight: "20px",
                      fontWeight: "500",
                      opacity: view.decO,
                    }}
                  >
                    One picker
                  </span>
                  <span
                    className="fade"
                    style={{
                      position: "absolute",
                      left: "94px",
                      top: "310px",
                      whiteSpace: "nowrap",
                      fontSize: "14px",
                      lineHeight: "20px",
                      fontWeight: "500",
                      opacity: view.decO,
                    }}
                  >
                    Split pattern
                  </span>
                  <span
                    className="fade"
                    style={{
                      position: "absolute",
                      left: "599px",
                      top: "310px",
                      whiteSpace: "nowrap",
                      fontSize: "14px",
                      lineHeight: "20px",
                      fontWeight: "500",
                      opacity: view.decO,
                    }}
                  >
                    Refund rule
                  </span>
                  <span
                    className="fade"
                    style={{
                      position: "absolute",
                      left: "133px",
                      top: "100px",
                      whiteSpace: "nowrap",
                      fontSize: "14px",
                      lineHeight: "20px",
                      fontWeight: "500",
                      opacity: view.nm.g1,
                    }}
                  >
                    Components
                  </span>
                  <span
                    className="fade"
                    style={{
                      position: "absolute",
                      left: "88px",
                      top: "155px",
                      whiteSpace: "nowrap",
                      fontSize: "14px",
                      lineHeight: "20px",
                      fontWeight: "500",
                      opacity: view.nm.g1,
                    }}
                  >
                    Usage guide
                  </span>
                  <span
                    className="fade"
                    style={{
                      position: "absolute",
                      left: "93px",
                      top: "310px",
                      whiteSpace: "nowrap",
                      fontSize: "14px",
                      lineHeight: "20px",
                      fontWeight: "500",
                      opacity: view.nm.g4,
                    }}
                  >
                    Contrast rule
                  </span>
                  <span
                    className="fade"
                    style={{
                      position: "absolute",
                      left: "573px",
                      top: "100px",
                      whiteSpace: "nowrap",
                      fontSize: "14px",
                      lineHeight: "20px",
                      fontWeight: "500",
                      opacity: view.nm.g2,
                    }}
                  >
                    Research
                  </span>
                  <span
                    className="fade"
                    style={{
                      position: "absolute",
                      left: "573px",
                      top: "155px",
                      whiteSpace: "nowrap",
                      fontSize: "14px",
                      lineHeight: "20px",
                      fontWeight: "500",
                      opacity: view.nm.g2,
                    }}
                  >
                    Past decisions
                  </span>
                  <span
                    className="fade"
                    style={{
                      position: "absolute",
                      left: "603px",
                      top: "310px",
                      whiteSpace: "nowrap",
                      fontSize: "14px",
                      lineHeight: "20px",
                      fontWeight: "500",
                      opacity: view.nm.g4,
                    }}
                  >
                    Exceptions
                  </span>
                  <span
                    className="fade"
                    style={{
                      position: "absolute",
                      left: "303px",
                      top: "490px",
                      whiteSpace: "nowrap",
                      fontSize: "14px",
                      lineHeight: "20px",
                      fontWeight: "500",
                      opacity: view.nm.g3,
                    }}
                  >
                    Figma
                  </span>
                  <span
                    className="fade"
                    style={{
                      position: "absolute",
                      left: "433px",
                      top: "490px",
                      whiteSpace: "nowrap",
                      fontSize: "14px",
                      lineHeight: "20px",
                      fontWeight: "500",
                      opacity: view.nm.g3,
                    }}
                  >
                    Storybook
                  </span>
                  <span
                    className="fade"
                    style={{
                      position: "absolute",
                      left: "353px",
                      top: "587px",
                      whiteSpace: "nowrap",
                      fontSize: "14px",
                      lineHeight: "20px",
                      fontWeight: "500",
                      opacity: view.nm.g3,
                    }}
                  >
                    Audit skill
                  </span>
                  <div
                    className="fade st0"
                    aria-live="polite"
                    style={{
                      position: "absolute",
                      left: "470px",
                      top: "48px",
                      width: "280px",
                      textWrap: "balance",
                      opacity: view.gridOn,
                      fontSize: "14px",
                      lineHeight: "20px",
                      color: "#5D5A58",
                    }}
                  >
                    <span
                      className="na"
                      style={{
                        display: "block",
                        fontSize: "17px",
                        lineHeight: "24px",
                        fontWeight: "600",
                        color: "#1F2A35",
                      }}
                    >
                      Design harness
                    </span>
                    {view.status}
                  </div>
                  <div
                    className="fade pl"
                    aria-live="polite"
                    style={{
                      position: "absolute",
                      left: "470px",
                      top: "118px",
                      height: "32px",
                      boxSizing: "border-box",
                      padding: "0 16px",
                      borderRadius: "16px",
                      border: `1.5px solid ${view.apC}`,
                      background: view.apB,
                      color: view.apF,
                      opacity: view.apO,
                      fontSize: "14px",
                      lineHeight: "29px",
                      fontWeight: "600",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {view.apT}
                  </div>
                </div>
                <div className="lg" aria-hidden="true">
                  <span>
                    <i style={{ background: view.hzBg }}></i>Knowledge
                  </span>
                  <span style={{ opacity: view.lg.t }}>
                    <i style={{ background: "#A9C4D4" }}></i>+ Tools &amp; skills
                  </span>
                  <span style={{ opacity: view.lg.c }}>
                    <i style={{ background: "#F2B08E" }}></i>+ Checks
                  </span>
                </div>
              </div>
              <p
                className="eb hd"
                style={{
                  position: "absolute",
                  left: "64px",
                  top: "48px",
                  margin: "0",
                  display: "flex",
                  gap: "8px",
                  alignItems: "center",
                  color: "#F0B795",
                }}
              >
                <svg
                  aria-hidden="true"
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  style={{ flexShrink: "0" }}
                >
                  <circle cx="8" cy="8" r="7" fill="#F0B795"></circle>
                  <path d="M6.5 5v6l4.6-3z" fill="#1F2A35"></path>
                </svg>
                8-step story
              </p>
              <h3
                className="hd"
                style={{
                  position: "absolute",
                  left: "64px",
                  top: "78px",
                  width: "368px",
                  margin: "0",
                  fontSize: "28px",
                  lineHeight: "36px",
                  fontWeight: "600",
                  letterSpacing: "-0.02em",
                  color: "#FFFFFF",
                  textWrap: "balance",
                }}
              >
                How to build a design harness
              </h3>
              <p
                className="hd it"
                style={{
                  position: "absolute",
                  left: "64px",
                  top: "124px",
                  width: "360px",
                  margin: "0",
                  fontSize: "14px",
                  lineHeight: "21px",
                  textWrap: "balance",
                  fontStyle: "italic",
                  color: "#C9D0D7",
                }}
              >
                An illustrative approach to building a design harness gradually through conversation and
                everyday design work.
              </p>
              <div
                className="stp"
                aria-live={view.live}
                style={{ position: "absolute", left: "64px", top: "236px", width: "360px" }}
              >
                {view.at.s0 && (
                  <>
                    <div className={view.cp.s0}>
                      <h4
                        style={{
                          margin: "0",
                          fontSize: "24px",
                          lineHeight: "32px",
                          color: "#FFFFFF",
                          fontWeight: "600",
                          letterSpacing: "-0.02em",
                        }}
                      >
                        <span style={{ color: "#F0B795", fontWeight: "500" }}>01 /</span> Start with what you
                        have
                      </h4>
                      <p
                        style={{ margin: "12px 0 0", fontSize: "17px", lineHeight: "26px", color: "#E4E8EC" }}
                      >
                        Your components, guidelines and years of product knowledge are the starting point.
                        There&apos;s no need to rebuild or document everything first.
                      </p>
                    </div>
                  </>
                )}
                {view.at.s1 && (
                  <>
                    <div className={view.cp.s1}>
                      <h4
                        style={{
                          margin: "0",
                          fontSize: "24px",
                          lineHeight: "32px",
                          color: "#FFFFFF",
                          fontWeight: "600",
                          letterSpacing: "-0.02em",
                        }}
                      >
                        <span style={{ color: "#F0B795", fontWeight: "500" }}>02 /</span> Recover existing
                        knowledge
                      </h4>
                      <div
                        style={{
                          margin: "16px 0 0",
                          padding: "16px 20px",
                          borderRadius: "12px 12px 12px 3px",
                          background: "#FFFDFB",
                          color: "#1F2A35",
                        }}
                      >
                        <span
                          style={{
                            display: "block",
                            fontSize: "13px",
                            lineHeight: "18px",
                            fontWeight: "600",
                            color: "#5D5A58",
                          }}
                        >
                          Your prompt
                        </span>
                        <span
                          style={{ display: "block", marginTop: "4px", fontSize: "16px", lineHeight: "24px" }}
                        >
                          “Here are our design files and guidelines. Help me understand what we have and how
                          it&apos;s used.&quot;
                        </span>
                      </div>
                      <p
                        style={{ margin: "16px 0 0", fontSize: "17px", lineHeight: "26px", color: "#E4E8EC" }}
                      >
                        AI organises your existing design knowledge into reusable guidance.
                      </p>
                    </div>
                  </>
                )}
                {view.at.s2 && (
                  <>
                    <div className={view.cp.s2}>
                      <h4
                        style={{
                          margin: "0",
                          fontSize: "24px",
                          lineHeight: "32px",
                          color: "#FFFFFF",
                          fontWeight: "600",
                          letterSpacing: "-0.02em",
                        }}
                      >
                        <span style={{ color: "#F0B795", fontWeight: "500" }}>03 /</span> Add context
                      </h4>
                      <p
                        style={{ margin: "12px 0 0", fontSize: "17px", lineHeight: "26px", color: "#E4E8EC" }}
                      >
                        AI identifies existing patterns, conflicting guidance and gaps in its understanding.
                        Your team clarifies decisions as they become relevant.
                      </p>
                    </div>
                  </>
                )}
                {view.at.s3 && (
                  <>
                    <div className={view.cp.s3}>
                      <h4
                        style={{
                          margin: "0",
                          fontSize: "24px",
                          lineHeight: "32px",
                          color: "#FFFFFF",
                          fontWeight: "600",
                          letterSpacing: "-0.02em",
                        }}
                      >
                        <span style={{ color: "#F0B795", fontWeight: "500" }}>04 /</span> Introduce
                        capabilities
                      </h4>
                      <p
                        style={{ margin: "12px 0 0", fontSize: "17px", lineHeight: "26px", color: "#E4E8EC" }}
                      >
                        AI can work with your existing design files, code and documentation, and create
                        reusable skills tailored to your product.
                      </p>
                    </div>
                  </>
                )}
                {view.at.s4 && (
                  <>
                    <div className={view.cp.s4}>
                      <h4
                        style={{
                          margin: "0",
                          fontSize: "24px",
                          lineHeight: "32px",
                          color: "#FFFFFF",
                          fontWeight: "600",
                          letterSpacing: "-0.02em",
                        }}
                      >
                        <span style={{ color: "#F0B795", fontWeight: "500" }}>05 /</span> Establish evaluation
                      </h4>
                      <p
                        style={{ margin: "12px 0 0", fontSize: "17px", lineHeight: "26px", color: "#E4E8EC" }}
                      >
                        Ask AI to create repeatable checks based on your confirmed guidelines, helping it
                        evaluate future work consistently.
                      </p>
                    </div>
                  </>
                )}
                {view.at.s5 && (
                  <>
                    <div className={view.cp.s5}>
                      <h4
                        style={{
                          margin: "0",
                          fontSize: "24px",
                          lineHeight: "32px",
                          color: "#FFFFFF",
                          fontWeight: "600",
                          letterSpacing: "-0.02em",
                        }}
                      >
                        <span style={{ color: "#F0B795", fontWeight: "500" }}>06 /</span> Put it to work
                      </h4>
                      <p
                        style={{ margin: "12px 0 0", fontSize: "17px", lineHeight: "26px", color: "#E4E8EC" }}
                      >
                        AI identifies inconsistencies and proposes corrections. Your team decides what to
                        update and which exceptions should remain.
                      </p>
                    </div>
                  </>
                )}
                {view.at.s6 && (
                  <>
                    <div className={view.cp.s6}>
                      <h4
                        style={{
                          margin: "0",
                          fontSize: "24px",
                          lineHeight: "32px",
                          color: "#FFFFFF",
                          fontWeight: "600",
                          letterSpacing: "-0.02em",
                        }}
                      >
                        <span style={{ color: "#F0B795", fontWeight: "500" }}>07 /</span> Apply it to everyday
                        work
                      </h4>
                      <div
                        style={{
                          margin: "16px 0 0",
                          padding: "16px 20px",
                          borderRadius: "12px 12px 12px 3px",
                          background: "#FFFDFB",
                          color: "#1F2A35",
                        }}
                      >
                        <span
                          style={{
                            display: "block",
                            fontSize: "13px",
                            lineHeight: "18px",
                            fontWeight: "600",
                            color: "#5D5A58",
                          }}
                        >
                          Your prompt
                        </span>
                        <span
                          style={{ display: "block", marginTop: "4px", fontSize: "16px", lineHeight: "24px" }}
                        >
                          “Help me design this feature using our existing system. Show me what we can reuse,
                          what&apos;s missing and what we need to decide.”
                        </span>
                      </div>
                      <p
                        style={{ margin: "16px 0 0", fontSize: "17px", lineHeight: "26px", color: "#E4E8EC" }}
                      >
                        AI uses established patterns, proposes new solutions and flags decisions that need
                        further input.
                      </p>
                    </div>
                  </>
                )}
                {view.at.s7 && (
                  <>
                    <div className={view.cp.s7}>
                      <h4
                        style={{
                          margin: "0",
                          fontSize: "24px",
                          lineHeight: "32px",
                          color: "#FFFFFF",
                          fontWeight: "600",
                          letterSpacing: "-0.02em",
                        }}
                      >
                        <span style={{ color: "#F0B795", fontWeight: "500" }}>08 /</span> Continuous
                        improvement
                      </h4>
                      <p
                        style={{ margin: "12px 0 0", fontSize: "17px", lineHeight: "26px", color: "#E4E8EC" }}
                      >
                        New components, approved decisions and evaluation findings become part of the shared
                        knowledge available to AI.
                      </p>
                      <p
                        style={{
                          margin: "16px 0 0",
                          fontSize: "17px",
                          lineHeight: "26px",
                          fontWeight: "600",
                          color: "#FFFFFF",
                        }}
                      >
                        Every approved design decision helps inform the next one.
                      </p>
                    </div>
                  </>
                )}
              </div>
              <div
                className="ctl"
                style={{
                  position: "absolute",
                  left: "64px",
                  top: "652px",
                  width: "380px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                <div style={{ display: "flex", marginLeft: "-6px" }}>
                  <button
                    type="button"
                    className="st"
                    onClick={view.p0}
                    aria-current={view.cur.s0}
                    aria-label="Step 1: Start with what you have"
                    style={{
                      width: "44px",
                      height: "44px",
                      padding: "0",
                      border: "none",
                      background: "transparent",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <span
                      style={{ width: "32px", height: "6px", borderRadius: "3px", background: view.nav.s0 }}
                    ></span>
                  </button>
                  <button
                    type="button"
                    className="st"
                    onClick={view.p1}
                    aria-current={view.cur.s1}
                    aria-label="Step 2: Recover existing knowledge"
                    style={{
                      width: "44px",
                      height: "44px",
                      padding: "0",
                      border: "none",
                      background: "transparent",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <span
                      style={{ width: "32px", height: "6px", borderRadius: "3px", background: view.nav.s1 }}
                    ></span>
                  </button>
                  <button
                    type="button"
                    className="st"
                    onClick={view.p2}
                    aria-current={view.cur.s2}
                    aria-label="Step 3: Add context"
                    style={{
                      width: "44px",
                      height: "44px",
                      padding: "0",
                      border: "none",
                      background: "transparent",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <span
                      style={{ width: "32px", height: "6px", borderRadius: "3px", background: view.nav.s2 }}
                    ></span>
                  </button>
                  <button
                    type="button"
                    className="st"
                    onClick={view.p3}
                    aria-current={view.cur.s3}
                    aria-label="Step 4: Introduce capabilities"
                    style={{
                      width: "44px",
                      height: "44px",
                      padding: "0",
                      border: "none",
                      background: "transparent",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <span
                      style={{ width: "32px", height: "6px", borderRadius: "3px", background: view.nav.s3 }}
                    ></span>
                  </button>
                  <button
                    type="button"
                    className="st"
                    onClick={view.p4}
                    aria-current={view.cur.s4}
                    aria-label="Step 5: Establish evaluation"
                    style={{
                      width: "44px",
                      height: "44px",
                      padding: "0",
                      border: "none",
                      background: "transparent",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <span
                      style={{ width: "32px", height: "6px", borderRadius: "3px", background: view.nav.s4 }}
                    ></span>
                  </button>
                  <button
                    type="button"
                    className="st"
                    onClick={view.p5}
                    aria-current={view.cur.s5}
                    aria-label="Step 6: Put it to work"
                    style={{
                      width: "44px",
                      height: "44px",
                      padding: "0",
                      border: "none",
                      background: "transparent",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <span
                      style={{ width: "32px", height: "6px", borderRadius: "3px", background: view.nav.s5 }}
                    ></span>
                  </button>
                  <button
                    type="button"
                    className="st"
                    onClick={view.p6}
                    aria-current={view.cur.s6}
                    aria-label="Step 7: Apply it to everyday work"
                    style={{
                      width: "44px",
                      height: "44px",
                      padding: "0",
                      border: "none",
                      background: "transparent",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <span
                      style={{ width: "32px", height: "6px", borderRadius: "3px", background: view.nav.s6 }}
                    ></span>
                  </button>
                  <button
                    type="button"
                    className="st"
                    onClick={view.p7}
                    aria-current={view.cur.s7}
                    aria-label="Step 8: Continuous improvement"
                    style={{
                      width: "44px",
                      height: "44px",
                      padding: "0",
                      border: "none",
                      background: "transparent",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <span
                      style={{ width: "32px", height: "6px", borderRadius: "3px", background: view.nav.s7 }}
                    ></span>
                  </button>
                </div>
                <div style={{ display: "flex", gap: "12px" }}>
                  <button
                    type="button"
                    onClick={view.next}
                    style={{
                      minWidth: "96px",
                      height: "44px",
                      padding: "0 20px",
                      border: "none",
                      borderRadius: "7px",
                      background: "#FFFDFB",
                      color: "#1F2A35",
                      fontSize: "15px",
                      fontWeight: "600",
                    }}
                  >
                    {view.nextText}
                  </button>
                  <button
                    type="button"
                    onClick={view.back}
                    disabled={view.noBack}
                    style={{
                      height: "44px",
                      padding: "0 16px",
                      border: "none",
                      borderRadius: "7px",
                      background: "transparent",
                      color: "#FFFFFF",
                      fontSize: "15px",
                      fontWeight: "600",
                      opacity: view.backO,
                    }}
                  >
                    Back
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          boxSizing: "border-box",
          padding: "var(--g2) var(--pad) 48px",
        }}
      >
        <h2
          style={{
            margin: "0",
            fontSize: "30px",
            lineHeight: "38px",
            fontWeight: "600",
            letterSpacing: "-0.02em",
            color: "#1F2A35",
            textWrap: "balance",
          }}
        >
          How designers can shape the harness
        </h2>
        <p
          className="ap"
          style={{
            margin: "20px 0 0",
            maxWidth: "680px",
            fontSize: "17px",
            lineHeight: "28px",
            color: "#1F2A35",
            textWrap: "pretty",
          }}
        >
          As AI takes on more design production, designers could extend their contribution beyond individual
          screens.
        </p>
        <p
          className="ap"
          style={{
            margin: "20px 0 0",
            maxWidth: "680px",
            fontSize: "17px",
            lineHeight: "28px",
            color: "#1F2A35",
            textWrap: "pretty",
          }}
        >
          Through knowledge engineering, context engineering, AI-assisted implementation, design governance
          and continuous evaluation, designers can help shape how AI understands, builds, maintains and
          evolves a product.
        </p>
        <p
          className="ap"
          style={{
            margin: "20px 0 0",
            maxWidth: "680px",
            fontSize: "17px",
            lineHeight: "28px",
            color: "#1F2A35",
            textWrap: "pretty",
          }}
        >
          The opportunity is to make their accumulated design experience useful not only to the people working
          on a product today, but also to the AI supporting future work.
        </p>
        <p
          className="ap"
          style={{
            margin: "20px 0 0",
            maxWidth: "680px",
            fontSize: "17px",
            lineHeight: "28px",
            color: "#1F2A35",
            textWrap: "pretty",
          }}
        >
          This approach hasn&apos;t yet been validated within an established design team, which brings me to
          the question I&apos;d like to explore next:
        </p>
        <div
          className="en"
          style={{
            margin: "40px 0 0",
            boxSizing: "border-box",
            padding: "40px",
            borderRadius: "14px",
            background: "#E8EFEA",
          }}
        >
          <p className="eb" style={{ margin: "0", color: "#3E6B50" }}>
            What I want to explore next
          </p>
          <p
            className="sf q1"
            style={{
              margin: "12px 0 0",
              maxWidth: "960px",
              fontSize: "30px",
              lineHeight: "1.27",
              color: "#1F2A35",
              fontWeight: "600",
              letterSpacing: "-0.6px",
              textWrap: "balance",
            }}
          >
            Can AI acquire enough understanding of an established product to independently maintain, design
            and evolve it?
          </p>
          <p
            className="sf q2"
            style={{
              margin: "16px 0 0",
              fontSize: "22px",
              lineHeight: "30px",
              color: "#3E6B50",
              fontWeight: "600",
              letterSpacing: "-0.02em",
              textWrap: "balance",
            }}
          >
            And where does human design expertise continue to add value?
          </p>
        </div>
        <h2
          style={{
            margin: "56px 0 0",
            fontSize: "22px",
            lineHeight: "30px",
            fontWeight: "600",
            letterSpacing: "-0.02em",
            color: "#1F2A35",
          }}
        >
          Further reading
        </h2>
        <ul style={{ margin: "16px 0 0", padding: "0", listStyle: "none", maxWidth: "680px" }}>
          <li style={{ padding: "14px 0", borderTop: "1px solid #EADDD1" }}>
            <Link
              href="/research/design-systems-in-the-age-of-ai"
              style={{ fontSize: "17px", lineHeight: "26px", fontWeight: "500", textUnderlineOffset: "3px" }}
            >
              Design systems in the age of AI
            </Link>
            <span
              style={{
                display: "block",
                marginTop: "2px",
                fontSize: "14px",
                lineHeight: "20px",
                color: "#5D5A58",
              }}
            >
              My ds-fintech research
            </span>
          </li>
          <li style={{ padding: "14px 0", borderTop: "1px solid #EADDD1" }}>
            <a
              href="https://medium.com/@samin/design-harness-c4729b0eb52f"
              target="_blank"
              rel="noopener"
              style={{ fontSize: "17px", lineHeight: "26px", fontWeight: "500", textUnderlineOffset: "3px" }}
            >
              Design Harness
            </a>
            <span
              style={{
                display: "block",
                marginTop: "2px",
                fontSize: "14px",
                lineHeight: "20px",
                color: "#5D5A58",
              }}
            >
              Sami Niemelä, Medium
            </span>
          </li>
          <li style={{ padding: "14px 0", borderTop: "1px solid #EADDD1" }}>
            <a
              href="https://dev.to/baltz/what-is-harness-design-and-why-does-it-matter-2dbj"
              target="_blank"
              rel="noopener"
              style={{ fontSize: "17px", lineHeight: "26px", fontWeight: "500", textUnderlineOffset: "3px" }}
            >
              What is ‘Harness Design’ and why does it matter
            </a>
            <span
              style={{
                display: "block",
                marginTop: "2px",
                fontSize: "14px",
                lineHeight: "20px",
                color: "#5D5A58",
              }}
            >
              Baltazar Parra, DEV Community
            </span>
          </li>
        </ul>
        <footer
          className="ft"
          style={{ margin: "72px 0 0", fontSize: "14px", lineHeight: "20px", color: "#5D5A58" }}
        >
          Gen Chang · Independent research · December 2026
        </footer>
      </div>
    </div>
  );
}
