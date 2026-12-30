import type { Metadata } from "next";

// genchang.co.za redirects to www, so search engines are given the final address.
const SITE = "https://www.genchang.co.za";

// Without a slug, this describes the Research page itself.
export function articleMetadata({
  slug,
  title,
  description,
}: {
  slug?: string;
  title: string;
  description: string;
}): Metadata {
  const url = slug ? `${SITE}/research/${slug}` : `${SITE}/research`;
  const image = {
    url: `${SITE}/research/share.jpg`,
    width: 1200,
    height: 630,
    alt: "Design foundations leading to a screen, then to a checklist with one item flagged, looping back to the start",
  };
  return {
    title: `${title} | Gen Chang`,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: "Gen Chang", type: slug ? "article" : "website", images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
