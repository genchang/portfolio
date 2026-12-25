import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // `npm run build:static` writes a plain static site to /out, for hosts such as
  // Cloudflare Pages. The normal `npm run build` for Vercel is unaffected.
  output: process.env.STATIC_EXPORT ? "export" : undefined,
};

export default nextConfig;
