import { readFileSync } from "node:fs";
import path from "node:path";
import SummaryDialog from "./SummaryDialog";
import "./summary.css";

// The two-minute summary of the flagship study, in a popup. summary.html is the
// content. Any button with `data-summary-open` on the same page opens it.
export default function Summary() {
  const html = readFileSync(path.join(process.cwd(), "app", "research", "summary.html"), "utf8");
  return <SummaryDialog html={html} />;
}
