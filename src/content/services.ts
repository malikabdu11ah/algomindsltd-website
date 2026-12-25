import { z } from "zod";
import { serviceSchema, type ServiceItem } from "./types";

const RAW_SERVICES: ServiceItem[] = [
  {
    index: "01",
    slug: "shopify-fractional-teams",
    route: "/products/shopify-fractional-teams",
    title: "Shopify Growth & Support Teams",
    shortTitle: "Fractional Shopify Teams",
    tagline: "Hire your super employee.",
    catalogPrice: 6000,
    catalogPriceLabel: "$6,000.00",
    pricingSummary: "$6k to $20k / month across 3 revenue tiers · Month One trial $6,000",
    timeline: "Ongoing · 12-mo or 6-mo terms (Month One paid trial)",
    description:
      "Your internal eCommerce team has hit its limit. Get one senior multidisciplinary squad—strategists, designers, full-stack Shopify engineers, CRO analysts, and NetSuite integration specialists—operating inside your Slack and shipped weekly.",
    highlights: [
      "Direct Slack access & same-day urgent response SLA (24–48h standard)",
      "Replaces scattered freelancers and slow generalist account managers",
      "Covers 10 core pillars from roadmap & OS 2.0 dev to NetSuite & AI SEO",
      "Month One available as a $6,000 low-risk paid diagnostic & shipping trial",
    ],
    fitIf: [
      "Your store generates $3M+ and internal marketing leads wait weeks for dev changes.",
      "You want senior engineers handling theme features, apps, CRO, and ERP workflows under one roof.",
      "You value plain-spoken weekly accountability over inflated agency retainer decks.",
    ],
    notAFitIf: [
      "You only need an occasional 2-hour fix once a quarter.",
      "You are pre-revenue without product-market fit or active traffic.",
    ],
    deliverables: [
      "Weekly prioritized sprint queue in your shared Slack & project board",
      "Custom Shopify Plus OS 2.0 / Horizon modular section engineering",
      "NetSuite, Dynamics 365 & ERP webhook diagnostics and automation",
      "Monthly CRO test velocity, telemetry audit & privacy compliance checks",
    ],
    faqs: [
      {
        question: "How is Month One structured?",
        answer:
          "Month One is priced at a flat $6,000 paid trial so you can experience our communication speed, code standards, and strategic recommendations firsthand before locking into a 6-month or 12-month growth cadence.",
      },
      {
        question: "What revenue tiers do Fractional Teams serve?",
        answer:
          "We calibrate monthly commitment across three tiers starting for $3M+ brands up to eight- and nine-figure operators requiring daily dedicated dev and CRO bandwidth ($6k–$20k/mo).",
      },
    ],
  },
  {
    index: "02",
    slug: "shopify-websites",
    route: "/products/shopify-websites",
    title: "Shopify Website Design & Development",
    shortTitle: "Shopify eCommerce Websites",
    tagline: "Editorial and converting are not in tension.",
    catalogPrice: 15000,
    catalogPriceLabel: "$15,000.00",
    pricingSummary: "$15k starting · $25k–$45k typical builds · $100k+ full scope",
    timeline: "6 weeks to 12 weeks",
    description:
      "We design and engineer Shopify Plus websites anchored on two pillars: Customer Trust (bespoke art direction that eliminates generic template skepticism) and Customer Journey (buying mechanics matched to your real product specs).",
    highlights: [
      "Scoped line by line: page templates, apps, integrations, and migrations",
      "Built on clean Online Store 2.0 / Horizon modular block architecture",
      "Marketing teams assemble campaign pages autonomously without waiting on dev",
      "Standard Algominds Builds run $15K–$75K; Signature enterprise scopes start at $100K",
    ],
    fitIf: [
      "Your current site looks generic and fails to command premium category trust.",
      "Your shoppers need real domain logic: tile calculators, fitment finders, or multi-tier subscriptions.",
      "You want clean code that loads fast and lets your marketers ship landing pages fast.",
    ],
    notAFitIf: [
      "You want a quick swap of a pre-built $300 theme with stock photography.",
      "You aren't ready to collaborate on positioning and merchandising strategy.",
    ],
    deliverables: [
      "Phase 1–2: Commercial discovery, buyer journey architecture & IA wireframe",
      "Phase 3–4: Bespoke Figma art direction, design tokens & mobile-first PDP/PLP systems",
      "Phase 5: Clean Liquid / React / OS 2.0 modular theme development & custom buy boxes",
      "Phase 6: Cross-viewport QA, Core Web Vitals tuning, WCAG compliance & launch training",
    ],
    faqs: [
      {
        question: "Why does Algominds favor Online Store 2.0 / Horizon modular blocks?",
        answer:
          "Modular block architecture prevents your internal team from being hostage to a developer every time you launch a campaign, while keeping CSS and JavaScript bundles disciplined for speed.",
      },
      {
        question: "How long does a typical Algominds Build take?",
        answer:
          "Focused rebuilds deliver in 6 weeks; multi-system enterprise builds involving ERPs, custom B2B apps, or complex catalog migrations complete in 8 to 12 weeks.",
      },
    ],
  },
  {
    index: "03",
    slug: "shopify-migration",
    route: "/products/shopify-migration",
    title: "Shopify Migration",
    shortTitle: "Shopify Migrations",
    tagline: "Move to Shopify without losing the SEO you earned.",
    catalogPrice: 15000,
    catalogPriceLabel: "$15,000.00",
    pricingSummary: "Scoped from $15,000.00 · Zero-downtime launch & 301 map",
    timeline: "6 to 10 weeks",
    description:
      "Move off WooCommerce, BigCommerce, Magento / Adobe Commerce, Salesforce Commerce Cloud, or Squarespace onto Shopify Plus with clean catalog modeling, full historical order fidelity, and airtight 301 redirect preservation.",
    highlights: [
      "Platform playbooks for WooCommerce, BigCommerce, Magento, and Squarespace",
      "Every URL, product metafield, customer account & order history mapped cleanly",
      "Rebuilt front end on modern OS 2.0 modular architecture — never a brittle lift-and-shift",
      "Proven on 600+ SKU catalogs like Nature's Answer with immediate velocity gains",
    ],
    fitIf: [
      "Server maintenance, plugin conflicts, or checkout bottlenecks on Magento/Woo are slowing growth.",
      "You carry heavy organic search equity that cannot suffer a post-launch traffic drop.",
      "You want to modernize B2B wholesale alongside your D2C replatforming.",
    ],
    notAFitIf: [
      "You want an automated raw CSV dump without fixing technical SEO or theme UX.",
    ],
    deliverables: [
      "Legacy URL crawl, traffic weighting & automated 301 redirect test harness",
      "Product, variant, metafield, customer & subscription contract migration",
      "ERP / IMS / PIM cutover verification in staging before DNS switch",
      "Launch-day monitoring, Search Console sitemap handoff & staff training",
    ],
    faqs: [
      {
        question: "Will our organic Google rankings drop during migration?",
        answer:
          "No when executed with discipline. We audit every indexed and backlinked URL before migration, preserve structured data and canonicals, and validate 100% of 301 redirect rules prior to DNS cutover.",
      },
      {
        question: "Can we migrate recurring subscribers without forcing card re-entry?",
        answer:
          "Yes—we coordinate payment token vaults and subscription contract migrations into native Shopify Contracts (or Bonde) so recurring billing continues seamlessly.",
      },
    ],
  },
  {
    index: "04",
    slug: "custom-shopify-applications",
    route: "/products/custom-shopify-applications",
    title: "Custom Shopify Applications & Integrations",
    shortTitle: "Shopify Applications",
    tagline: "Powering hundreds of millions in annual volume.",
    catalogPrice: 7500,
    catalogPriceLabel: "$7,500.00",
    pricingSummary: "Targeted Sprints from $7.5k/wk · Includes 30 days post-launch fixes",
    timeline: "Weekly sprint cadence with live Friday demos",
    description:
      "When off-the-shelf Shopify App Store plugins fall short or bloat checkout scripts, our engineers build fast, native custom applications, Checkout UI Extensions, Shopify Functions, and NetSuite / Dynamics 365 middleware.",
    highlights: [
      "Every Friday live sprint demos so stakeholders test working software weekly",
      "Native Polaris Admin interfaces that match Shopify's back-office ergonomics",
      "Production cloud infrastructure on Vercel, Neon Postgres, Upstash, Trigger.dev & Cloudflare",
      "30 days of included post-launch fixes followed by optional ongoing App Care",
    ],
    fitIf: [
      "You run NetSuite, Microsoft Dynamics 365 F&O / BC, SAP, or complex LTL freight rating.",
      "Public apps lack your exact B2B quoting, fitment, or multi-location routing rules.",
      "You want to eliminate recurring percentage-of-GMV app taxes with owned IP.",
    ],
    notAFitIf: [
      "A standard $29/mo App Store utility already covers 100% of your workflow cleanly.",
    ],
    deliverables: [
      "Architecture spec, database schema & Shopify API / Function contract",
      "Shopify Checkout Extensibility & Cart Transform Functions (zero DOM hacks)",
      "Shopify Admin embedded Polaris application & background queue workers",
      "Sentry telemetry, automated regression checks & 30-day post-launch warranty",
    ],
    faqs: [
      {
        question: "What stack do Algominds custom Shopify apps run on?",
        answer:
          "Our production apps run on modern React/Remix or Next.js embedded Polaris frontends backed by Neon Postgres, Upstash Redis caching, Trigger.dev reliable background workers, Cloudflare edge networking, and Sentry observability.",
      },
      {
        question: "Do we own the source code for custom applications built by Algominds?",
        answer:
          "Yes. Upon completion and final payment, custom applications engineered exclusively for your brand belong to your organization.",
      },
    ],
  },
  {
    index: "05",
    slug: "shopify-cro-agency",
    route: "/products/shopify-cro-agency",
    title: "Shopify Conversion Rate Optimization (CRO)",
    shortTitle: "Shopify CRO Agency",
    tagline: "Results, not smoke and mirrors.",
    catalogPrice: 6000,
    catalogPriceLabel: "$6,000.00",
    pricingSummary: "$6,000.00 / mo · Includes Free First A/B Test Blueprint",
    timeline: "Continuous · Typical 15–40% lift inside 90 days",
    description:
      "We combine quantitative checkout funnel analytics, session telemetry, user testing, and rapid Shopify A/B implementation to lift conversion rate, average order value, and subscription attach without redesigning from scratch every year.",
    highlights: [
      "Complimentary Free First A/B Test Blueprint tailored to your live storefront",
      "Hypothesis, custom theme variation code, QA & statistical verification in one team",
      "Proven +27% CVR and +$15 AOV wins (Omre) and +30% CVR wins (Level)",
      "No fluff dashboards — every test is tied directly to revenue per session",
    ],
    fitIf: [
      "You invest $50K+/month in paid media and need higher yield from existing clicks.",
      "Your current CRO consultant delivers slide decks you can't get implemented in Shopify.",
      "You want statistical rigor across buy-box hierarchy, bundles, cart drawers, and navigation.",
    ],
    notAFitIf: [
      "Your store receives under 15,000 monthly sessions (statistical significance takes too long; fix acquisition or site fundamentals first).",
    ],
    deliverables: [
      "Free First A/B Test Blueprint upon diagnostic kickoff",
      "Heatmaps, funnel drop-off diagnostics & mobile-first PDP tear-downs",
      "Flicker-free variation engineering directly in your Shopify theme/stack",
      "Readout reports measuring CVR, AOV, RPV, and subscription attach",
    ],
    faqs: [
      {
        question: "How quickly does CRO produce measurable revenue gains?",
        answer:
          "Depending on baseline store friction and monthly traffic volume, our structured testing program commonly delivers a 15–40% conversion lift within the first 90 days.",
      },
      {
        question: "What is included in the Free First A/B Test Blueprint?",
        answer:
          "Submit your store URL on our homepage or contact page and a senior strategist will audit your highest-traffic landing/product flow and hand you a ready-to-run first A/B test specification with mocked wireframe and hypothesis—no obligation.",
      },
    ],
  },
];

export const SERVICES: ServiceItem[] = z.array(serviceSchema).parse(RAW_SERVICES);

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
