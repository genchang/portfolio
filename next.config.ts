import type { NextConfig } from "next";

const nextConfig: NextConfig = process.env.STATIC_EXPORT
  ? {
      // `npm run build:static` writes a plain static site to /out, for hosts such as
      // Cloudflare Pages. Its redirects are in public/_redirects.
      output: "export",
    }
  : {
      // The normal `npm run build` for Vercel.
      async redirects() {
        return [{ source: "/ui-kits", destination: "/side-quests", permanent: true }];
      },
    };

export default nextConfig;
