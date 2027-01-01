export type Area = "harness" | "ds" | "kn" | "ai" | "dsk" | "dsai" | "knai";

const sage = { tagBg: "#E1EDE3", tagFg: "#2F4A3A" };
const peach = { tagBg: "#F8E3D6", tagFg: "#6E3519" };
const slate = { tagBg: "#1F2A35", tagFg: "#FFFFFF" };
const blue = { tagBg: "#E7EDF1", tagFg: "#1F2A35" };
// What the panel says about each circle and overlap
const details: Record<
  Area,
  { kicker: string; title: string; body: string; get: string; missing: string; tagBg: string; tagFg: string }
> = {
  harness: Object.assign(
    {
      kicker: "All three connected",
      title: "Design harness",
      body: "The supporting infrastructure that helps AI apply your design system and product knowledge to everyday design, implementation and maintenance.",
      get: "AI guided by the knowledge, patterns and decisions behind your product.",
      missing: "Design judgement, user feedback and continuous evaluation.",
    },
    slate,
  ),
  ds: Object.assign(
    {
      kicker: "On its own",
      title: "Design system",
      body: "The components, tokens, patterns and guidelines that define how a product is designed and built.",
      get: "A consistent, reusable set of building blocks.",
      missing: "The wider product context behind individual design decisions.",
    },
    sage,
  ),
  kn: Object.assign(
    {
      kicker: "On its own",
      title: "Collective product knowledge",
      body: "User journeys, business rules, research, design rationale and experience accumulated over time.",
      get: "An understanding of how and why the product works.",
      missing:
        "A reliable way for AI to access and apply knowledge scattered across files, conversations and people.",
    },
    peach,
  ),
  ai: Object.assign(
    {
      kicker: "On its own",
      title: "AI model",
      body: "A capable generalist that can explore ideas, generate designs, write code and analyse information.",
      get: "Speed, exploration and automation.",
      missing: "An understanding of your specific product, users and design decisions.",
    },
    blue,
  ),
  dsk: Object.assign(
    {
      kicker: "System + knowledge, no AI",
      title: "People-led design",
      body: "Designers combine established components and patterns with their understanding of the product and its users.",
      get: "Informed design decisions grounded in product experience.",
      missing: "A way for AI to benefit from that accumulated experience.",
    },
    blue,
  ),
  dsai: Object.assign(
    {
      kicker: "System + AI, no knowledge",
      title: "Consistent, but lacks context",
      body: "AI can work with existing components, tokens and guidelines, but has limited access to the wider product knowledge.",
      get: "Faster design production using established building blocks.",
      missing: "Knowing which patterns suit the context, and when to challenge them.",
    },
    blue,
  ),
  knai: Object.assign(
    {
      kicker: "Knowledge + AI, no system",
      title: "Understands the product, lacks the system",
      body: "AI has access to product requirements, research and previous decisions, but isn't connected to the established design system.",
      get: "Solutions informed by product requirements and user needs.",
      missing: "Consistent reuse of established components and patterns, potentially creating design debt.",
    },
    blue,
  ),
};

const parts = [
  { name: "Context", text: "Relevant product knowledge provided when AI needs it." },
  { name: "Skills", text: "Reusable instructions for design, auditing and implementation." },
  { name: "Tools", text: "Connections to Figma, Storybook, code and documentation." },
  { name: "Evaluation", text: "Automated checks and review against design intent." },
  { name: "Governance", text: "How changes are proposed, approved and carried forward." },
];

const AREAS = Object.keys(details) as Area[];

// The circles that stay lit when an area is picked
const members: Record<Area, string[]> = {
  harness: ["ds", "kn", "ai"],
  ds: ["ds"],
  kn: ["kn"],
  ai: ["ai"],
  dsk: ["ds", "kn"],
  dsai: ["ds", "ai"],
  knai: ["kn", "ai"],
};

const forEachArea = <T>(value: (area: Area) => T) =>
  Object.fromEntries(AREAS.map((area) => [area, value(area)])) as Record<Area, T>;

export function exploreView(picked: Area, count: number) {
  // Two identical animations take turns, so each pick replays it.
  const lit = count % 2 ? "vc on1" : "vc on2";
  const circle = (name: string) => (members[picked].includes(name) ? lit : "vc off");
  return {
    d: details[picked],
    parts,
    isHarness: picked === "harness",
    hl: forEachArea((area) => area === picked),
    ring: forEachArea((area) =>
      area !== picked ? "none" : area === "harness" ? "3px solid #E0A07E" : "2px solid #1F2A35",
    ),
    cls: { ds: circle("ds"), kn: circle("kn"), ai: circle("ai") },
  };
}
