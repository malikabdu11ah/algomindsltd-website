import type { HeroMarqueeCard } from "./site";

export interface LiveWorkGridCard {
  slug: string;
  name: string;
  years?: string;
  route: string;
  backdropImage: string;
  revealType: "video" | "scroll-image" | "image";
  revealSrc: string;
  revealPoster?: string;
  services: string[];
}

export interface LivePartnerClientRow {
  slug: string;
  name: string;
  years?: string;
  summary: string;
  tags: string[];
  route: string;
  backdropImage: string;
  revealType: "video" | "scroll-image" | "image";
  revealSrc: string;
  revealPoster?: string;
}

export interface LiveMoreProjectItem {
  name: string;
  route: string;
  previewImage: string;
}

export interface LiveReviewCard {
  id: string;
  client: string;
  years?: string;
  logo: string;
  logoWidth: number;
  logoHeight: number;
  leadPrefix: string;
  highlights: Array<{ text: string; bold?: boolean }>;
  href?: string;
}

export const CRO_MARQUEE_CARDS: HeroMarqueeCard[] = [
  {
    client: "Simms Fishing",
    tag: "CRO & Fit Finder",
    metric: "+4 yrs partnered",
    image: "/images/live/pages/simms-banner-1.png",
    logo: "/images/live/pages/svg.png",
    href: "/blogs/work/simms-fishing-shopify-plus-cro",
  },
  {
    client: "OMRE",
    tag: "CRO & Flagship",
    metric: "+4 yrs partnered",
    image: "/images/live/pages/omre-card.jpg",
    logo: "/images/live/pages/White.png",
    href: "/blogs/work/omre-shopify-website-cro",
  },
  {
    client: "BodyBio",
    tag: "4-Store Architecture",
    metric: "+7 yrs partnered",
    image: "/images/live/pages/Rec1tangle_27_name-scrambler-MBCsE.jpg",
    logo: "/images/live/pages/bodybio.png",
    href: "/blogs/work/bodybio",
  },
  {
    client: "Portola Paints",
    tag: "Two-Coat Buy Box",
    metric: "+4 yrs partnered",
    image: "/images/live/pages/portola-paints-card.jpg",
    logo: "/images/live/pages/PortolaPaints-logo.png",
    href: "/blogs/work/portola-paints",
  },
  {
    client: "Zia Tile",
    tag: "Calculator & LTL",
    metric: "+6 yrs partnered",
    image: "/images/live/pages/zia-tile-card.jpg",
    logo: "/images/live/pages/zia-tile-4x.png",
    href: "/blogs/work/zia-tile",
  },
  {
    client: "Cousins Maine Lobster",
    tag: "60-Market Locator",
    metric: "+6 yrs partnered",
    image: "/images/live/pages/cml-work-preview.jpg",
    logo: "/images/live/pages/cousins-maine-lobster.png",
    href: "/blogs/work/cousins-maine-lobster",
  },
  {
    client: "Tillamook Country Smoker",
    tag: "Bundles & Rebrand",
    metric: "+6 yrs partnered",
    image: "/images/live/pages/Group_166.jpg",
    logo: "/images/live/pages/tcs-logo.png",
    href: "/blogs/work/tillamook-country-smoker-jerky",
  },
  {
    client: "Kinto",
    tag: "Theme & App Dev",
    metric: "Flagship UX",
    image: "/images/live/pages/kinto-work-preview.jpg",
    logo: "/images/live/pages/kinto.png",
    href: "/blogs/work/kinto",
  },
  {
    client: "Nature's Answer",
    tag: "600+ SKU Migration",
    metric: "AI Quiz + B2B",
    image: "/images/live/pages/natures-answer-work-preview.jpg",
    logo: "/images/live/pages/natures-answer-logo.png",
    href: "/blogs/work/natures-answer-woocommerce-migration-to-shopify-plus-website",
  },
];

export const MIGRATION_MARQUEE_CARDS: HeroMarqueeCard[] = [
  {
    client: "Nature's Answer",
    tag: "WooCommerce -> Shopify Plus",
    metric: "Zero SEO Drop",
    image: "/images/live/pages/natures-answer-work-preview.jpg",
    logo: "/images/live/pages/natures-answer-logo.png",
    href: "/blogs/work/natures-answer-woocommerce-migration-to-shopify-plus-website",
  },
  {
    client: "Portola Paints",
    tag: "Platform Migration",
    metric: "+4 yrs partnered",
    image: "/images/live/pages/portola-paints-card.jpg",
    logo: "/images/live/pages/PortolaPaints-logo.png",
    href: "/blogs/work/portola-paints",
  },
  {
    client: "Sto N Sho",
    tag: "Part Finder + B2B",
    metric: "Migration",
    image: "/images/live/pages/sto-n-sho-banner-2.png",
    logo: "/images/live/pages/STO-Logo-Square.png",
    href: "/blogs/work/shopify-websites-for-automotive-brands",
  },
  {
    client: "Zia Tile",
    tag: "NetSuite + Shopify Plus",
    metric: "+6 yrs partnered",
    image: "/images/live/pages/zia-tile-card.jpg",
    logo: "/images/live/pages/zia-tile-4x.png",
    href: "/blogs/work/zia-tile",
  },
  {
    client: "BodyBio",
    tag: "Multi-Market Migration",
    metric: "+7 yrs partnered",
    image: "/images/live/pages/Rec1tangle_27_name-scrambler-MBCsE.jpg",
    logo: "/images/live/pages/bodybio.png",
    href: "/blogs/work/bodybio",
  },
  {
    client: "Cousins Maine Lobster",
    tag: "DTC + Franchise Portal",
    metric: "+6 yrs partnered",
    image: "/images/live/pages/cml-work-preview.jpg",
    logo: "/images/live/pages/cousins-maine-lobster.png",
    href: "/blogs/work/cousins-maine-lobster",
  },
  {
    client: "Kinto",
    tag: "Flagship Redesign",
    metric: "Brand & Theme",
    image: "/images/live/pages/kinto-work-preview.jpg",
    logo: "/images/live/pages/kinto.png",
    href: "/blogs/work/kinto",
  },
  {
    client: "Tillamook Country Smoker",
    tag: "Full Rebrand",
    metric: "+7 yrs partnered",
    image: "/images/live/pages/Group_166.jpg",
    logo: "/images/live/pages/tcs-logo.png",
    href: "/blogs/work/tillamook-country-smoker-jerky",
  },
];

export const LIVE_WORK_GRID_CARDS: LiveWorkGridCard[] = [
  {
    slug: "zia-tile",
    name: "Zia Tile",
    years: "+6",
    route: "/blogs/work/zia-tile",
    backdropImage: "/images/live/pages/zia-tile-card.jpg",
    revealType: "video",
    revealSrc: "/videos/d89bd037a1c2419e9a4684a32f2a6dbe.mp4",
    revealPoster: "/images/live/pages/d89bd037a1c2419e9a4684a32f2a6dbe.thumbnail.0000000000.jpg",
    services: [
      "Website design & development",
      "Checkout-critical software",
      "Arrival estimates",
      "LTL freight",
      "Warehouse pickup",
      "Trade program",
      "ADA & privacy compliance",
      "Attribution setup",
    ],
  },
  {
    slug: "bodybio",
    name: "BodyBio",
    years: "+7",
    route: "/blogs/work/bodybio",
    backdropImage: "/images/live/pages/Rec1tangle_27_name-scrambler-MBCsE.jpg",
    revealType: "scroll-image",
    revealSrc: "/images/live/pages/BodyBio-PDP-Fullpage.jpg",
    services: [
      "Website design & development",
      "4 stores",
      "Practitioner onboarding systems",
      "Custom bundle software",
      "New product launch support",
      "Fulfillment triage",
    ],
  },
  {
    slug: "cousins-maine-lobster",
    name: "Cousins Maine Lobster",
    years: "+6",
    route: "/blogs/work/cousins-maine-lobster",
    backdropImage: "/images/live/pages/cml-work-preview.jpg",
    revealType: "video",
    revealSrc: "/videos/80cfd9cb143343f6bb7c42360cee5d46.mp4",
    revealPoster: "/images/live/pages/80cfd9cb143343f6bb7c42360cee5d46.thumbnail.0000000000.jpg",
    services: [
      "Website design & development",
      "Franchise portal build & management",
      "Ordering & compliance systems",
      "Training systems",
      "Franchise events tooling",
      "DTC store build",
    ],
  },
  {
    slug: "tillamook-country-smoker-jerky",
    name: "Tillamook Country Smoker Jerky",
    years: "+6",
    route: "/blogs/work/tillamook-country-smoker-jerky",
    backdropImage: "/images/live/pages/Group_166.jpg",
    revealType: "video",
    revealSrc: "/videos/7b1ddde901274e7caa770685bd23bc55.mp4",
    revealPoster: "/images/live/pages/7b1ddde901274e7caa770685bd23bc55.thumbnail.0000000000.jpg",
    services: [
      "Brand identity",
      "Website design",
      "Website development",
      "Application development",
    ],
  },
  {
    slug: "natures-answer",
    name: "Nature's Answer",
    route: "/blogs/work/natures-answer-woocommerce-migration-to-shopify-plus-website",
    backdropImage: "/images/live/pages/natures-answer-work-preview.jpg",
    revealType: "video",
    revealSrc: "/videos/05c6b5a10bdc4de9b9fa8c0abb5ac6ca.mp4",
    revealPoster: "/images/live/pages/05c6b5a10bdc4de9b9fa8c0abb5ac6ca.thumbnail.0000000000.jpg",
    services: [
      "Shopify migration",
      "Website design & development",
      "Shopify B2B wholesale app",
      "B2B onboarding system",
      "Large catalog filtering",
      "AI-powered quiz",
      "Subscription strategy",
    ],
  },
  {
    slug: "kinto",
    name: "Kinto",
    route: "/blogs/work/kinto",
    backdropImage: "/images/live/pages/kinto-work-preview.jpg",
    revealType: "scroll-image",
    revealSrc: "/images/live/pages/kinto-site-capture.jpg",
    services: [
      "Shopify theme design",
      "Shopify theme development",
      "Application development",
      "Brand identity",
    ],
  },
  {
    slug: "heavenly-heat-saunas",
    name: "Heavenly Heat Saunas",
    route: "/blogs/work/heavenly-heat-saunas",
    backdropImage: "/images/live/pages/heavenly-heat-saunas-card.jpg",
    revealType: "video",
    revealSrc: "/videos/1cb9b8611e8347298e26dc72aa6a28f7.mp4",
    revealPoster: "/images/live/pages/1cb9b8611e8347298e26dc72aa6a28f7.thumbnail.0000000000.jpg",
    services: [
      "Website design & development",
      "Custom Shopify theme",
      "Sauna configurator",
      "Store migration",
    ],
  },
  {
    slug: "portola-paints",
    name: "Portola Paints",
    years: "+4",
    route: "/blogs/work/portola-paints",
    backdropImage: "/images/live/pages/portola-paints-card.jpg",
    revealType: "video",
    revealSrc: "/videos/f9b8a93f72864ea9bd0afed4a7dda373.mp4",
    revealPoster: "/images/live/pages/f9b8a93f72864ea9bd0afed4a7dda373.thumbnail.0000000000.jpg",
    services: [
      "Art direction",
      "Website design",
      "Website development",
      "Platform migration",
    ],
  },
  {
    slug: "omre",
    name: "OMRE",
    years: "+4",
    route: "/blogs/work/omre-shopify-website-cro",
    backdropImage: "/images/live/pages/omre-card.jpg",
    revealType: "scroll-image",
    revealSrc: "/images/live/pages/omre_shopify_website_development.jpg",
    services: [
      "Art direction",
      "Website design",
      "Website development",
      "Conversion rate optimization",
    ],
  },
  {
    slug: "cousins-fried-seafood",
    name: "Cousins Fried Seafood",
    years: "+6",
    route: "/blogs/work/cousins-maine-lobster",
    backdropImage: "/images/live/pages/cfs-work-preview.jpg",
    revealType: "video",
    revealSrc: "/videos/7a21d73452df433ba8d71c0d6fac7ae1.mp4",
    revealPoster: "/images/live/pages/7a21d73452df433ba8d71c0d6fac7ae1.thumbnail.0000000000.jpg",
    services: [
      "Art direction",
      "Website design",
      "Custom Shopify theme development",
      "Location & schedule pages",
      "Toast ordering integration",
    ],
  },
  {
    slug: "bsd-haus",
    name: "BSD Haus",
    route: "/blogs/work/bsd-haus",
    backdropImage: "/images/live/pages/bsd-haus-card.jpg",
    revealType: "video",
    revealSrc: "/videos/d18d914688bb4e9699f58be6cb0286cf.mp4",
    revealPoster: "/images/live/pages/d18d914688bb4e9699f58be6cb0286cf.thumbnail.0000000000.jpg",
    services: [
      "Art direction",
      "Website design",
      "Website development",
      "Shop the Look hotspots",
    ],
  },
  {
    slug: "method-race-wheels",
    name: "Method Race Wheels",
    route: "/blogs/work/shopify-websites-for-automotive-brands",
    backdropImage: "/images/live/pages/method-race-wheels-lifestyle-card.jpg",
    revealType: "video",
    revealSrc: "/videos/413a41ff8aaf48b491d5d677e2c74e18.mp4",
    revealPoster: "/images/live/pages/413a41ff8aaf48b491d5d677e2c74e18.thumbnail.0000000000.jpg",
    services: [
      "Enterprise Shopify Plus",
      "YMM wheel fitment",
      "NetSuite ERP sync",
      "Ongoing growth support",
    ],
  },
];

export const LIVE_MORE_PROJECTS: LiveMoreProjectItem[] = [
  {
    name: "Beverly Hills Motoring",
    route: "/blogs/work/beverly-hills-motoring",
    previewImage: "/images/live/pages/c7a607f96b064f9b97ad7a37e8173748.thumbnail.0000000000.jpg",
  },
  {
    name: "Plura",
    route: "/blogs/work/plura-coffee",
    previewImage: "/images/live/pages/8ead32e52f8748108e81141d22129987.thumbnail.0000000000.jpg",
  },
  {
    name: "Impact Canopy",
    route: "/blogs/work/impact-canopy",
    previewImage: "/images/live/pages/impact-canopy-homepage-main-image.jpg",
  },
  {
    name: "Breathe",
    route: "/blogs/work/breathe-conversational-ai-shopping-assistant-for-shopify",
    previewImage: "/images/live/pages/ee3eff4e0d3442749d5b8060f9b4129e.thumbnail.0000000000.jpg",
  },
  {
    name: "Bramble Kids",
    route: "/blogs/work/bramble-kids",
    previewImage: "/images/live/pages/Screenshot_2025-08-21_at_12.19.43_PM.png",
  },
  {
    name: "Last Island",
    route: "/blogs/work/last-island",
    previewImage: "/images/live/pages/f90debb3624548beb2eca4637f69c353.thumbnail.0000000000.jpg",
  },
  {
    name: "CherryStone Aqua Farms",
    route: "/blogs/work/cherrystone-aqua-farms",
    previewImage: "/images/live/pages/Screenshot_2025-07-09_at_10.46.06_PM.png",
  },
  {
    name: "Western Welder",
    route: "/blogs/work/western-welder-ecommerce-website",
    previewImage: "/images/mockups/western-welder-ecommerce-website.webp",
  },
  {
    name: "Johnny Fairways",
    route: "/blogs/work/johnny-fairways-shopify-build-case-study",
    previewImage: "/images/live/pages/jf-banner_24ebe782-79ea-4e0d-add4-7bbda50eea6a.jpg",
  },
  {
    name: "STONSHO",
    route: "/blogs/work/stonsho-shopify-plus-website",
    previewImage: "/images/live/pages/StoNSho-Desktop-Homepage.png",
  },
  {
    name: "Method Race Wheels",
    route: "/blogs/work/method-race-wheels",
    previewImage: "/images/live/marquee/method-race-wheels-bg.jpg",
  },
  {
    name: "Cousins Fried Seafood",
    route: "/blogs/work/cousins-fried-seafood",
    previewImage: "/images/live/pages/cml-work-preview.jpg",
  },
  {
    name: "Simms Fishing Products",
    route: "/blogs/work/simms-fishing-shopify-plus-cro",
    previewImage: "/images/live/pages/simms-banner-1.png",
  },
  {
    name: "Elway Capital",
    route: "/blogs/work/elway-capital-corporate-website",
    previewImage: "/images/live/pages/elway-capital-large-image.webp",
  },
  {
    name: "Embodied Moxie",
    route: "/blogs/work/embodied-moxie",
    previewImage: "/images/live/pages/embodied-moxie-shopify-website-opt.webp",
  },
  {
    name: "Pkay Metal",
    route: "/blogs/work/pkay-metal",
    previewImage: "/images/live/pages/pkay-metal-corporate-website.webp",
  },
];

export const LIVE_PARTNER_CLIENTS: LivePartnerClientRow[] = [
  {
    slug: "zia-tile",
    name: "Zia Tile",
    years: "+6",
    route: "/blogs/work/zia-tile",
    summary:
      "Six years of daily development on systems their checkout depends on: arrival estimates based on order quantity, LTL freight, custom warehouse pickup, and the trade program that takes a pro from application to managed account. Around it: ADA compliance, privacy preferences, email flows, and attribution for their paid team.",
    tags: [
      "Checkout-critical software",
      "Arrival estimates",
      "LTL freight",
      "Warehouse pickup",
      "Trade program",
      "ADA & privacy compliance",
      "Attribution setup",
    ],
    backdropImage: "/images/live/pages/zia-tile-card.jpg",
    revealType: "video",
    revealSrc: "/videos/d89bd037a1c2419e9a4684a32f2a6dbe.mp4",
    revealPoster: "/images/live/pages/d89bd037a1c2419e9a4684a32f2a6dbe.thumbnail.0000000000.jpg",
  },
  {
    slug: "bodybio",
    name: "BodyBio",
    years: "+7",
    route: "/blogs/work/bodybio",
    summary:
      "We manage four Shopify stores for BodyBio: consumer stores for the US and international markets, and healthcare practitioner stores for the US and Europe. We built and maintain the custom software that takes a practitioner from application to approval to welcome sample bundle, and we support every new release, protocol bundle, and fulfillment issue.",
    tags: [
      "4 stores",
      "Practitioner onboarding systems",
      "Custom bundle software",
      "New product launch support",
      "Fulfillment triage",
    ],
    backdropImage: "/images/live/pages/Rec1tangle_27_name-scrambler-MBCsE.jpg",
    revealType: "scroll-image",
    revealSrc: "/images/live/pages/BodyBio-PDP-Fullpage.jpg",
  },
  {
    slug: "cousins-maine-lobster",
    name: "Cousins Maine Lobster",
    years: "+6",
    route: "/blogs/work/cousins-maine-lobster",
    summary:
      "Every Cousins storefront runs through us, including the Cousins Fried Seafood store and the franchise portal we built, which handles ordering, compliance, and training for roughly 70 locations. We created their multimillion dollar direct-to-consumer business where other agencies could not, and our events tooling keeps each franchise visible in its market.",
    tags: [
      "Franchise portal build & management",
      "Ordering & compliance systems",
      "Training systems",
      "Franchise events tooling",
      "DTC store build",
    ],
    backdropImage: "/images/live/pages/cml-work-preview.jpg",
    revealType: "video",
    revealSrc: "/videos/80cfd9cb143343f6bb7c42360cee5d46.mp4",
    revealPoster: "/images/live/pages/80cfd9cb143343f6bb7c42360cee5d46.thumbnail.0000000000.jpg",
  },
  {
    slug: "tillamook-country-smoker-jerky",
    name: "Tillamook Country Smoker",
    years: "+7",
    route: "/blogs/work/tillamook-country-smoker-jerky",
    summary:
      "We built the original store and have supported every launch since, including their recent rebrand. Day to day we support their marketing teams, especially email, and Bonde Bundles, our own app, lifts conversion and average order value with custom bundle builders.",
    tags: [
      "Full store rebrand",
      "Bonde bundles",
      "Klaviyo email marketing",
      "Ongoing dev & support",
    ],
    backdropImage: "/images/live/pages/Group_166.jpg",
    revealType: "video",
    revealSrc: "/videos/7b1ddde901274e7caa770685bd23bc55.mp4",
    revealPoster: "/images/live/pages/7b1ddde901274e7caa770685bd23bc55.thumbnail.0000000000.jpg",
  },
];

export const LIVE_REVIEWS_FULL: LiveReviewCard[] = [
  {
    id: "bodybio",
    client: "BodyBio",
    years: "+7",
    logo: "/images/live/pages/bodybio-2x.png",
    logoWidth: 383,
    logoHeight: 60,
    href: "/blogs/work/bodybio",
    leadPrefix: "",
    highlights: [
      { text: "We literally would not be where", bold: true },
      { text: " we are today " },
      { text: "if it weren't for Algominds", bold: true },
      { text: ". I cannot recommend them enough - they are " },
      {
        text: "attentive, highly professional, excellent communicators, quickly responsive",
        bold: true,
      },
      { text: ", and beyond helpful with their " },
      { text: "website strategy", bold: true },
      { text: " and " },
      { text: "development skills", bold: true },
      { text: ". I vetted other agencies and " },
      { text: "I am so happy", bold: true },
      { text: " I went with Algominds." },
    ],
  },
  {
    id: "cousins",
    client: "Cousins Maine Lobster",
    years: "+6",
    logo: "/images/live/pages/cousins-maine-lobster.png",
    logoWidth: 180,
    logoHeight: 48,
    href: "/blogs/work/cousins-maine-lobster",
    leadPrefix: "",
    highlights: [
      { text: "The Algominds team is always a pleasure to work with. They are " },
      { text: "creative to the core and relentlessly solution-focused", bold: true },
      {
        text: ", and always approach complex challenges with enthusiasm. Whether you're looking for web or Shopify development or migration, we'd recommend reaching out to the team at Algominds.",
      },
    ],
  },
  {
    id: "tillamook",
    client: "Tillamook Country Smoker",
    years: "+6",
    logo: "/images/live/pages/tcs-logo.png",
    logoWidth: 160,
    logoHeight: 48,
    href: "/blogs/work/tillamook-country-smoker-jerky",
    leadPrefix: "",
    highlights: [
      {
        text: "Algominds has done a great job overhauling and maintaining our brand website. Not only have they consistently and efficiently delivered, but they are ",
      },
      {
        text: "strategic thought partners who come with ideas and insight",
        bold: true,
      },
      { text: " on how to grow my DTC business." },
    ],
  },
  {
    id: "simms",
    client: "Simms Fishing",
    years: "+4",
    logo: "/images/live/pages/svg.png",
    logoWidth: 140,
    logoHeight: 24,
    href: "/blogs/work/simms-fishing-shopify-plus-cro",
    leadPrefix: "",
    highlights: [
      {
        text: "Super helpful and provided a solution where some others could not. We will definitely be working again together. ",
      },
      { text: "I'd trust them with any size project and highly recommend.", bold: true },
    ],
  },
  {
    id: "bhma",
    client: "Beverly Hills Motoring",
    years: "+7",
    logo: "/images/live/pages/bhmawhite.png",
    logoWidth: 180,
    logoHeight: 50,
    href: "/blogs/work/beverly-hills-motoring",
    leadPrefix: "",
    highlights: [
      { text: "The Algominds team does excellent work. ", bold: true },
      {
        text: "I found Algominds on Shopify Experts because I needed a custom project done to build my Shopify Store. Algominds could not have done a better job building, maintaining, and standing by the custom work they did for me. We work together now every week to improve conversion rates on the site and add new custom products. 10/10!",
      },
    ],
  },
  {
    id: "hustler",
    client: "Hustler Hollywood",
    years: "+5",
    logo: "/images/live/pages/hustler-logo-white.png",
    logoWidth: 160,
    logoHeight: 48,
    leadPrefix: "",
    highlights: [
      {
        text: "Algominds helped with the complete design and development of our website",
        bold: true,
      },
      {
        text: ", which was built on the Shopify platform. They established the overall design, both in terms of a fully responsive site and layout. Our product is quite complex, so we had to lay out and share information in a way that would be easy to follow for a consumer.",
      },
    ],
  },
  {
    id: "bsd-haus",
    client: "BSD Haus",
    logo: "/images/live/pages/Copy_of_HAUS_3_1.png",
    logoWidth: 180,
    logoHeight: 72,
    href: "/blogs/work/bsd-haus",
    leadPrefix: "",
    highlights: [
      { text: "Working with Algominds was " },
      { text: "seamless from consultation through implementation", bold: true },
      {
        text: ". We knew the vibe we wanted but not how to express it in web terms. the Algominds leadership team figured it all out. They brought ideas we didn't know we wanted that ",
      },
      { text: "strengthened customer trust and elevated our brand", bold: true },
      { text: ". Great people, and " },
      { text: "great at what they do", bold: true },
      { text: "." },
    ],
  },
];

export const EXTRA_WORK_GRID_CARDS: Record<"simms" | "stonsho", LiveWorkGridCard> = {
  simms: {
    slug: "simms-fishing-shopify-plus-cro",
    name: "Simms Fishing",
    years: "+4",
    route: "/blogs/work/simms-fishing-shopify-plus-cro",
    backdropImage: "/images/live/pages/simms-banner-1.png",
    revealType: "image",
    revealSrc: "/images/live/pages/simms-banner-1.png",
    services: [
      "Website development",
      "Application development",
      "Website design",
      "Fractional team",
      "Conversion rate optimization",
    ],
  },
  stonsho: {
    slug: "shopify-websites-for-automotive-brands",
    name: "Sto N Sho",
    route: "/blogs/work/shopify-websites-for-automotive-brands",
    backdropImage: "/images/live/pages/sto-n-sho-banner-2.png",
    revealType: "scroll-image",
    revealSrc: "/images/live/pages/StoNSho-Desktop-Homepage.png",
    services: [
      "Art direction",
      "Website design",
      "Website development",
      "Application development",
    ],
  },
};
