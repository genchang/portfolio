import "server-only";

// Every kit on the site comes from this list. To add one, add an entry.
// To launch one, set `launched: true`.
//
// Kits that haven't launched only show in `npm run dev`. In a production build
// they are left out everywhere: the nav, the UI kits page and the About page.

// Where the kit sites live. If they ever move, change this one line.
const KITS_BASE_URL = "https://kits.genchang.co.za";

export type Kit = {
  name: string;
  /** One line, shown under the name. */
  description: string;
  url: string;
  /** A 16:9 image in /public, or null to show the placeholder. */
  image: { src: string; alt: string } | null;
  launched: boolean;
};

const kits: Kit[] = [
  {
    name: "Fintech",
    description: "An AI-ready starter design system for fintech phone apps.",
    url: `${KITS_BASE_URL}/ds-fintech/`,
    image: null,
    launched: false,
  },
];

export const visibleKits = kits.filter(
  (kit) => kit.launched || process.env.NODE_ENV === "development",
);
