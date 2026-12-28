export * from "./types";
export * from "./site";
export * from "./services";
export * from "./apps";
export * from "./verticals";
export * from "./case-studies";
export * from "./markets";
export * from "./blog";
export * from "./reviews";
export * from "./careers";

import { SERVICES } from "./services";
import { SHOPIFY_APPS } from "./apps";
import { VERTICAL_HUBS } from "./verticals";
import { CASE_STUDIES } from "./case-studies";
import { MARKET_CITIES } from "./markets";
import { BLOG_POSTS } from "./blog";
import { CAREER_ROLES } from "./careers";

export interface SearchDocument {
  id: string;
  kind: "Service" | "Case Study" | "App" | "Vertical" | "Article" | "Page";
  title: string;
  subtitle: string;
  href: string;
  priceLabel?: string;
  keywords: string;
}

export function getSearchIndex(): SearchDocument[] {
  const docs: SearchDocument[] = [
    {
      id: "page-pricing",
      kind: "Page",
      title: "Transparent Pricing (Fractional, Builds & Sprints)",
      subtitle: "$6k–$20k/mo Fractional · $15k–$100k+ Builds · $7.5k/wk Sprints",
      href: "/pages/pricing",
      keywords: "pricing cost retainer fractional build sprint rates budget",
    },
    {
      id: "page-ai",
      kind: "Page",
      title: "AI Enablement — Business Brain & Site Manager",
      subtitle: "Unified business memory, synthetic shoppers, and self-healing stores",
      href: "/pages/ai",
      keywords: "ai intelligence brain synthetic shopper self-healing simgym breathe",
    },
    {
      id: "page-contact",
      kind: "Page",
      title: "Start a Project / Contact Algominds",
      subtitle: "hello@algomindsltd.com · +44 7999 890118 · +92 300 7197859 · 30-min call",
      href: "/pages/contact",
      keywords: "contact book call meet inquiry quote qualification algominds sevenoaks islamabad",
    },
    {
      id: "page-partners",
      kind: "Page",
      title: "AlgoMinds Partner Program (Reseller, White-Label, Referral & Affiliate)",
      subtitle: "Sell, deliver under your brand, refer clients, or earn recurring Shopify app commissions",
      href: "/partners",
      keywords: "partners reseller white-label referral affiliate agency delivery margin",
    },
    {
      id: "page-partners-reseller",
      kind: "Page",
      title: "Reseller Partner Program",
      subtitle: "Territory margin, 12-month deal registration & pre-sales Shopify Plus architects",
      href: "/partners/reseller",
      keywords: "reseller partner territory margin deal registration",
    },
    {
      id: "page-partners-wl",
      kind: "Page",
      title: "White-Label Delivery Pods",
      subtitle: "Your NDA, your repos, invisible Shopify Plus engineering capacity",
      href: "/partners/white-label",
      keywords: "white label delivery nda agency outsourcing engineering pods",
    },
    {
      id: "page-partners-referral",
      kind: "Page",
      title: "Referral Partner Program",
      subtitle: "Introduce commerce brands with zero quotas and closed-deal fees",
      href: "/partners/referral",
      keywords: "referral partner finder fee intro commission",
    },
    {
      id: "page-partners-affiliate",
      kind: "Page",
      title: "Shopify App Affiliate Program",
      subtitle: "Recurring commission promoting B2B Onboarding, Wishlist Planner, Invoices & Bonde",
      href: "/partners/shopify-affiliate",
      keywords: "shopify app affiliate commission b2b wholesale wishlist bonde",
    },
    {
      id: "page-campus",
      kind: "Page",
      title: "Campus Ambassador Program",
      subtitle: "University student builder network across Pakistan & UK · Workshops, mentorship & internships",
      href: "/campus-ambassador",
      keywords: "campus ambassador university students internship workshop hackathon pakistan uk",
    },
    {
      id: "page-la",
      kind: "Page",
      title: "Algominds Shopify Plus Engineering Studio",
      subtitle: "Algominds Ltd (Co. 10384104) · Sevenoaks UK & F-7 Markaz Islamabad",
      href: "/pages/los-angeles-shopify-agency",
      keywords: "algominds uk sevenoaks islamabad emirates tower studio",
    },
    ...SERVICES.map((s) => ({
      id: `svc-${s.slug}`,
      kind: "Service" as const,
      title: s.title,
      subtitle: s.pricingSummary,
      href: s.route,
      priceLabel: s.catalogPriceLabel,
      keywords: `${s.shortTitle} ${s.tagline} ${s.description}`.toLowerCase(),
    })),
    ...SHOPIFY_APPS.map((a) => ({
      id: `app-${a.slug}`,
      kind: "App" as const,
      title: a.name,
      subtitle: `${a.rating} (${a.pricingBadge}) · ${a.tagline}`,
      href: a.route,
      priceLabel: a.pricingBadge,
      keywords: `${a.summary} ${a.features.join(" ")}`.toLowerCase(),
    })),
    ...VERTICAL_HUBS.map((v) => ({
      id: `vert-${v.slug}`,
      kind: "Vertical" as const,
      title: v.title,
      subtitle: v.homeSummary,
      href: v.route,
      keywords: `${v.shortLabel} ${v.heroSubhead}`.toLowerCase(),
    })),
    ...CASE_STUDIES.map((c) => ({
      id: `case-${c.slug}`,
      kind: "Case Study" as const,
      title: `${c.client}${c.tenureBadge ? ` (${c.tenureBadge})` : ""}`,
      subtitle: c.headline,
      href: c.route,
      keywords: `${c.vertical} ${c.deliverables.join(" ")} ${c.summary}`.toLowerCase(),
    })),
    ...BLOG_POSTS.map((b) => ({
      id: `blog-${b.slug}`,
      kind: "Article" as const,
      title: b.title,
      subtitle: `${b.date} · ${b.tags.join(", ")}`,
      href: b.route,
      keywords: `${b.excerpt} ${b.tags.join(" ")}`.toLowerCase(),
    })),
  ];

  return docs;
}

export const STATIC_ROUTES: string[] = Array.from(
  new Set([
    "/",
    "/pages/pricing",
    "/pages/ai",
    "/pages/contact",
    "/pages/reviews",
    "/pages/los-angeles-shopify-agency",
    "/pages/best-shopify-apps",
    "/pages/b2b-onboarding-wholesale",
    "/pages/b2b-wishlist-project-planner",
    "/pages/draft-order-invoices",
    "/pages/tile-paint-calculator",
    "/pages/accessibility-statement",
    "/pages/privacy-policy-draft-order-invoice-shop-app",
    "/pages/privacy-policy-b2b-wishlist-resource-project-planner-shop-application",
    "/pages/privacy-policy-bundle-goat-power-bundles-application",
    "/pages/privacy-policy-wholesale-goat-b2b-pricing-application",
    "/pages/aa-privacy-policy",
    "/pages/data-handling",
    "/policies/privacy-policy",
    "/collections/services",
    "/collections/all",
    "/blogs/work",
    "/blogs/shopify-application-development",
    "/blogs/shopify-application-development/health-supplements",
    "/blogs/shopify-experts",
    "/blogs/work/shopify-agency-for-b2b-wholesale-brands",
    "/blogs/work/stonsho-shopify-plus-website",
    "/blogs/work/johnny-fairways-shopify-build-case-study",
    "/blogs/work/conspire-agency-website",
    "/blogs/work/bramble-kids",
    "/blogs/work/cousins-fried-seafood",
    "/blogs/work/method-race-wheels",
    "/blogs/work/impact-canopy",
    "/blogs/work/plura-coffee",
    "/blogs/markets",
    "/blogs/shopify",
    "/blogs/careers",
    "/partners",
    "/partners/reseller",
    "/partners/white-label",
    "/partners/referral",
    "/partners/shopify-affiliate",
    "/campus-ambassador",
    ...SERVICES.map((s) => s.route),
    ...VERTICAL_HUBS.map((v) => v.route),
    ...CASE_STUDIES.map((c) => c.route),
    ...MARKET_CITIES.map((m) => m.route),
    ...BLOG_POSTS.map((b) => b.route),
    ...CAREER_ROLES.map((r) => r.route),
  ])
);
