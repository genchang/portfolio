import Article from "../Article";
import { articleMetadata } from "../articleMetadata";
import "./article.css";

const SLUG = "making-legacy-design-systems-ai-ready";

export const metadata = articleMetadata({
  slug: SLUG,
  title: "Making legacy Figma libraries AI-ready: two experiments",
  description:
    "I adapted my AI audit and build workflow to two Figma community libraries, Apex Mobile and Finesse UI. What it found, what it missed and its limits.",
});

export default function Page() {
  return <Article slug={SLUG} scope="study-4" />;
}
