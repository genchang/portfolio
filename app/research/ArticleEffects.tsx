"use client";

import { useEffect } from "react";

const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Brings an article's static HTML to life: the side panel follows the reader,
// diagrams animate as they come into view, and the flagship's workflow diagram
// switches between requests.
export default function ArticleEffects({ scope }: { scope: string }) {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(`.${scope}`);
    if (!root) return;
    const cleanups = [followSections(root), playOnView(root), workflowDiagram(root)];
    return () => cleanups.forEach((stop) => stop?.());
  }, [scope]);

  return null;
}

function followSections(root: HTMLElement) {
  const nav = root.querySelector<HTMLElement>(".side nav");
  const bar = root.querySelector<HTMLElement>(".top");
  if (!nav) return;

  const links = [...nav.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')];
  const sectionOf = (link: HTMLAnchorElement) => document.getElementById(link.hash.slice(1));
  const barHeight = () => bar?.offsetHeight ?? 0;
  const page = document.documentElement;
  // A tapped link stays lit until the reader scrolls for themselves.
  let held: HTMLAnchorElement | null = null;

  const mark = (current: HTMLAnchorElement | undefined) =>
    links.forEach((link) => {
      if (link === current) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });

  const onScroll = () => {
    if (held) return mark(held);
    const line = barHeight() + (window.innerHeight - barHeight()) * 0.3;
    let current = links[0];
    links.forEach((link) => {
      const section = sectionOf(link);
      if (section && section.getBoundingClientRect().top <= line) current = link;
    });
    if (window.scrollY + window.innerHeight >= page.scrollHeight - 4) current = links[links.length - 1];
    mark(current);
  };

  const onClick = (e: MouseEvent) => {
    const link = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
    const section = link && sectionOf(link);
    if (!section || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    held = link;
    mark(link);
    window.scrollTo({
      top: window.scrollY + section.getBoundingClientRect().top - barHeight(),
      behavior: calm() ? "auto" : "smooth",
    });
    history.replaceState(null, "", link.hash);
    section.setAttribute("tabindex", "-1");
    section.style.outline = "none";
    section.focus({ preventScroll: true });
  };

  const letGo = () => {
    held = null;
  };
  const byHand = ["wheel", "touchmove", "keydown", "pointerdown"];

  onScroll();
  nav.addEventListener("click", onClick);
  window.addEventListener("scroll", onScroll, { passive: true });
  byHand.forEach((type) => document.addEventListener(type, letGo, { capture: true, passive: true }));
  return () => {
    nav.removeEventListener("click", onClick);
    window.removeEventListener("scroll", onScroll);
    byHand.forEach((type) => document.removeEventListener(type, letGo, { capture: true }));
  };
}

function playOnView(root: HTMLElement) {
  if (calm()) return;
  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.intersectionRatio < 0.6 && e.intersectionRect.height < window.innerHeight * 0.4) return;
        (e.target as HTMLElement).dataset.fx = "play";
        observer.unobserve(e.target);
      }),
    { threshold: [0, 0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.5, 0.6] },
  );
  root.querySelectorAll<HTMLElement>("[data-fx]").forEach((el) => {
    el.dataset.fx = "wait";
    observer.observe(el);
  });
  return () => observer.disconnect();
}

function workflowDiagram(root: HTMLElement) {
  const requests = [...root.querySelectorAll<HTMLElement>("[data-arch]")];
  const figma = root.querySelector<HTMLElement>("[data-toggle-fig]");
  if (!figma) return;

  const state = { arch: "2", fig: false };
  const update = () => {
    requests.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.arch === state.arch)));
    figma.setAttribute("aria-checked", String(state.fig));
    root.querySelectorAll<HTMLElement>("[data-when]").forEach((el) => {
      const when = el.dataset.when;
      el.toggleAttribute("data-off", when === "fig" ? !state.fig : when !== `a${state.arch}`);
    });
  };
  const onClick = (e: MouseEvent) => {
    const button = (e.target as Element).closest<HTMLElement>("[data-arch], [data-toggle-fig]");
    if (!button) return;
    if (button === figma) state.fig = !state.fig;
    else state.arch = button.dataset.arch ?? state.arch;
    update();
  };

  update();
  root.addEventListener("click", onClick);
  return () => root.removeEventListener("click", onClick);
}
