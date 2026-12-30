import Link from "next/link";
import SitePage from "../SitePage";
import s from "../site.module.css";

export default function About() {
  return (
    <SitePage current="/about">
      <section className={s.about}>
        <div>
          <h1>
            I am a designer, hobbyist, and <em>full-time dog mom</em>
          </h1>
          <div className={s.bio}>
            <p>
              I&apos;m a UX/UI designer who loves solving problems through
              thoughtful, playful design - whether that&apos;s crafting
              end-to-end product flows, refining and building design systems
              from scratch, or accidentally turning tiny ideas into fully
              functional side projects. Lately I&apos;ve been vibe coding my way
              through app concepts, experimenting with 3D printing, and
              hyperfixating on new hobbies and crafts.
            </p>
            <p>
              I also make AI-ready starter design systems, which you can find
              under <Link href="/side-quests">Side quests</Link>.
            </p>
            <p>
              Outside of design, you&apos;ll usually find me gaming, online
              shopping, failing at{" "}
              <a href="https://www.tiktok.com/@genchang_apps" target="_blank" rel="noopener noreferrer">
                content creation
              </a>
              , or being emotionally manipulated by my yorkie, Chewie.
            </p>
            <p>
              Want to collaborate, hire me, or exchange niche hobby
              recommendations?
              <br />
              Say hello via{" "}
              <a href="mailto:hello@genchang.co.za" target="_blank" rel="noopener noreferrer">
                email
              </a>
              .
            </p>
          </div>
        </div>
        <div className={s.photo}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/about.webp" alt="Gen Chang" />
        </div>
      </section>
    </SitePage>
  );
}
