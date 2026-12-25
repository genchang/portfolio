import "server-only";
import dsFintechCover from "./images/ds-fintech.webp";

// Every kit on the site comes from this list. To add one, add an entry.
// To launch one, set `launched: true`.
//
// Kits that haven't launched only show in `npm run dev`. In a production build
// they are left out everywhere: the nav, the UI kits page and the About page.

// Where the kit sites live. If they ever move, change this one line.
// Using the pages.dev address until kits.genchang.co.za is connected.
const KITS_BASE_URL = "https://genchang-kits.pages.dev";

export type Kit = {
  name: string;
  /** One line, shown under the name. */
  description: string;
  url: string;
  /**
   * A 16:9 image imported from ./images, or null to show the placeholder.
   * Importing keeps hidden kits' images out of /public, where anyone could
   * guess the address.
   */
  image: { src: string; alt: string } | null;
  launched: boolean;
};

const kits: Kit[] = [
  {
    name: "ds-fintech",
    description: "An AI-ready starter design system for fintech phone apps.",
    url: `${KITS_BASE_URL}/ds-fintech/`,
    image: {
      src: dsFintechCover.src,
      alt: "ds-fintech: an AI-ready design system with 72 components, 24 screens and 3 colour modes, shown on two phones running the sample TrueBank app",
    },
    launched: true,
  },
];

export const visibleKits = kits.filter(
  (kit) => kit.launched || process.env.NODE_ENV === "development",
);
