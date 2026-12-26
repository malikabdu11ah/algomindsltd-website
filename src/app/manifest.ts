import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "AlgoMinds",
    short_name: "AlgoMinds",
    description:
      "AlgoMinds is a UK Shopify agency delivering custom Shopify Plus builds, migrations, CRO, custom apps, and AI agents.",
    start_url: "/",
    display: "standalone",
    background_color: "#F8FBFF",
    theme_color: "#06349A",
    icons: [
      {
        src: "/icon-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
