import Article from "../Article";
import Summary from "../Summary";
import { articleMetadata } from "../articleMetadata";
import "./article.css";

const SLUG = "design-systems-in-the-age-of-ai";

export const metadata = articleMetadata({
  slug: SLUG,
  title: "Design systems in the age of AI: a research study",
  description:
    "I built and tested a banking design system to see how AI can help teams explore, govern and maintain design. Findings and six steps for existing systems.",
});

export default function Page() {
  return (
    <>
      <Article slug={SLUG} scope="study-5" />
      <Summary />
    </>
  );
}
