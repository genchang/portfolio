import type { Metadata } from "next";

// genchang.co.za redirects to www, so search engines are given the final address.
const SITE = "https://www.genchang.co.za";

// The picture shown when a link is shared
const STUDY_SHARE = {
  file: "share.jpg",
  alt: "Design foundations leading to a screen, then to a checklist with one item flagged, looping back to the start",
};

// Without a slug, this describes the Research page itself.
export function articleMetadata({
  slug,
  title,
  description,
  share = STUDY_SHARE,
}: {
  slug?: string;
  title: string;
  description: string;
  share?: { file: string; alt: string };
}): Metadata {
  const url = slug ? `${SITE}/research/${slug}` : `${SITE}/research`;
  const image = {
    url: `${SITE}/research/${share.file}`,
    width: 1200,
    height: 630,
    alt: share.alt,
  };
  return {
    title: `${title} | Gen Chang`,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: "Gen Chang", type: slug ? "article" : "website", images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
