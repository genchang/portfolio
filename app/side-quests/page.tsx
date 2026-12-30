import { ArrowUpRight } from "../icons";
import SitePage from "../SitePage";
import s from "../site.module.css";

const sideQuests = [
  {
    title: "ds-fintech",
    href: "https://kits.genchang.co.za/ds-fintech/",
    image: "/ds-fintech.webp",
    alt: "ds-fintech: an AI-ready design system with 72 components, 24 screens and 3 colour modes, shown on two phones",
    meta: "Design system · React Native · Claude Code · 2026",
    description:
      "An AI-ready starter design system for fintech phone apps. I also used it as the test system for my research.",
  },
  {
    title: "Dotty",
    href: "https://www.dottyapp.co.za/",
    image: "/dottyApp.webp",
    alt: "Dotty on an iPhone, with game nights marked by stickers on a monthly calendar",
    meta: "iPhone app · Swift · Claude Code · 2026",
    description:
      "I love a cute, cozy aesthetic, so I wanted to create a sticker-based app where I could quickly capture activities, events, or habits I care about. It's free, with no accounts, subscriptions, or streaks.",
  },
  {
    title: "Pocket Realms: Step Quest",
    href: "https://genchang.github.io/pocketrealms_site/index.html",
    image: "/pocketRealms.webp",
    alt: "Pocket Realms artwork above three Apple Watch screens",
    meta: "Apple Watch game · Claude Code · 2026",
    description:
      "A low-pressure pixel-art game that turns your daily steps into a little adventure. Your real steps move a hero along the trail to find treasure chests, collect cosy loot, and decorate their camp.",
  },
];

export default function SideQuests() {
  return (
    <SitePage current="/side-quests">
      <section className={`${s.intro} ${s.pageHead} ${s.longHead}`}>
        <h1>
          My showcase of creative detours because{" "}
          <em>side quests &gt; main storyline</em>
        </h1>
        <div className={s.say}>
          <p>
            This is where my curiosity turns into side projects that let me
            explore new tools, technologies, and creative rabbit holes -
            somewhere between inspiration, experimentation, and avoiding sleep.
          </p>
        </div>
      </section>

      <section className={s.section} style={{ paddingTop: 32 }}>
        <div className={s.sideQuests}>
          {sideQuests.map(({ title, href, image, alt, meta, description }) => (
            <a key={title} href={href} target="_blank" rel="noopener noreferrer" className={s.sideQuest}>
              <span className={s.picture}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={image} alt={alt} />
              </span>
              <span className={s.meta}>{meta}</span>
              <h2>
                {title} <ArrowUpRight />
              </h2>
              <p>{description}</p>
            </a>
          ))}
        </div>
      </section>
    </SitePage>
  );
}
