import fs from "node:fs";
import path from "node:path";
import type { MetadataRoute } from "next";
import {
  BLOG_POSTS,
  CAREER_ROLES,
  CASE_STUDIES,
  HERO_COLLAGE_CARDS,
  MARKET_CITIES,
  SERVICES,
  SHOPIFY_APPS,
  STATIC_ROUTES,
  VERTICAL_HUBS,
} from "@/content";
import { EXTRA_WORK_GRID_CARDS, LIVE_WORK_GRID_CARDS } from "@/content/live-media";
import { resolveOgImage } from "@/lib/seo";
import { DUPLICATE_REDIRECT_ROUTES, NOINDEX_LEGAL_ROUTES } from "@/lib/seo-meta";

const CANONICAL_BASE = "https://www.algomindsltd.com";

const MONTH_INDEX: Record<string, number> = {
  january: 0,
  february: 1,
  march: 2,
  april: 3,
  may: 4,
  june: 5,
  july: 6,
  august: 7,
  september: 8,
  october: 9,
  november: 10,
  december: 11,
};

function parseEditorialDate(raw: string, fallbackIso: string): Date {
  const match = /^([A-Za-z]+)\s+(\d{1,2}),\s*(\d{4})$/.exec(raw.trim());
  if (match) {
    const month = MONTH_INDEX[match[1].toLowerCase()];
    const day = Number(match[2]);
    const year = Number(match[3]);
    if (month !== undefined && day >= 1 && day <= 31 && year >= 2020) {
      return new Date(Date.UTC(year, month, day, 12, 0, 0));
    }
  }
  const parsed = Date.parse(raw);
  if (!Number.isNaN(parsed)) return new Date(parsed);
  return new Date(fallbackIso);
}

function isoDay(year: number, month: number, day: number, hour = 10): Date {
  return new Date(Date.UTC(year, month - 1, day, hour, 0, 0));
}

const BLOG_LASTMOD_BY_ROUTE = new Map<string, Date>(
  BLOG_POSTS.map((post) => [post.route, parseEditorialDate(post.date, "2026-10-01T12:00:00Z")])
);

const CURATED_ROUTE_DATES: Record<string, Date> = {
  "/": isoDay(2026, 12, 26, 9),
  "/collections/services": isoDay(2026, 12, 24, 11),
  "/collections/all": isoDay(2026, 12, 20, 14),
  "/pages/pricing": isoDay(2026, 12, 25, 10),
  "/pages/ai": isoDay(2026, 12, 23, 15),
  "/pages/contact": isoDay(2026, 12, 25, 16),
  "/pages/reviews": isoDay(2026, 12, 18, 12),
  "/pages/best-shopify-apps": isoDay(2026, 12, 15, 11),
  "/pages/los-angeles-shopify-agency": isoDay(2026, 12, 12, 10),
  "/pages/b2b-onboarding-wholesale": isoDay(2026, 11, 29, 13),
  "/pages/b2b-wishlist-project-planner": isoDay(2026, 11, 25, 13),
  "/pages/draft-order-invoices": isoDay(2026, 11, 21, 13),
  "/pages/tile-paint-calculator": isoDay(2026, 11, 17, 13),
  "/blogs/work": isoDay(2026, 12, 22, 12),
  "/blogs/shopify": isoDay(2026, 12, 18, 12),
  "/blogs/shopify-application-development": isoDay(2026, 12, 16, 14),
  "/blogs/careers": isoDay(2026, 12, 21, 9),
  "/blogs/markets": isoDay(2026, 12, 14, 11),
  "/partners": isoDay(2026, 12, 28, 12),
  "/partners/reseller": isoDay(2026, 12, 28, 11),
  "/partners/white-label": isoDay(2026, 12, 28, 10),
  "/partners/referral": isoDay(2026, 12, 28, 9),
  "/partners/shopify-affiliate": isoDay(2026, 12, 28, 8),
  "/campus-ambassador": isoDay(2026, 12, 28, 14),
};

function getLastModifiedForRoute(route: string): Date {
  if (CURATED_ROUTE_DATES[route]) return CURATED_ROUTE_DATES[route];
  const blogDate = BLOG_LASTMOD_BY_ROUTE.get(route);
  if (blogDate) return blogDate;

  const serviceIdx = SERVICES.findIndex((s) => s.route === route);
  if (serviceIdx >= 0) return isoDay(2026, 12, 22 - serviceIdx, 11);

  const careerIdx = CAREER_ROLES.findIndex((r) => r.route === route);
  if (careerIdx >= 0) return isoDay(2026, 12, 20 - careerIdx * 3, 10);

  const caseIdx = CASE_STUDIES.findIndex((c) => c.route === route);
  if (caseIdx >= 0) {
    const month = caseIdx < 20 ? 12 : 11;
    const day = caseIdx < 20 ? 22 - caseIdx : Math.max(1, 30 - (caseIdx - 20));
    return isoDay(2026, month, day, 12);
  }

  const verticalIdx = VERTICAL_HUBS.findIndex((v) => v.route === route);
  if (verticalIdx >= 0) return isoDay(2026, 11, Math.max(1, 28 - verticalIdx * 2), 14);

  const appIdx = SHOPIFY_APPS.findIndex((a) => `/blogs/shopify-application-development/${a.slug}` === route);
  if (appIdx >= 0) return isoDay(2026, 11, Math.max(1, 26 - appIdx * 4), 10);

  const marketIdx = MARKET_CITIES.findIndex((m) => m.route === route);
  if (marketIdx >= 0) {
    const month = marketIdx < 20 ? 11 : 10;
    const day = marketIdx < 20 ? 25 - marketIdx : Math.max(1, 28 - (marketIdx - 20));
    return isoDay(2026, month, day, 9);
  }

  return isoDay(2026, 11, 15, 10);
}

const PUBLIC_DIR = path.join(process.cwd(), "public");
const RASTER_EXT_RE = /\.(png|jpe?g|webp)$/i;

function filterValidPublicImages(paths: Array<string | undefined | null>): string[] {
  const unique = new Set<string>();
  for (const raw of paths) {
    if (!raw || !raw.startsWith("/")) continue;
    if (!RASTER_EXT_RE.test(raw)) continue;
    const fsPath = path.join(PUBLIC_DIR, raw.replace(/^\/+/, ""));
    if (fs.existsSync(fsPath)) {
      unique.add(`${CANONICAL_BASE}${raw}`);
    }
  }
  return Array.from(unique);
}

function getImagesForRoute(route: string): string[] {
  const candidates: Array<string | undefined | null> = [resolveOgImage(route)];

  if (route === "/") {
    candidates.push("/images/brand/algominds-official-logo.png");
    for (const card of HERO_COLLAGE_CARDS) {
      candidates.push(card.image, card.logo);
    }
  } else if (route === "/blogs/work") {
    for (const card of LIVE_WORK_GRID_CARDS) {
      candidates.push(card.backdropImage);
      if (card.revealType !== "video") candidates.push(card.revealSrc);
      if (card.revealPoster) candidates.push(card.revealPoster);
    }
  } else if (route === "/partners") {
    candidates.push(
      "/images/live/all/Screenshot_2026-01-06_at_3.09.50_PM.png",
      "/images/partners/b2b-onboarding-preview.png"
    );
  } else if (route === "/partners/shopify-affiliate") {
    candidates.push(
      "/images/partners/b2b-onboarding-preview.png",
      "/images/live/all/ca-app-wishlist-tour.jpg",
      "/images/live/all/ca-app-drafts-tour.jpg",
      "/images/mockups/bonde-complete-growth-engine-app-for-shopify-desktop.webp"
    );
  } else if (route === "/campus-ambassador") {
    candidates.push(
      "/images/live/work/portfolio-loop-poster.jpg",
      "/images/live/all/ca-apps-brand-hero-window.jpg",
      "/images/live/all/Screenshot_2026-01-06_at_3.09.50_PM.png"
    );
  } else {
    const study = CASE_STUDIES.find((c) => c.route === route);
    if (study) {
      candidates.push(study.image, study.desktopImage, study.mobileImage, study.hoverImage);
    }

    const workCard =
      LIVE_WORK_GRID_CARDS.find((w) => w.route === route) ||
      Object.values(EXTRA_WORK_GRID_CARDS).find((w) => w.route === route);
    if (workCard) {
      candidates.push(workCard.backdropImage);
      if (workCard.revealType !== "video") candidates.push(workCard.revealSrc);
      if (workCard.revealPoster) candidates.push(workCard.revealPoster);
    }
  }

  return filterValidPublicImages(candidates);
}

function getChangeFrequency(route: string): MetadataRoute.Sitemap[number]["changeFrequency"] {
  if (route === "/" || route === "/blogs/work" || route === "/blogs/shopify") return "weekly";
  if (
    route === "/collections/services" ||
    route === "/pages/pricing" ||
    route === "/pages/ai" ||
    route === "/partners" ||
    route === "/campus-ambassador" ||
    route === "/blogs/careers" ||
    route.startsWith("/blogs/careers/")
  ) {
    return "weekly";
  }
  return "monthly";
}

function getPriority(route: string): number {
  if (route === "/") return 1.0;
  if (
    route === "/collections/services" ||
    route === "/pages/pricing" ||
    route === "/pages/ai" ||
    route === "/pages/contact" ||
    route === "/partners" ||
    route === "/campus-ambassador" ||
    route === "/blogs/work"
  ) {
    return 0.9;
  }
  if (
    route.startsWith("/products/") ||
    route.startsWith("/partners/") ||
    route === "/pages/reviews" ||
    route === "/blogs/careers" ||
    route.startsWith("/blogs/careers/") ||
    route === "/blogs/shopify" ||
    route === "/blogs/shopify-application-development"
  ) {
    return 0.8;
  }
  if (route.startsWith("/blogs/markets/")) return 0.6;
  return 0.7;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const canonicalRoutes: string[] = [];
  const seen = new Set<string>();

  for (const route of STATIC_ROUTES) {
    if (NOINDEX_LEGAL_ROUTES.has(route)) continue;
    if (route in DUPLICATE_REDIRECT_ROUTES) continue;
    if (seen.has(route)) continue;
    seen.add(route);
    canonicalRoutes.push(route);
  }

  return canonicalRoutes.map((route) => {
    const images = getImagesForRoute(route);
    return {
      url: route === "/" ? `${CANONICAL_BASE}/` : `${CANONICAL_BASE}${route}`,
      lastModified: getLastModifiedForRoute(route),
      changeFrequency: getChangeFrequency(route),
      priority: getPriority(route),
      ...(images.length > 0 ? { images } : {}),
    };
  });
}
