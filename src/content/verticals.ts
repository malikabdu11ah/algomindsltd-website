import { z } from "zod";
import { verticalHubSchema, type VerticalHubItem } from "./types";

const RAW_VERTICAL_HUBS: VerticalHubItem[] = [
  {
    slug: "shopify-websites-for-tile-paint-brands",
    route: "/blogs/work/shopify-websites-for-tile-paint-brands",
    title: "Shopify Websites for Tile & Paint Brands",
    shortLabel: "Tile & Paint Brands",
    eyebrow: "Tile, paint and home renovation",
    heroHeadline: "Shopify Websites for Tile & Paint Brands",
    heroSubhead:
      "For established tile, paint and home renovation brands: the senior Shopify team behind the trade programs, calculators, samples and freight at Zia Tile, BSD Haus and Portola Paints, so your Shopify store sells the way tile and paint are bought.",
    homeSummary:
      "Trade programs, coverage calculators, sample allowance workflows and LTL freight engineered for showroom-grade tile and architectural paint brands.",
    hasTileCalculator: true,
    domainPillars: [
      {
        title: "The Trade Program (B2B Onboarding)",
        detail:
          "Interior designers, builders, contractors, and dealers apply online with a resale certificate, receive single-click Gold-tier pricing approval, and order with Net-30 terms without waiting on emailed price sheets.",
      },
      {
        title: "The Calculator (Area In, Boxes/Gallons Out)",
        detail:
          "Customers enter room square footage and recommended overage (default 15% for cuts and breakage) or paint coats. The buy box returns exact boxes, pieces, or gallons so short orders and partial pallet returns plummet.",
      },
      {
        title: "Sample Ordering & Allowances",
        detail:
          "Swatch and sample pot purchases ($6–$8) are frictionless on the PDP and credit seamlessly when designers return to place full pallet orders.",
      },
      {
        title: "Arrival Estimates, LTL Freight & Warehouse Pickup",
        detail:
          "Accurate transit lead times before checkout, liftgate/curbside LTL carrier logic based on pallet weight, and regional will-call warehouse pickup options.",
      },
    ],
    featuredCaseSlugs: ["zia-tile", "bsd-haus", "portola-paints"],
    faqs: [
      {
        question: "How do you prevent customers from under-ordering tile or paint?",
        answer:
          "By embedding a bidirectional square-footage calculator directly inside the Product Buy Box. Entering 24 sq ft with our default 15% cuts-and-breakage rule automatically rounds up to the exact box count (12 boxes / 27.6 sq ft) before checkout.",
      },
      {
        question: "Can Shopify Plus handle heavy LTL pallet freight and trade discounts simultaneously?",
        answer:
          "Yes—we pair native Shopify Plus B2B Catalogs and Net-30 payment terms with custom shipping Functions and Draft Order Invoices so trade buyers and D2C homeowners both see accurate freight and delivery dates.",
      },
    ],
  },
  {
    slug: "supplement-health-product-shopify-websites",
    route: "/blogs/work/supplement-health-product-shopify-websites",
    title: "Shopify Agency for Supplement & Health Brands",
    shortLabel: "Health & Supplements",
    eyebrow: "Health, supplements and cellular longevity",
    heroHeadline: "Shopify Websites Built for Health & Supplement Brands",
    heroSubhead:
      "We partner with practitioner-backed health brands like BodyBio, Nature's Answer, and Omre to balance clinical authority, two-layer compliance architecture, and high-retention subscription conversion.",
    homeSummary:
      "Two-layer supplement compliance hierarchy, large catalog discovery quizzes, and frictionless subscription regimens for D2C and practitioner portals.",
    domainPillars: [
      {
        title: "2-Layer Compliance & Editorial Trust",
        detail:
          "Clean separation of FDA-conscious Supplement Facts, clinical citations, and structure/function claims alongside conversion-focused educational copy.",
      },
      {
        title: "Two-Click Subscription & Regimen UX",
        detail:
          "Zero-friction Subscribe & Save buy boxes, multi-month regimen bundles (+27% CVR / +$15 AOV on Omre), and self-serve portal swaps powered by native contracts / Bonde.",
      },
      {
        title: "Guided Quizzes for 600+ SKU Catalogs",
        detail:
          "Help first-time buyers navigate complex herbal extracts, probiotics, and micronutrients in under 45 seconds without decision fatigue.",
      },
      {
        title: "Dual D2C + Practitioner Wholesale Portals",
        detail:
          "Single Shopify Plus backend serving retail consumers at full margin and licensed clinicians or clinics at tiered practitioner pricing.",
      },
    ],
    featuredCaseSlugs: [
      "bodybio",
      "natures-answer-woocommerce-migration-to-shopify-plus-website",
      "omre-shopify-website-cro",
    ],
    faqs: [
      {
        question: "How does Algominds lift subscription opt-in without aggressive dark patterns?",
        answer:
          "Through clear per-serving math, multi-month delivery cadences aligned to real capsule count (30/60/90 days), transparent skip/swap previews in the buy box, and fast regimen comparison.",
      },
      {
        question: "Can you migrate a 600+ SKU WooCommerce supplement brand without hurting SEO?",
        answer:
          "Yes—we migrated Nature's Answer off WooCommerce onto Shopify Plus with 100% URL redirect integrity, structured schema for health products, and instant faceted collection speed.",
      },
    ],
  },
  {
    slug: "shopify-agency-for-cpg-and-food-brands",
    route: "/blogs/work/shopify-agency-for-cpg-and-food-brands",
    title: "Shopify Agency for CPG & Food Brands",
    shortLabel: "Food & CPG",
    eyebrow: "CPG food, beverage and cold-chain",
    heroHeadline: "Shopify Websites Built for High-Velocity Food & CPG Brands",
    heroSubhead:
      "From Tillamook Country Smoker's mix-and-match craft jerky bundles to Cherrystone Aqua Farms' overnight perishable shellfish calendar, we build food stores tuned for repeat velocity and fulfillment accuracy.",
    homeSummary:
      "Perishable cold-chain carrier cutoff rules, custom mix-and-match build-a-box bundles, and retail/CPG multi-channel storefronts.",
    domainPillars: [
      {
        title: "Perishable Cold-Chain & Carrier Cutoffs",
        detail:
          "Dynamic dispatch calendars that enforce dry-ice transit windows, regional blackout days, and restaurant/consumer delivery date commitments.",
      },
      {
        title: "Mix-and-Match Build-A-Box & Bundles",
        detail:
          "Increase units per order by letting shoppers assemble 4-pack, 6-pack, or 12-pack flavor boxes seamlessly inside a single fast PDP drawer.",
      },
      {
        title: "Omnichannel & Retail Store Locators",
        detail:
          "Blend high-margin D2C subscription packs with retail grocery finders so national CPG brands never cannibalize retail velocity.",
      },
    ],
    featuredCaseSlugs: [
      "tillamook-country-smoker-jerky",
      "cherrystone-aqua-farms",
      "cousins-maine-lobster",
    ],
    faqs: [
      {
        question: "How does Shopify handle perishable transit restrictions across US zones?",
        answer:
          "We engineer custom Checkout UI Extensions and Shipping Functions that read destination ZIP transit days and cutoff times before displaying eligible delivery dates.",
      },
    ],
  },
  {
    slug: "franchise-web-design-for-food-brands",
    route: "/blogs/work/franchise-web-design-for-food-brands",
    title: "Franchise Web Design for Food Brands",
    shortLabel: "Food Franchises",
    eyebrow: "Multi-market food franchises & roving fleets",
    heroHeadline: "Franchise Web Design & Multi-Location Commerce on Shopify Plus",
    heroSubhead:
      "Engineered for multi-unit restaurant groups and mobile fleet franchises like Cousins Maine Lobster: unify local market schedules, menu localization, catering inquiries, and nationwide D2C shipping under one brand system.",
    homeSummary:
      "Real-time 60-market truck schedule sync, hyper-local ZIP search, catering lead routing, and national cold-chain CPG eCommerce in one platform.",
    domainPillars: [
      {
        title: "Real-Time 60-Market Truck & Unit Locators",
        detail:
          "Customers search by ZIP or city to see live 7-day roving truck stops, brick-and-mortar hours, and preorder links updated automatically from operations schedules.",
      },
      {
        title: "Franchise-Level Governance & Local Pages",
        detail:
          "Programmatic local SEO market pages across 60+ regions with centralized brand design tokens so every franchisee launches compliant pages in minutes.",
      },
      {
        title: "Unified National CPG + Local Ordering",
        detail:
          "Bridge local food fans directly into high-AOV nationwide overnight lobster roll kits and pantry merchandise without split domains.",
      },
    ],
    featuredCaseSlugs: ["cousins-maine-lobster", "last-island"],
    faqs: [
      {
        question: "How do you keep 60+ market truck calendars fast and accurate inside Shopify?",
        answer:
          "We pair edge-cached schedule feeds with lightweight ZIP lookup endpoints so local customers get sub-200ms 7-day stop results while franchisees manage shifts centrally.",
      },
    ],
  },
  {
    slug: "shopify-websites-for-automotive-brands",
    route: "/blogs/work/shopify-websites-for-automotive-brands",
    title: "Shopify Agency for Automotive Parts & Accessories",
    shortLabel: "Automotive Brands",
    eyebrow: "Automotive parts, fitment and wholesale dealers",
    heroHeadline: "Shopify Plus Websites for Automotive Parts & Accessories",
    heroSubhead:
      "Built for Method Race Wheels and Beverly Hills Motoring: massive catalog YMM (Year/Make/Model) fitment filtering, real-time warehouse ATP sync, and high-margin dealer wholesale portals.",
    homeSummary:
      "Sub-second Year/Make/Model fitment finders, multi-warehouse NetSuite inventory sync, and dealer wholesale portals on Shopify Plus.",
    domainPillars: [
      {
        title: "Precision Year / Make / Model (YMM) Fitment",
        detail:
          "Store selected garage vehicles across the session so customers see guaranteed-fitment wheels, bolt patterns, offsets, and custom covers cleanly.",
      },
      {
        title: "Multi-Warehouse ERP & Dealer ATP Sync",
        detail:
          "Sync real-time regional stock across NetSuite, Dynamics 365, or SAP so enthusiast buyers and commercial installers see exact ship dates.",
      },
      {
        title: "High-Margin Custom SKU & Embroidery Configurators",
        detail:
          "Guide buyers cleanly through bespoke trims, lug kits, and made-to-order embroidery options with zero fitment guesswork.",
      },
    ],
    featuredCaseSlugs: ["beverly-hills-motoring", "western-welder-ecommerce-website"],
    faqs: [
      {
        question: "Can Shopify Plus handle 100,000+ automotive fitment combinations?",
        answer:
          "Yes—by indexing fitment taxonomy into indexed search/metafield edge caches rather than blowing past Shopify variant limits, delivering sub-second YMM filtering.",
      },
    ],
  },
];

export const VERTICAL_HUBS: VerticalHubItem[] = z.array(verticalHubSchema).parse(RAW_VERTICAL_HUBS);

export function getVerticalHubBySlug(slug: string): VerticalHubItem | undefined {
  return VERTICAL_HUBS.find((v) => v.slug === slug);
}
