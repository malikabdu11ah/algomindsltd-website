import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/content/site";

export default function robots(): MetadataRoute.Robots {
  const allowPaths = [
    "/",
    "/favicon.ico",
    "/icon-48x48.png",
    "/icon-96x96.png",
    "/icon-192x192.png",
    "/icon-512x512.png",
    "/apple-touch-icon.png",
    "/manifest.webmanifest",
    "/og/",
    "/llms.txt",
  ];
  const disallowPaths = ["/api/", "/_next/static/development/"];

  return {
    rules: [
      {
        userAgent: "*",
        allow: allowPaths,
        disallow: disallowPaths,
      },
      {
        userAgent: [
          "Googlebot",
          "Googlebot-Image",
          "Bingbot",
          "GPTBot",
          "ClaudeBot",
          "PerplexityBot",
          "OAI-SearchBot",
          "ChatGPT-User",
          "Applebot-Extended",
          "Google-Extended",
        ],
        allow: allowPaths,
        disallow: disallowPaths,
      },
    ],
    sitemap: `${SITE_CONFIG.url}/sitemap.xml`,
    host: SITE_CONFIG.url,
  };
}
