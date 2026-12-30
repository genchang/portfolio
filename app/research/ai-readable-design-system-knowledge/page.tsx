import Article from "../Article";
import { articleMetadata } from "../articleMetadata";
import "./article.css";

const SLUG = "ai-readable-design-system-knowledge";

export const metadata = articleMetadata({
  slug: SLUG,
  title: "AI-readable design system documentation: rules, examples and checks",
  description:
    "How I turned design decisions into rules, examples and checks that AI could follow, with a segmented picker, QuickAction and Token Auditor as examples.",
});

export default function Page() {
  return <Article slug={SLUG} scope="study-2" />;
}
