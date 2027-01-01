import { articleMetadata } from "../articleMetadata";
import { HARNESS } from "../harness";
import DesignHarness from "./DesignHarness";
import "./harness.css";

export const metadata = articleMetadata({
  slug: "design-harnesses",
  title: HARNESS.title,
  description: HARNESS.description,
  share: {
    file: "design-harness-share.jpg",
    alt: "Design system, product knowledge and AI as three overlapping circles, with a harness of rings in the middle",
  },
});

export default function Page() {
  return <DesignHarness />;
}
