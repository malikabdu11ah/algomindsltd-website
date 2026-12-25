import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/content/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_CONFIG.legalName} — Shopify Plus Engineering & AI Studio`,
    short_name: "Algominds",
    description:
      "Shopify Plus engineering, CRO, AI business intelligence, custom applications, and zero-SEO-loss migrations across the UK and Islamabad.",
    start_url: "/",
    display: "standalone",
    background_color: "#F8FBFF",
    theme_color: "#0A3395",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/images/brand/algominds-official-logo.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
