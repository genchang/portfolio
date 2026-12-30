import { readFileSync } from "node:fs";
import path from "node:path";
import ArticleEffects from "./ArticleEffects";
import "./article-base.css";
import "./article-theme.css";

// Each article lives in its own folder: article.html is the content and
// article.css its styles, scoped to the class passed as `scope`.
export default function Article({ slug, scope }: { slug: string; scope: string }) {
  const html = readFileSync(
    path.join(process.cwd(), "app", "research", slug, "article.html"),
    "utf8",
  );
  return (
    <>
      <div className={`study ${scope}`} dangerouslySetInnerHTML={{ __html: html }} />
      <ArticleEffects scope={scope} />
    </>
  );
}
