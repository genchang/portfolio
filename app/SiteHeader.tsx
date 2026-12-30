import HeaderNav from "./HeaderNav";

export default function SiteHeader({ current }: { current: string }) {
  const navLinks = [
    { label: "Case studies", href: "/" },
    { label: "Research", href: "/research" },
    { label: "Side quests", href: "/side-quests" },
    { label: "About", href: "/about" },
    { label: "Email", href: "mailto:hello@genchang.co.za", external: true },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/genchang/", external: true },
  ].map((item) => ({ ...item, active: item.href === current }));

  return <HeaderNav navLinks={navLinks} isHome={current === "/"} />;
}
