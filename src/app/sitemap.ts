import type { MetadataRoute } from "next";
import { STATIC_ROUTES } from "@/content";
import { SITE_CONFIG } from "@/content/site";

function getPriority(route: string): number {
  if (route === "/") return 1.0;
  if (
    [
      "/pages/pricing",
      "/collections/services",
      "/pages/ai",
      "/pages/contact",
      "/pages/best-shopify-apps",
      "/blogs/work",
    ].includes(route)
  ) {
    return 0.95;
  }
  if (route.startsWith("/products/") || route.startsWith("/pages/b2b-") || route === "/pages/tile-paint-calculator" || route === "/pages/draft-order-invoices") {
    return 0.9;
  }
  if (route.startsWith("/blogs/work/") || route.startsWith("/blogs/shopify/")) {
    return 0.85;
  }
  if (route.startsWith("/blogs/markets") || route.startsWith("/blogs/careers")) {
    return 0.8;
  }
  if (route.includes("privacy-policy") || route.includes("accessibility-statement") || route.includes("data-handling")) {
    return 0.5;
  }
  return 0.75;
}

function getChangeFrequency(route: string): MetadataRoute.Sitemap[number]["changeFrequency"] {
  if (route === "/" || route === "/blogs/work" || route === "/blogs/shopify") return "weekly";
  if (route.includes("privacy-policy") || route.includes("data-handling")) return "yearly";
  return "monthly";
}

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return STATIC_ROUTES.map((route) => ({
    url: `${SITE_CONFIG.url}${route === "/" ? "" : route}`,
    lastModified: now,
    changeFrequency: getChangeFrequency(route),
    priority: getPriority(route),
  }));
}
