import HeaderNav from "./HeaderNav";
import { visibleKits } from "./ui-kits/kits";

// Server component, so hidden kits never reach the browser's JavaScript.
// The "UI kits" item appears once at least one kit is visible.
export default function SiteHeader({ current }: { current: string }) {
  const navLinks = [
    { label: "Work", href: "/" },
    ...(visibleKits.length > 0 ? [{ label: "UI kits", href: "/ui-kits" }] : []),
    { label: "Side quests", href: "/side-quests" },
    { label: "About", href: "/about" },
    { label: "Email", href: "mailto:hello@genchang.co.za", external: true },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/genchang/", external: true },
  ].map((item) => ({ ...item, active: item.href === current }));

  return <HeaderNav navLinks={navLinks} isHome={current === "/"} />;
}
