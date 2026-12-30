import type { ReactNode } from "react";
import HeaderNav from "./HeaderNav";
import { Heart } from "./icons";
import s from "./site.module.css";

const NAV_LINKS = [
  { label: "Work", href: "/" },
  { label: "Research", href: "/research" },
  { label: "Side quests", href: "/side-quests" },
  { label: "About", href: "/about" },
  { label: "Email", href: "mailto:hello@genchang.co.za", external: true },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/genchang/", external: true },
];

// The frame around the home, Research, Side quests and About pages.
export default function SitePage({ current, children }: { current: string; children: ReactNode }) {
  return (
    <div className={s.page}>
      <HeaderNav links={NAV_LINKS} current={current} />
      <main className={s.main}>{children}</main>
      <footer className={s.footer}>
        <span>
          Designed with <Heart className={s.heart} /> by Gen · Cape Town
        </span>
      </footer>
    </div>
  );
}
