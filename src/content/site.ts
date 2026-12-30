import type { FaqItem } from "./types";

const RESOLVED_SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://www.algomindsltd.com")
).replace(/\/+$/, "");

export const SITE_CONFIG = {
  brandName: "Algominds",
  legalName: "Algominds Ltd",
  companyNumber: "10384104",
  domain: "algomindsltd.com",
  url: RESOLVED_SITE_URL,
  email: "hello@algomindsltd.com",
  careersEmail: "careers@algomindsltd.com",
  phone: "+447999890118",
  phoneDisplay: "+44 7999 890118",
  phonePk: "+923007197859",
  phonePkDisplay: "+92 300 7197859",
  foundedYear: 2011,
  partnerSince: 2012,
  partnerStatus: "Shopify Plus Premier Partner",
  ratingSummary: "5.0 / 5.0 across 22 Shopify Partner Directory reviews",
  locations: {
    uk: {
      label: "Registered Office (UK)",
      city: "Sevenoaks",
      address: "52a Westerham Road",
      cityStateZip: "Sevenoaks, England, TN13 2PZ",
      companyNumber: "10384104",
    },
    islamabad: {
      label: "Pakistan Office (Islamabad)",
      city: "Islamabad",
      address: "2nd & 3rd Floor, Emirates Tower, M-13, Bhittai Road",
      cityStateZip: "Sector F-7 Markaz, Islamabad, 44210, Pakistan",
      mapsUrl:
        "https://www.google.com/search?q=%D8%A7%D9%84%DA%AF%D9%88%D9%85%D8%A7%D8%A6%D9%86%DA%88%D8%B2+%D8%A7%DB%8C%D9%84+%D8%A7%DB%8C%D9%84+%D8%B3%DB%8C+algominds+llc+address&ludocid=15380817782804955867",
    },
  },
  social: {
    instagram: "https://www.instagram.com/algomindsltd/",
    youtube: "https://www.youtube.com/@algomindsltd",
    linkedin: "https://www.linkedin.com/company/algomindslimited/",
  },
  portals: {
    clientPortal: "https://projects.algomindsltd.com/portal",
    paymentPortal: "https://billing.stripe.com/p/login/cN2aGC2UC4ZIc5aeUU",
    appsPortal: "https://apps.algomindsltd.com/",
    partnerDirectory: "https://www.shopify.com/partners/directory/",
  },
} as const;

export const CLIENT_LOGO_WALL = [
  { name: "Zia Tile", slug: "zia-tile", href: "/blogs/work/zia-tile" },
  { name: "Cousins Maine Lobster", slug: "cousins-maine-lobster", href: "/blogs/work/cousins-maine-lobster" },
  { name: "BodyBio", slug: "bodybio", href: "/blogs/work/bodybio" },
  { name: "Vital Proteins", slug: "vital-proteins", href: "/blogs/work" },
  { name: "Tillamook Country Smoker", slug: "tillamook", href: "/blogs/work/tillamook-country-smoker-jerky" },
  { name: "Simms Fishing", slug: "simms-fishing", href: "/blogs/work/simms-fishing-shopify-plus-cro" },
  { name: "Nature's Answer", slug: "natures-answer", href: "/blogs/work/natures-answer-woocommerce-migration-to-shopify-plus-website" },
  { name: "Portola Paints", slug: "portola-paints", href: "/blogs/work/portola-paints" },
  { name: "Kinto", slug: "kinto", href: "/blogs/work/kinto" },
  { name: "Method Race Wheels", slug: "method-race-wheels", href: "/blogs/work/shopify-websites-for-automotive-brands" },
  { name: "BSD Haus", slug: "bsd-haus", href: "/blogs/work/bsd-haus" },
  { name: "Heavenly Heat Saunas", slug: "heavenly-heat-saunas", href: "/blogs/work/heavenly-heat-saunas" },
] as const;

export interface HeroMarqueeCard {
  client: string;
  tag: string;
  metric: string;
  image: string;
  logo: string;
  href?: string;
}

export const HERO_COLLAGE_CARDS: HeroMarqueeCard[] = [
  {
    client: "Zia Tile",
    tag: "Tile & Trade Calculator",
    metric: "+6 years partnered",
    image: "/images/live/marquee/zia-tile-bg.jpg",
    logo: "/images/live/marquee/zia-tile-logo.png",
    href: "/blogs/work/zia-tile",
  },
  {
    client: "Cousins Maine Lobster",
    tag: "60-Market Truck Locator",
    metric: "+6 years partnered",
    image: "/images/live/marquee/cml-bg.jpg",
    logo: "/images/live/marquee/cml-logo.png",
    href: "/blogs/work/cousins-maine-lobster",
  },
  {
    client: "BodyBio",
    tag: "Cellular Health & Practitioner",
    metric: "+7 years partnered",
    image: "/images/live/marquee/bodybio-bg.jpg",
    logo: "/images/live/marquee/bodybio-logo.png",
    href: "/blogs/work/bodybio",
  },
  {
    client: "Tillamook Country Smoker",
    tag: "Build-a-Box Craft Bundles",
    metric: "+7 years partnered",
    image: "/images/live/marquee/tillamook-bg.jpg",
    logo: "/images/live/marquee/tillamook-logo.png",
    href: "/blogs/work/tillamook-country-smoker-jerky",
  },
  {
    client: "Kinto",
    tag: "Minimal Japanese Flagship",
    metric: "Brand & Editorial UX",
    image: "/images/live/marquee/kinto-bg.jpg",
    logo: "/images/live/marquee/kinto-logo.png",
    href: "/blogs/work/kinto",
  },
  {
    client: "Heavenly Heat Saunas",
    tag: "Custom Sauna Configurator",
    metric: "High-Ticket AOV",
    image: "/images/live/marquee/heavenly-heat-bg.jpg",
    logo: "/images/live/marquee/heavenly-heat-logo.svg",
    href: "/blogs/work/heavenly-heat-saunas",
  },
  {
    client: "P.Kay Metal",
    tag: "Industrial Alloy Flagship",
    metric: "B2B Spec Catalog",
    image: "/images/live/marquee/pkay-metal-bg.jpg",
    logo: "/images/live/marquee/pkay-metal-logo.png",
    href: "/blogs/work/pkay-metal",
  },
  {
    client: "Nature's Answer",
    tag: "WooCommerce -> Shopify Plus",
    metric: "600+ SKUs + Quiz",
    image: "/images/live/marquee/natures-answer-bg.jpg",
    logo: "/images/live/marquee/natures-answer-logo.png",
    href: "/blogs/work/natures-answer-woocommerce-migration-to-shopify-plus-website",
  },
  {
    client: "Hustler Hollywood",
    tag: "Multi-Channel Retail",
    metric: "Enterprise Shopify Plus",
    image: "/images/live/marquee/hustler-bg.jpg",
    logo: "/images/live/marquee/hustler-logo.png",
  },
  {
    client: "Portola Paints",
    tag: "Finish & Coverage Buy Box",
    metric: "Two-Coat Calculator",
    image: "/images/live/marquee/portola-paints-bg.jpg",
    logo: "/images/live/marquee/portola-paints-logo.png",
    href: "/blogs/work/portola-paints",
  },
  {
    client: "Method Race Wheels",
    tag: "YMM Fitment & NetSuite ERP",
    metric: "8-9 Figure Volume",
    image: "/images/live/marquee/method-race-wheels-bg.jpg",
    logo: "/images/live/marquee/method-race-wheels-logo.png",
    href: "/blogs/work/shopify-websites-for-automotive-brands",
  },
];

export const SPECIALTY_BENTO_CARDS = [
  {
    title: "B2B & Wholesale",
    copy: "Companies, catalogs, net terms, custom quote workflows and trade onboarding engineered for Shopify Plus.",
    href: "/pages/b2b-onboarding-wholesale",
    tag: "Shopify Plus B2B",
  },
  {
    title: "Home Renovation",
    copy: "Tile, paint, flooring and architectural fixture storefronts with room-size calculators, samples and LTL freight.",
    href: "/blogs/work/shopify-websites-for-tile-paint-brands",
    tag: "Zia Tile · BSD Haus",
  },
  {
    title: "Health & Supplements",
    copy: "FDA-conscious copy hierarchy, two-click subscriptions and large-catalog discovery for serious health brands.",
    href: "/blogs/work/supplement-health-product-shopify-websites",
    tag: "BodyBio · Omre",
  },
  {
    title: "Food & CPG",
    copy: "Build-a-box bundles, perishable cold-chain cutoffs and high-repeat subscription experiences.",
    href: "/blogs/work/shopify-agency-for-cpg-and-food-brands",
    tag: "Tillamook · Cherrystone",
  },
  {
    title: "NetSuite / ERPs",
    copy: "Built for eight and nine figure volume. Behind that kind of volume there's an ERP.",
    href: "/products/custom-shopify-applications",
    tag: "Dynamics · NetSuite · SAP",
  },
  {
    title: "Food Franchises",
    copy: "60-market real-time truck calendars, regional franchise sites and unified national CPG ordering.",
    href: "/blogs/work/franchise-web-design-for-food-brands",
    tag: "Cousins Maine Lobster",
  },
  {
    title: "AI Enablement",
    copy: "Unified company memory, continuous synthetic storefront monitoring and dual-reviewed self-healing fixes.",
    href: "/pages/ai",
    tag: "Business Brain · AI Site Manager",
  },
] as const;

export interface FaqCategoryGroup {
  label: string;
  items: FaqItem[];
}

export const HOMEPAGE_FAQ_GROUPS: FaqCategoryGroup[] = [
  {
    label: "Shopify Development & Migration",
    items: [
      {
        question: "What results can I expect?",
        answer:
          "In order to scale as a brand, you need to be able to reliably scale your ad spend. What's the point of spending all that money to go to a site that doesn't convert like it should?\n\nSo - in order to scale, you need a website that converts. Customer Trust and Customer Journey are the two pillars we focus on to produce results. Customer Trust is built on the small details that build credibility within seconds of landing on your site. Attention spans are smaller than ever, why read more? Then, once you have their attention - why should they buy right now? Here we combine CRO expertise and brand storytelling to build a journey that gives customers what they need to make a purchase. This is how you grow.",
      },
      {
        question: "What kinds of clients do you work with?",
        answer:
          "We primarily serve established eCommerce brands generating mid-eight to nine figures in annual revenue, with deep specialization in the health/supplements and home goods sectors.",
      },
      {
        question: "What is a Shopify Plus Partner agency?",
        answer:
          "It's recognition from Shopify for agencies that work with major eCommerce brands. Shopify Plus Partners get exclusive access to additional resources, support, and early features beyond standard partner levels.",
      },
      {
        question: "How long does migration & Shopify website development take?",
        answer:
          "Shopify migrations typically take 4-6 weeks depending on your store's complexity, catalog size, and integrations.",
      },
      {
        question: "Do I need Shopify Plus for my business?",
        answer:
          "Shopify Plus is generally recommended for businesses exceeding $5M+ in annual revenue, or those that need native B2B features, advanced automation, or higher API limits.",
      },
      {
        question: "How do I find the right Shopify web design agency for my brand?",
        answer:
          "Look for agencies with deep, Shopify-specific experience rather than generalists - a partner who understands the platform's nuances and has a track record with brands at your stage.",
      },
    ],
  },
  {
    label: "Ongoing Support & Maintenance",
    items: [
      {
        question: "What are Growth & Support Teams?",
        answer:
          "Think of it as a super employee. A Growth & Support Team gives you additional bandwidth and expertise - design, development, CRO, and strategy - without the overhead of hiring in-house.",
      },
      {
        question: "What's your response time?",
        answer:
          "Same-day responses for urgent issues, and a 24-48 hour turnaround for standard updates.",
      },
      {
        question: "How does fractional teaming work?",
        answer:
          "You get dedicated design, development, and CRO specialists working as an extension of your team, without the cost of full-time hires.",
      },
    ],
  },
  {
    label: "Pricing & Project Scope",
    items: [
      {
        question: "How much does a custom website cost?",
        answer:
          "Pricing varies based on your business scale, revenue, and project scope. We tailor each engagement to your goals - reach out for a custom quote.",
      },
      {
        question: "What's included in Growth packages?",
        answer:
          "Growth packages cover conversion rate optimization, migrations, custom application development, and general strategy guidance.",
      },
      {
        question: "What CRO results can I expect?",
        answer:
          "Conversions typically increase 15-40% within 90 days, depending on your starting point and traffic quality.",
      },
    ],
  },
];

export const HOMEPAGE_FAQS: FaqItem[] = HOMEPAGE_FAQ_GROUPS.flatMap((g) => g.items);

export const PRICING_CAPABILITIES = [
  { num: "01", label: "Strategy and roadmap" },
  { num: "02", label: "Design and development" },
  { num: "03", label: "Testing and monitoring" },
  { num: "04", label: "Conversion" },
  { num: "05", label: "Retention and subscriptions" },
  { num: "06", label: "Search and AI discovery" },
  { num: "07", label: "Compliance and privacy" },
  { num: "08", label: "Data and tracking" },
  { num: "09", label: "Custom software and integrations" },
  { num: "10", label: "Paid media" },
] as const;

export const SPRINT_BUILT_FOR = [
  { num: "01", label: "Complex migrations" },
  { num: "02", label: "Custom apps and integrations" },
  { num: "03", label: "B2B and wholesale moves" },
  { num: "04", label: "Launch pushes and landing pages" },
] as const;

export const PRICING_LONG_TERM_PARTNERS = [
  {
    client: "Tillamook Country Smoker",
    tenure: "+7 years partnered",
    summary: "Complete 2025 rebuild, Bonde build-a-box bundles, and continuous CRO optimization for an iconic Pacific Northwest jerky brand.",
    href: "/blogs/work/tillamook-country-smoker-jerky",
  },
  {
    client: "BodyBio",
    tenure: "+7 years partnered",
    summary: "Dual D2C cellular health & practitioner wholesale portal with two-click subscription UX and ongoing technical stewardship.",
    href: "/blogs/work/bodybio",
  },
  {
    client: "Zia Tile",
    tenure: "+6 years partnered",
    summary: "Bespoke square-footage tile calculator, trade application portal, LTL freight checkout logic, and daily engineering ownership.",
    href: "/blogs/work/zia-tile",
  },
  {
    client: "Cousins Maine Lobster",
    tenure: "+6 years partnered",
    summary: "Real-time 60-market food truck locator calendar paired with nationwide perishable lobster shipping.",
    href: "/blogs/work/cousins-maine-lobster",
  },
] as const;
