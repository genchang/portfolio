import { px, type Size } from "./sizing";

type Keyed<T> = Record<string, T>;

// Steps that move on by themselves: how many ticks, the wait before the first,
// the wait between the rest, and any longer pauses by tick.
export const STEP_TIMERS: Record<
  number,
  { ticks: number; first: number; each: number; pauses?: Record<number, number> }
> = {
  5: { ticks: 15, first: 1900, each: 620, pauses: { 13: 2600, 14: 1400 } },
  6: { ticks: 6, first: 1400, each: 850 },
  7: { ticks: 2, first: 1700, each: 1500 },
};

// Where everything in the story's diagram sits at step `i` (from 0) and tick
// `a` of that step. The CSS transitions in harness.css move things between.
export function storyView(i: number, a: number, size: Size) {
  const phone = size.width < 600,
    stacked = size.width < 1000;
  const c = (x: number, y: number, r: number, o: number) => ({
    l: px(x - r),
    t: px(y - r),
    w: px(2 * r),
    o: o,
  });
  const venn = i < 5 || i === 7,
    big = i === 7 && a >= 2;
  const vc = (x: number, y: number, r: number) => (venn ? c(x, y, r, 1) : c(380, 84, 60, 0));
  const G = big
    ? { ds: vc(245, 245, 240), kn: vc(515, 245, 240), ai: vc(380, 442, 215) }
    : { ds: vc(255, 245, 225), kn: vc(505, 245, 225), ai: vc(380, 430, 200) };
  const slot = (n: number) => [30 + (n % 6) * 120, n < 6 ? 190 : 414];
  const scan = i === 5 && a > 0 && a < 13;
  let H = venn ? [380, 315] : i === 6 ? [332, 316] : [380, 84],
    R = big
      ? [78, 122, 164]
      : venn
        ? [[48, 56, 64, 64, 64, 0, 0, 64][i], 104, 142]
        : i === 6
          ? [48, 78, 106]
          : [30, 49, 67];
  if (scan) {
    const p = slot(a - 1);
    H = [p[0] + 50, p[1] + 106];
    R = [15, 24, 33];
  }
  const ro = [i >= 3 ? 1 : 0, i >= 4 ? 1 : 0];
  const l = (x: number, y: number) => ({ l: px(x - 80), t: px(y - 22), o: venn ? 1 : 0 });
  const L = big
    ? { ds: l(112, 235), kn: l(648, 235), ai: l(380, 566) }
    : { ds: l(130, 235), kn: l(630, 235), ai: l(380, 548) };
  // x, y, colour, step at which it goes in
  const src = [
    [120, 110, 0, 1],
    [75, 165, 0, 1],
    [190, 70, 0, 1],
    [235, 125, 0, 1],
    [60, 275, 0, 1],
    [120, 385, 0, 1],
    [560, 110, 1, 2],
    [560, 165, 1, 2],
    [500, 65, 1, 2],
    [690, 165, 1, 2],
    [700, 280, 1, 2],
    [640, 385, 1, 2],
    [290, 500, 2, 3],
    [420, 500, 2, 3],
    [340, 597, 2, 3],
    [270, 560, 2, 3],
    [500, 555, 2, 3],
    [535, 500, 2, 3],
    [80, 320, 0, 4],
    [590, 320, 1, 4],
    [240, 500, 2, 4],
    [165, 362, 0, 4],
    [595, 362, 1, 4],
    [460, 597, 2, 4],
  ];
  const strong = ["#4F8A66", "#C94A1D", "#4F7288"],
    light = ["#A9D3B6", "#F2B08E", "#A9C4D4"];
  // larger names on phones need these four dots out of their way
  if (phone) {
    src[3] = [252, 82, 0, 1];
    src[9] = [622, 78, 1, 2];
    src[17] = [536, 530, 2, 3];
    src[23] = [478, 584, 2, 4];
  }
  const seen = [0, 0, 0, 0, 0],
    spots = [-35, 10, 55, 125, 170, 215];
  const dots = src.map((p) => {
    const q = p[3],
      n = seen[q]++,
      inn = i >= q;
    const deg = q === 1 ? n * 60 - 75 : q === 2 ? n * 60 - 45 : spots[n];
    const t = (deg * Math.PI) / 180,
      rr = q < 3 ? R[0] - (venn ? 11 : 0) : q === 3 ? (R[0] + R[1]) / 2 : (R[1] + R[2]) / 2;
    const x = inn ? H[0] + Math.cos(t) * rr : p[0],
      y = inn ? H[1] + Math.sin(t) * rr : p[1],
      w = inn ? 8 : 14;
    return {
      l: px(x - w / 2),
      t: px(y - w / 2),
      w: px(w),
      c: inn && q < 3 ? light[p[2]] : strong[p[2]],
      o: i < 5 ? 1 : 0,
      dl: i === q ? 0.35 + n * 0.12 + "s" : "0s",
    };
  });
  // the feature's four patterns, then the three decisions that go back in, then new growth
  const ys = [196, 276, 356, 436],
    dec = [null, [95, 130, 0, 200], [80, 320, 0, 160], [585, 320, 1, -20]];
  const toks = ys
    .map((y, n) => {
      const d = dec[n];
      let x = 150,
        yy = y,
        w = 14,
        b = "#667685",
        bg = "#667685",
        o = i === 6 ? 1 : 0;
      if (i === 6 && a === n + 1) {
        x = H[0];
        yy = H[1];
        w = 18;
        b = "#FFFFFF";
        bg = "#FFFFFF";
      }
      if (i === 7 || (i === 6 && a > n + 1)) {
        x = 479;
        yy = y - 25;
        w = 18;
        b = n ? "#C94A1D" : "#4F8A66";
        bg = n ? "#FFFDFB" : "#4F8A66";
      }
      if (i === 7 && d) {
        o = 1;
        w = 16;
        x = d[0];
        yy = d[1];
        b = bg = strong[d[2]];
        if (a >= 1) {
          const t = (d[3] * Math.PI) / 180,
            r = (R[1] + R[2]) / 2;
          x = H[0] + Math.cos(t) * r;
          yy = H[1] + Math.sin(t) * r;
          w = 14;
        }
      }
      return {
        l: px(x - w / 2),
        t: px(yy - w / 2),
        w: px(w),
        b: b,
        c: bg,
        o: o,
        dl: i === 7 && a === 1 ? n * 0.12 + "s" : "0s",
      };
    })
    .concat(
      [
        [130, 95, 0],
        [70, 165, 0],
        [90, 335, 0],
        [135, 400, 0],
        [630, 95, 1],
        [690, 165, 1],
        [670, 335, 1],
        [625, 400, 1],
      ].map((p, n) => ({
        l: px(p[0] - 7),
        t: px(p[1] - 7),
        w: "14px",
        b: strong[p[2]],
        c: strong[p[2]],
        o: big ? 1 : 0,
        dl: big ? 0.8 + n * 0.1 + "s" : "0s",
      })),
    );
  const N = "#1F2A35",
    P = "#C94A1D",
    W = "#FFFFFF";
  const D: [number, string, number, number, number, number, number, number, number, string][] = [
    [36, N, 12, 28, 76, 9, 12, 76, 10, P],
    [36, N, 12, 28, 76, 9, 12, 76, 10, P],
    [36, N, 12, 60, 76, 9, 12, 76, 10, P],
    [36, N, 12, 28, 76, 3, 12, 76, 4, P],
    [52, N, 12, 44, 76, 9, 12, 76, 10, P],
    [36, N, 12, 28, 76, 9, 12, 48, 10, P],
    [36, "#8CA3B2", 12, 60, 76, 9, 12, 76, 10, N],
    [22, N, 12, 40, 56, 4, 40, 48, 10, P],
    [0, W, 12, 28, 76, 9, 12, 76, 10, P],
    [36, "#5B7F6B", 24, 60, 52, 9, 12, 76, 10, "#84B292"],
    [36, N, 12, 138, 76, 9, 0, 100, 0, N],
    [56, "#8CA3B2", 28, 62, 60, 2, 38, 50, 2, "#E0A07E"],
  ];
  const good = D[0];
  const grid = i === 5;
  const screens = D.map((d, n) => {
    const kept = n === 8,
      prop = i === 5 && a >= n + 1 && !kept && n > 1,
      fixed = prop && a >= 15,
      s = fixed ? good : d,
      p = slot(n);
    const now = scan && a === n + 1;
    return {
      l: px(p[0]),
      t: px(p[1]),
      hh: px(s[0]),
      hc: s[1],
      pl: px(s[2]),
      pt: px(s[3]),
      pw: px(s[4]),
      pr: px(s[5]),
      pc: "#D5E0E5",
      bl: px(s[6]),
      bw: px(s[7]),
      br: px(s[8]),
      bc: s[9],
      o: grid ? 1 : 0,
      tf: grid ? "none" : "translateY(16px)",
      dl: i === 5 && a === 0 ? 0.2 + n * 0.05 + "s" : "0s",
      fd: fixed ? n * 0.09 + "s" : "0s",
      bd: prop && a < 15 ? "#C94A1D" : "#DFCFC1",
      to: prop && a < 15 ? 1 : 0,
      tt: a >= 14 ? "Approved" : "Proposed",
      tc: a >= 14 ? "#3E6B50" : "#C94A1D",
      tb: a >= 14 ? "#3E6B50" : "#FFFFFF",
      tf2: a >= 14 ? "#FFFFFF" : "#8F3C1C",
      ex: kept && i === 5 && a >= 9 ? 1 : 0,
      ring: now
        ? "0 0 0 3px #E0A07E, 0 0 0 9px rgba(224, 160, 126, 0.25)"
        : "0 0 0 0px rgba(224, 160, 126, 0), 0 0 0 0px rgba(224, 160, 126, 0)",
    };
  });
  const nav: Keyed<string> = {},
    at: Keyed<boolean> = {},
    cp: Keyed<string> = {},
    cur: Keyed<"step" | "false"> = {};
  [0, 1, 2, 3, 4, 5, 6, 7].forEach((n) => {
    nav["s" + n] = n === i ? "#F0B795" : "#5C6B7A";
    cur["s" + n] = n === i ? "step" : "false";
    at["s" + n] = stacked || n === i;
    cp["s" + n] = stacked && n !== i ? "cp dim" : "cp";
  });
  const last = i === 7;
  return {
    live: "polite" as const,
    lg: { t: ro[0] ? 1 : 0.3, c: ro[1] ? 1 : 0.3 },
    g: Object.assign(
      {
        hz: c(H[0], H[1], R[0], 1),
        r2: c(H[0], H[1], ro[0] ? R[1] : R[0], ro[0]),
        r3: c(H[0], H[1], ro[1] ? R[2] : R[0], ro[1]),
      },
      G,
    ),
    lb: L,
    dots: dots,
    screens: screens,
    at: at,
    nav: nav,
    cur: cur,
    tl: px(H[0] - 80),
    ttO: venn || i === 6 ? 1 : 0,
    t2: px(H[1] - (venn ? R[1] : 104) + 13),
    t3: px(H[1] - (venn ? R[2] : 142) + 9),
    toks: toks,
    decO: i === 7 && a === 0 ? 1 : 0,
    featO: i === 6 ? 1 : 0,
    hideFeat: i === 6 ? ("false" as const) : ("true" as const),
    ft: {
      r0: i === 6 && a > 1 ? 1 : 0,
      r1: i === 6 && a > 2 ? 1 : 0,
      r2: i === 6 && a > 3 ? 1 : 0,
      r3: i === 6 && a > 4 ? 1 : 0,
      done: i === 6 && a > 5 ? 1 : 0,
      sx: i === 6 && a > 5 ? 1 : 0,
    },
    tt: px(big ? 117 : i === 6 ? 176 : i >= 4 ? 139 : i === 3 ? 177 : 188),
    venn: venn ? 1 : 0,
    coreWord: i === 0 ? "Empty" : "Knowledge",
    toolO: venn && ro[0] ? 1 : 0,
    checkO: venn && ro[1] ? 1 : 0,
    toolBg: i >= 4 ? "#C3D2DA" : "#D5E0E5",
    nm: { g1: i < 1 ? 1 : 0, g2: i < 2 ? 1 : 0, g3: i < 3 ? 1 : 0, g4: i < 4 ? 1 : 0 },
    rlCls: i === 7 && a > 0 ? "mv slow" : "mv late",
    hzCls: scan ? "mv quick" : venn && i > 0 ? "mv slow" : "mv",
    hzLine: i === 0 ? "dashed" : "solid",
    hzBg: [
      "#E6EAE9",
      "#667685",
      "#475868",
      "#33424F",
      "#263440",
      "#263440",
      "#263440",
      i === 7 && a > 0 ? "#17202A" : "#263440",
    ][i],
    hzFg: i === 0 ? "#52666E" : "#FFFFFF",
    hzBd: [
      "#A9B6BA",
      "#667685",
      "#475868",
      "#33424F",
      "#263440",
      "#263440",
      "#263440",
      i === 7 && a > 0 ? "#17202A" : "#263440",
    ][i],
    gridOn: grid ? 1 : 0,
    hideGrid: grid ? ("false" as const) : ("true" as const),
    gridLabel:
      "Twelve existing screens being checked. AI proposes nine corrections, the team approves them, then the screens return to the shared pattern. One exception stays.",
    status:
      a === 0
        ? "Starting the audit"
        : a < 13
          ? "Checking screen " + a + " of 12"
          : a === 13
            ? "9 corrections proposed. Nothing has changed yet."
            : a === 14
              ? "Your team reviews and approves them."
              : "9 approved corrections applied. 1 exception kept.",
    apO: i === 5 && a >= 13 ? 1 : 0,
    apT: a >= 14 ? "✓ Approved by your team" : "Waiting for your team",
    apC: a >= 14 ? "#3E6B50" : "#C94A1D",
    apB: a >= 14 ? "#3E6B50" : "#FFFDFB",
    apF: a >= 14 ? "#FFFFFF" : "#8F3C1C",
    nextText: last ? "Start again" : "Next",
    cp,
    backO: i === 0 ? 0 : 1,
    noBack: i === 0,
  };
}
