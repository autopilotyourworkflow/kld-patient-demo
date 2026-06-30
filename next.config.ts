import type { NextConfig } from "next";

/**
 * Static export so the whole app ships as plain HTML/CSS/JS to Cloudflare Pages.
 * (Right tool for the job: this is a UI-only patient concept with mock data — no
 *  server runtime needed, so a static export deploys to Cloudflare with zero edge config.)
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
