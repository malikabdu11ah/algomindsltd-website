import { z } from "zod";
import { shopifyAppSchema, type ShopifyAppItem } from "./types";

const RAW_APPS: ShopifyAppItem[] = [
  {
    index: "01",
    slug: "b2b-onboarding-wholesale",
    route: "/pages/b2b-onboarding-wholesale",
    name: "B2B Onboarding & Wholesale",
    tagline: "Turn trade applications into approved Shopify B2B companies without spreadsheet chaos.",
    rating: "5.0 ★",
    reviewCount: 3,
    pricingBadge: "$29–$79/mo",
    pricingDetail: "Free development store testing · Production plans $29 to $79/mo with zero per-order fees.",
    tourDuration: "1:32",
    summary:
      "Designers, contractors, dealers, and practitioners apply on your storefront with resale certificates attached. One admin click approves them into native Shopify B2B Companies, Locations, Net Terms, and Catalog price tiers.",
    features: [
      "Branded theme-embedded trade application form with resale certificate PDF upload",
      "One-click approval auto-provisions Shopify Plus B2B Company, Contact, Location & Catalog",
      "Supports tiered wholesale catalogs (Gold / Trade / Dealer) and Net-30 terms",
      "Encrypted document storage on Cloudflare & Vercel infrastructure",
    ],
    workflows: [
      "Trade buyer submits company details & resale certificate at /pages/trade-program",
      "Wholesale manager reviews PDF inside Shopify Admin Polaris queue",
      "Single click assigns Gold Tier Catalog + Net 30 and emails buyer portal access",
    ],
    faqs: [
      {
        question: "Does B2B Onboarding & Wholesale require Shopify Plus?",
        answer:
          "It unlocks native Shopify Companies, Catalogs, and Payment Terms on Shopify Plus, and also supports customer-tag wholesale pricing workflows on standard Shopify plans.",
      },
      {
        question: "Are uploaded resale certificates stored securely?",
        answer:
          "Yes—uploaded certificates are stored in encrypted object storage via Vercel & Cloudflare with strict access controls and merchant-only retrieval.",
      },
    ],
    appStoreUrl: "https://apps.shopify.com/",
  },
  {
    index: "02",
    slug: "b2b-wishlist-project-planner",
    route: "/pages/b2b-wishlist-project-planner",
    name: "B2B Wishlist Project Planner",
    tagline: "Trade buyers save products by job, organize by room, and export branded PDF quotes.",
    rating: "5.0 ★",
    reviewCount: 1,
    pricingBadge: "$29–$99/mo",
    pricingDetail: "Starts at $29/mo for growing brands; $99/mo unlimited trade projects and team sharing.",
    tourDuration: "1:28",
    summary:
      "Built originally for interior designers and architects shopping Zia Tile and BSD Haus. Instead of losing 20 browser tabs, buyers group tiles, paint, and fixtures into named projects with room subgroups, add notes, and share or convert straight to cart or draft invoice.",
    features: [
      "Unlimited named Projects (e.g., Hillside Residence) with Room sub-boards (Kitchen, Bath)",
      "One-click Add to Project directly from collection cards and PDP buy boxes",
      "Instant shareable client spec sheet & branded PDF quote preview",
      "Seamless handoff to Draft Order Invoices & Quotes for approval",
    ],
    workflows: [
      "Interior designer selects Pale Calcite Zellige and clicks 'Add to Project'",
      "Creates or picks 'Hillside Residence -> Kitchen' with exact calculated box counts",
      "Exports a client-ready PDF spec sheet or converts the entire room list to a Draft Order",
    ],
    faqs: [
      {
        question: "Can D2C homeowners also use the Project Planner?",
        answer:
          "Yes—both registered B2B trade accounts and guest renovators can organize rooms and bookmark finishes, dramatically increasing multi-room average order value.",
      },
      {
        question: "Does it integrate with the Tile & Paint Calculator?",
        answer:
          "Yes—calculated box or gallon quantities from the buy box transfer directly into the saved Project room item with full square-footage notes.",
      },
    ],
    appStoreUrl: "https://apps.shopify.com/",
  },
  {
    index: "03",
    slug: "draft-order-invoices",
    route: "/pages/draft-order-invoices",
    name: "Draft Order Invoices & Quotes",
    tagline: "Customer-ready quotes, PO numbers, Net-30 terms, and branded PDF invoices inside Shopify.",
    rating: "5.0 ★",
    reviewCount: 4,
    pricingBadge: "$29–$79/mo",
    pricingDetail: "Transparent $29 to $79/mo plans; built natively on Shopify Draft Orders.",
    tourDuration: "1:31",
    summary:
      "Turns messy Shopify Admin draft orders into clean, printable, and email-ready commercial quotes. Supports LTL liftgate freight line items, PO reference capture, tax-exempt trade verification, and one-click invoice checkout.",
    features: [
      "Clean white-label PDF quote & invoice generation for commercial buyers",
      "Custom freight, crating, Net-30 payment instructions & Purchase Order fields",
      "Online quote approval link converts directly into a paid Shopify order",
      "Built for high-ticket tile, industrial alloy, and commercial fixture teams",
    ],
    workflows: [
      "Sales rep or customer Wishlist triggers a Shopify Draft Order",
      "App generates a branded PDF quote with PO# and LTL freight terms",
      "Buyer reviews, approves, and settles via credit card, ACH, or Net-30 invoice",
    ],
    faqs: [
      {
        question: "Can customers pay an invoice via ACH or check under Net-30?",
        answer:
          "Yes—invoices support online card/ACH settlement as well as offline PO approval tracking synchronized with your Shopify Draft Order status.",
      },
    ],
    appStoreUrl: "https://apps.shopify.com/",
  },
  {
    index: "04",
    slug: "tile-paint-calculator",
    route: "/pages/tile-paint-calculator",
    name: "Tile & Paint Calculator",
    tagline: "Customers enter room square footage and buy the exact boxes or gallons — overage included.",
    rating: "5.0 ★",
    reviewCount: 2,
    pricingBadge: "Free",
    pricingDetail: "100% Free on Shopify App Store (Released Dec 2026) — includes free 24h theme configuration by Algominds.",
    tourDuration: "4:00",
    summary:
      "Customers don't want to do box-coverage math for 2.3 sq ft/box zellige tiles or two-coat paint coverage. Our free app embeds directly in your Shopify Buy Box across 8 coverage verticals, cutting short-orders and costly LTL returns.",
    features: [
      "Supports 8 verticals: Tile, Paint, Flooring, Wallpaper, Decking, Turf, Mulch & Fencing",
      "Bidirectional calculation: enter Sq Ft -> auto-ceil Boxes, or adjust Boxes -> see Sq Ft",
      "Configurable waste/overage presets (0%, 10%, 15% default, 20%) + two-coat paint logic",
      "Dedicated Order Sample allowance button + direct B2B Wishlist integration",
    ],
    workflows: [
      "Shopper enters 24 sq ft with default 15% cuts & breakage overage",
      "Calculator outputs: 12 boxes will cover 27.6 sq ft (120 tiles) · Total $1,152.00",
      "Single Add Order click sends the exact 12-box line item to Shopify Cart",
    ],
    faqs: [
      {
        question: "Is the Tile & Paint Calculator truly free?",
        answer:
          "Yes—Algominds released it free to the Shopify ecosystem in December 2026, and our team even assists with initial theme embed styling within 24 hours on request.",
      },
      {
        question: "Can it handle different sq-ft-per-box values per variant?",
        answer:
          "Yes—each product or variant reads its exact metafield coverage unit, piece count per box, sample price, and recommended overage percentage.",
      },
    ],
    appStoreUrl: "https://apps.shopify.com/",
  },
  {
    index: "05",
    slug: "bonde",
    route: "/blogs/shopify-application-development/bonde-complete-growth-engine-app-for-shopify",
    name: "Bonde Subscriptions & Bundles",
    tagline: "Best-in-class Shopify subscriptions, bundles & build-a-box with zero transaction fees.",
    rating: "5.0 ★",
    reviewCount: 4,
    pricingBadge: "$0 Fee / Growth Engine",
    pricingDetail: "Zero extra percentage transaction fees — replaces fragmented subscription, bundle, and upsell apps.",
    summary:
      "Built natively on Shopify Subscription Contracts and Cart Transforms for brands like Tillamook Country Smoker and BodyBio. Combines two-click recurring regimens, Mix-and-Match Build-A-Box, and a sleek self-serve customer portal without charging a GMV tax.",
    features: [
      "Zero extra transaction fees on subscription orders",
      "Mix-and-Match Build-A-Box & tiered quantity discounts built natively",
      "One-click flavor swaps, skip, pause, and frequency changes in customer portal",
      "Direct Klaviyo event webhooks and Mixpanel retention cohort analytics",
    ],
    workflows: [
      "Customer builds a 6-pack Craft Jerky bundle inside PDP Build-A-Box",
      "Chooses Subscribe & Save 15% with two-click native Shopify Checkout",
      "Self-manages swaps or frequency in mobile portal without contacting support",
    ],
    faqs: [
      {
        question: "Why switch to Bonde from legacy subscription apps?",
        answer:
          "Legacy subscription apps often charge 1%–1.25%+ per transaction while fragmenting bundle scripts. Bonde runs cleanly on native Shopify Contracts with flat predictable SaaS economics and faster theme performance.",
      },
    ],
    appStoreUrl: "https://www.getbonde.com/",
  },
];

export const SHOPIFY_APPS: ShopifyAppItem[] = z.array(shopifyAppSchema).parse(RAW_APPS);

export function getAppBySlug(slug: string): ShopifyAppItem | undefined {
  return SHOPIFY_APPS.find((a) => a.slug === slug);
}
