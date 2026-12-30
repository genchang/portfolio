import Article from "../Article";
import { articleMetadata } from "../articleMetadata";
import "./article.css";

const SLUG = "connecting-figma-and-storybook-with-ai";

export const metadata = articleMetadata({
  slug: SLUG,
  title: "Connecting Figma and Storybook with AI: keeping both aligned",
  description:
    "How I used AI and scripts to keep a Figma library and a coded Storybook aligned, which safeguards caught drift, and where a gap remained.",
});

export default function Page() {
  return <Article slug={SLUG} scope="study-1" />;
}
