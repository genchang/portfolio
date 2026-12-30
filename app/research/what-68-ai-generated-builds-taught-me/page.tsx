import Article from "../Article";
import { articleMetadata } from "../articleMetadata";
import "./article.css";

const SLUG = "what-68-ai-generated-builds-taught-me";

export const metadata = articleMetadata({
  slug: SLUG,
  title: "What 68 AI-generated UI builds taught me about testing",
  description:
    "I ran 17 design tasks on four versions of a design system. What caused the 12 initial failures, what design review caught, and how free AI skills compared.",
});

export default function Page() {
  return <Article slug={SLUG} scope="study-3" />;
}
