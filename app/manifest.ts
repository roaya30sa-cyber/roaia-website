import type { MetadataRoute } from "next";

// Emit a static web app manifest at build time (required for `output: export`).
export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Roaia Business Solutions",
    short_name: "Roaia",
    description:
      "Strategic partner for government tenders, finance & investment, ISO certification, digital transformation and consulting across Saudi Arabia and Egypt.",
    start_url: "/ar",
    scope: "/",
    display: "standalone",
    background_color: "#f8fafc",
    theme_color: "#0a1428",
    lang: "ar",
    dir: "rtl",
    categories: ["business", "consulting", "finance"],
    icons: [
      { src: "/icon", sizes: "64x64", type: "image/png", purpose: "any" },
      { src: "/brand/logo.png", sizes: "1024x540", type: "image/png", purpose: "any" },
    ],
  };
}
