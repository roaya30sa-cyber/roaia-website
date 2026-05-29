import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  // Static HTML export → deployed to Cloudflare Pages (global CDN, no server).
  output: "export",
  turbopack: {
    // Pin the workspace root to this project (multiple lockfiles exist on the machine)
    root: path.resolve(__dirname),
  },
  images: {
    // Cloudflare Pages serves static assets with no Next.js image optimizer,
    // so images are delivered as-is (Unsplash URLs already carry sizing params).
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "plus.unsplash.com" },
    ],
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
