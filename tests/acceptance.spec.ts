import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
import {
  TILE_SKU,
  calculateTileFromArea,
  calculateTileFromBoxes,
  calculatePaintOrder,
} from "../src/lib/calculator";
import { contactFormSchema, normalizeStoreDomain } from "../src/lib/contact-schema";
import {
  SERVICES,
  SHOPIFY_APPS,
  VERTICAL_HUBS,
  CASE_STUDIES,
  MARKET_CITIES,
  BLOG_POSTS,
  REVIEWS,
  CAREER_ROLES,
  HERO_COLLAGE_CARDS,
  STATIC_ROUTES,
} from "../src/content";

describe("Tile & Paint Calculator Math", () => {
  it("computes exact verified baseline: 24 sq ft + 15% overage = 12 boxes, 27.6 sq ft, 120 tiles, $1,152.00", () => {
    const res = calculateTileFromArea(24, 15);
    expect(res.boxes).toBe(12);
    expect(res.coveredSqFt).toBe(27.6);
    expect(res.tilesCount).toBe(120);
    expect(res.totalUsd).toBe(1152);
    expect(res.summaryText).toBe("12 boxes will cover 27.6 sq ft (120 tiles) · Total $1,152.00");
  });

  it("enforces at least 1 box on minimal input and handles reverse box-to-sqft conversion", () => {
    expect(calculateTileFromArea(0.1, 0).boxes).toBe(1);
    const reverse = calculateTileFromBoxes(12, 15);
    expect(reverse.coveredSqFt).toBe(27.6);
    expect(reverse.tilesCount).toBe(120);
    expect(reverse.totalUsd).toBe(1152);
    expect(reverse.boxes).toBe(12);
    expect(TILE_SKU.sqFtPerBox).toBe(2.3);
  });

  it("computes two-coat Paint order accurately (2 Gallons = 350 ft2 · $148.00)", () => {
    const paint = calculatePaintOrder({ quart: 0, gallon: 2, fiveGallon: 0 });
    expect(paint.totalCoverageSqFt).toBe(350);
    expect(paint.totalUsd).toBe(148);
  });
});

describe("Contact Form Validation & Store URL Reviewer", () => {
  it("normalizes store domains into clean https URLs and rejects invalid input", () => {
    expect(normalizeStoreDomain("example-brand.com")).toBe("https://example-brand.com");
    expect(normalizeStoreDomain("https://ziatile.com/pages/trade")).toBe(
      "https://ziatile.com/pages/trade"
    );
    expect(normalizeStoreDomain("   ")).toBeNull();
    expect(normalizeStoreDomain("invalid domain with spaces")).toBeNull();
  });

  it("validates complete 8-field Conspire inquiry payload and blocks honeypot bots", () => {
    const valid = {
      fullName: "Jordan Lee",
      workEmail: "jordan@ziatile.com",
      storeUrl: "https://ziatile.com",
      lookingFor: "An ongoing senior team (fractional)",
      annualRevenue: "$10M to $50M",
      projectBudget: "$40K+",
      paidMediaSpend: "$50K to $150K/month",
      currentPlatform: "Shopify Plus",
      timeline: "This quarter",
      erpSystem: "NetSuite",
      hearAboutUs: "AI assistant (ChatGPT, Claude, Perplexity)",
      problemSummary: "We want to scale our B2B portal and LTL checkout rules.",
      companyWebsiteBotTrap: "",
    };

    expect(contactFormSchema.safeParse(valid).success).toBe(true);
    expect(
      contactFormSchema.safeParse({ ...valid, companyWebsiteBotTrap: "spam" }).success
    ).toBe(false);
    expect(contactFormSchema.safeParse({ ...valid, workEmail: "bad-email" }).success).toBe(false);
  });
});

describe("Route Architecture, Content Completeness & Local SVG Assets", () => {
  it("exports all 10 route families and >65 unique routes without duplicates", () => {
    expect(SERVICES.length).toBe(5);
    expect(SHOPIFY_APPS.length).toBe(5);
    expect(VERTICAL_HUBS.length).toBe(5);
    expect(CASE_STUDIES.length).toBe(21);
    expect(MARKET_CITIES.length).toBe(25);
    expect(BLOG_POSTS.length).toBeGreaterThanOrEqual(12);
    expect(REVIEWS.length).toBeGreaterThanOrEqual(6);
    expect(CAREER_ROLES.length).toBeGreaterThanOrEqual(3);
    expect(STATIC_ROUTES.length).toBeGreaterThan(65);
    expect(new Set(STATIC_ROUTES).size).toBe(STATIC_ROUTES.length);
  });

  it("verifies every local image asset referenced across mockups and case studies exists on disk", () => {
    const publicDir = path.resolve(process.cwd(), "public");
    const refs = [
      "/images/brand/conspire-wordmark-black.svg",
      "/images/brand/conspire-wordmark-white.svg",
      "/images/brand/shopify-premier-partner.svg",
      "/images/apps/onboarding.svg",
      "/images/apps/wishlist.svg",
      "/images/apps/draft-orders.svg",
      "/images/apps/tile-paint-calculator.svg",
      "/images/og-conspire.svg",
      ...HERO_COLLAGE_CARDS.map((c) => c.image),
      ...CASE_STUDIES.map((c) => c.image),
      ...CASE_STUDIES.map((c) => c.hoverImage).filter(Boolean) as string[],
    ];

    for (const relPath of refs) {
      const fullPath = path.join(publicDir, relPath.replace(/^\//, ""));
      expect(fs.existsSync(fullPath), `Missing public asset: ${relPath}`).toBe(true);
    }
  });
});
