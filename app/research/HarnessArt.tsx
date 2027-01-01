import type { CSSProperties } from "react";
import s from "./HarnessArt.module.css";

// The design harness illustration, drawn to sit beside the study's thumbnail.
export default function HarnessArt() {
  return (
    <svg
      className={s.art}
      viewBox="0 0 960 540"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Design system, product knowledge and AI overlap. Pieces of each move into the middle, where a harness grows ring by ring"
    >
      <defs>
        <filter id="hsh" x="-30%" y="-30%" width="160%" height="170%">
          <feDropShadow dx="0" dy="8" stdDeviation="9" floodColor="#54341c" floodOpacity=".2" />
        </filter>
      </defs>
      <rect width="960" height="540" fill="#fdead7" />
      <g filter="url(#hsh)">
        <circle cx="374" cy="202" r="158" fill="#dbe5d6" />
        <circle cx="586" cy="202" r="158" fill="#f9c8a8" />
        <circle cx="480" cy="362" r="158" fill="#c8d6dd" />
      </g>
      <g style={{ mixBlendMode: "multiply" }}>
        <circle cx="374" cy="202" r="158" fill="#d3e0cf" fillOpacity=".45" />
        <circle cx="586" cy="202" r="158" fill="#fbcfb3" fillOpacity=".45" />
      </g>
      <g fill="none" stroke="#fdfaf1" strokeOpacity=".8" strokeWidth="3">
        <circle cx="374" cy="202" r="156" />
        <circle cx="586" cy="202" r="156" />
        <circle cx="480" cy="362" r="156" />
      </g>
      <g filter="url(#hsh)">
        <rect x="252" y="146" width="108" height="92" rx="13" fill="#fdfaf1" />
      </g>
      <rect x="266" y="160" width="22" height="22" rx="6" fill="#44525f" />
      <rect x="295" y="160" width="22" height="22" rx="6" fill="#dc6020" />
      <rect x="324" y="160" width="22" height="22" rx="6" fill="#a9c3ae" />
      <rect x="266" y="196" width="72" height="8" rx="4.0" fill="#44525f" />
      <rect x="266" y="213" width="50" height="8" rx="4.0" fill="#b1b4b4" />
      <g filter="url(#hsh)">
        <rect x="600" y="146" width="108" height="92" rx="13" fill="#fdfaf1" />
      </g>
      <circle cx="623" cy="170" r="9" fill="#e2e1de" />
      <path
        d="M619 170l3 3 5-6"
        fill="none"
        stroke="#44525f"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="642" y="166" width="50" height="8" rx="4.0" fill="#b1b4b4" />
      <circle cx="623" cy="193" r="9" fill="#e2e1de" />
      <path
        d="M619 193l3 3 5-6"
        fill="none"
        stroke="#44525f"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="642" y="189" width="38" height="8" rx="4.0" fill="#b1b4b4" />
      <circle cx="623" cy="216" r="9" fill="#e2e1de" />
      <path
        d="M619 216l3 3 5-6"
        fill="none"
        stroke="#44525f"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="642" y="212" width="46" height="8" rx="4.0" fill="#b1b4b4" />
      <g filter="url(#hsh)">
        <rect x="426" y="424" width="108" height="62" rx="13" fill="#fdfaf1" />
      </g>
      <path
        d="M452 440Q454.4 452.6 467 455Q454.4 457.4 452 470Q449.6 457.4 437 455Q449.6 452.6 452 440Z"
        fill="#dc6020"
      />
      <rect x="476" y="442" width="42" height="8" rx="4.0" fill="#44525f" />
      <rect x="476" y="459" width="30" height="8" rx="4.0" fill="#b1b4b4" />
      <circle
        className={s.dot}
        style={{ "--x": "128px", "--y": "144px", animationDelay: "0s" } as CSSProperties}
        cx="352"
        cy="118"
        r="8"
        fill="#5f8f73"
      />
      <circle
        className={s.dot}
        style={{ "--x": "-126px", "--y": "144px", animationDelay: "0.25s" } as CSSProperties}
        cx="606"
        cy="118"
        r="8"
        fill="#dc6020"
      />
      <circle
        className={s.dot}
        style={{ "--x": "72px", "--y": "-158px", animationDelay: "0.5s" } as CSSProperties}
        cx="408"
        cy="420"
        r="8"
        fill="#5b7a90"
      />
      <circle
        className={s.dot}
        style={{ "--x": "180px", "--y": "0px", animationDelay: "1.9s" } as CSSProperties}
        cx="300"
        cy="262"
        r="8"
        fill="#5f8f73"
      />
      <circle
        className={s.dot}
        style={{ "--x": "-180px", "--y": "0px", animationDelay: "2.15s" } as CSSProperties}
        cx="660"
        cy="262"
        r="8"
        fill="#dc6020"
      />
      <circle
        className={s.dot}
        style={{ "--x": "-72px", "--y": "-158px", animationDelay: "2.4s" } as CSSProperties}
        cx="552"
        cy="420"
        r="8"
        fill="#5b7a90"
      />
      <circle
        className={s.dot}
        style={{ "--x": "108px", "--y": "-28px", animationDelay: "3.9s" } as CSSProperties}
        cx="372"
        cy="290"
        r="8"
        fill="#5f8f73"
      />
      <circle
        className={s.dot}
        style={{ "--x": "-110px", "--y": "-28px", animationDelay: "4.15s" } as CSSProperties}
        cx="590"
        cy="290"
        r="8"
        fill="#dc6020"
      />
      <circle
        className={s.dot}
        style={{ "--x": "0px", "--y": "-142px", animationDelay: "4.4s" } as CSSProperties}
        cx="480"
        cy="404"
        r="8"
        fill="#5b7a90"
      />
      <g className={s.checks} filter="url(#hsh)">
        <circle cx="480" cy="262" r="100" fill="#fdfaf1" />
      </g>
      <g className={s.tools}>
        <circle cx="480" cy="262" r="75" fill="#bdced6" />
      </g>
      <g className={s.core} filter="url(#hsh)">
        <circle cx="480" cy="262" r="48" fill="#44525f" />
      </g>
      <path
        className={s.spark}
        d="M480 240Q483.52 258.48 502 262Q483.52 265.52 480 284Q476.48 265.52 458 262Q476.48 258.48 480 240Z"
        fill="#fdead7"
      />
    </svg>
  );
}
