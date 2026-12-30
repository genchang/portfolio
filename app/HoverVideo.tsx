"use client";

import { useEffect, useRef } from "react";

const PHONE = "(max-width: 767px)";
const CALM = "(prefers-reduced-motion: reduce)";

// A still picture with its animation on top. The animation plays while the
// pointer is over the surrounding link; on phones, or with `autoPlay`, it
// plays by itself. It fades in only once it runs, so the still is always there.
export default function HoverVideo({
  src,
  poster,
  alt,
  autoPlay = false,
}: {
  src: string;
  poster: string;
  alt: string;
  autoPlay?: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const card = video.closest("a") ?? video;
    const phone = window.matchMedia(PHONE);
    const playsAlone = () => autoPlay || phone.matches;

    const play = () => {
      video.muted = true;
      video
        .play()
        .then(() => {
          video.style.opacity = "1";
        })
        .catch(() => {});
    };
    const rest = () => {
      if (!playsAlone()) video.pause();
    };
    const start = () => {
      if (playsAlone() && !window.matchMedia(CALM).matches) play();
      else video.pause();
    };

    start();
    card.addEventListener("mouseenter", play);
    card.addEventListener("mouseleave", rest);
    phone.addEventListener("change", start);
    return () => {
      card.removeEventListener("mouseenter", play);
      card.removeEventListener("mouseleave", rest);
      phone.removeEventListener("change", start);
    };
  }, [autoPlay]);

  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={poster} alt={alt} />
      <video
        ref={videoRef}
        src={src}
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
        style={{ opacity: 0 }}
      />
    </>
  );
}
