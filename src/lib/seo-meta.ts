export interface RouteSeoEntry {
  title: string;
  description: string;
  ogImage?: string;
  ogType?: "website" | "article";
  noIndex?: boolean;
}

export const NOINDEX_LEGAL_ROUTES = new Set<string>([
  "/policies/privacy-policy",
  "/pages/aa-privacy-policy",
  "/pages/data-handling",
  "/pages/accessibility-statement",
  "/pages/privacy-policy-draft-order-invoice-shop-app",
  "/pages/privacy-policy-b2b-wishlist-resource-project-planner-shop-application",
  "/pages/privacy-policy-bundle-goat-power-bundles-application",
  "/pages/privacy-policy-wholesale-goat-b2b-pricing-application",
]);

export const NOINDEX_MARKET_DOORWAY_ROUTES = new Set<string>([
  "/pages/los-angeles-shopify-agency",
]);

export function isNoIndexRoute(route: string): boolean {
  return (
    NOINDEX_LEGAL_ROUTES.has(route) ||
    NOINDEX_MARKET_DOORWAY_ROUTES.has(route) ||
    route.startsWith("/blogs/markets/shopify-plus-agency-")
  );
}

export const DUPLICATE_REDIRECT_ROUTES: Record<string, string> = {
  "/blogs/shopify-experts": "/blogs/shopify",
  "/blogs/shopify/shopify-shell": "/blogs/shopify/shopify-shell-enterprise-storefront-architecture",
  "/blogs/shopify/shopify-canvas": "/blogs/shopify/shopify-canvas-modular-campaign-pages",
  "/blogs/shopify/hire-someone-to-run-your-shopify-store":
    "/blogs/shopify/hiring-someone-to-run-your-shopify-store",
  "/blogs/work/conspire-agency-website": "/blogs/work",
};

export const ROUTE_SEO_META: Record<string, RouteSeoEntry> = {
  // === CORE PAGES ===
  "/": {
    title: "Shopify Agency London | AlgoMinds",
    description:
      "AlgoMinds is a Shopify agency London brands trust for Shopify Plus builds, migrations, CRO programs, and AI software engineering. Book a call today.",
    ogImage: "/og/home.png",
  },
  "/collections/services": {
    title: "Shopify Development Services | AlgoMinds",
    description:
      "Explore AlgoMinds Shopify development services: custom storefront builds, SEO-safe migrations, CRO, fractional teams, and custom apps. Scope a project.",
    ogImage: "/og/services.png",
  },
  "/pages/ai": {
    title: "AI Agent Development Company UK | AlgoMinds",
    description:
      "Partner with an AI agent development company UK brands rely on for Business Brain memory, synthetic storefront QA, and self-healing fixes. Book demo.",
    ogImage: "/og/ai.png",
  },
  "/pages/pricing": {
    title: "Shopify Agency Pricing UK | AlgoMinds",
    description:
      "Review transparent Shopify agency pricing UK models from AlgoMinds across fractional retainers, storefront builds, and focused weekly sprints. Book now.",
    ogImage: "/og/pricing.png",
  },
  "/pages/contact": {
    title: "Hire Shopify Agency | AlgoMinds",
    description:
      "Hire a Shopify agency for custom Shopify Plus builds, platform migrations, CRO programs, custom apps, or AI systems with AlgoMinds. Book your call now.",
    ogImage: "/og/contact.png",
  },
  "/blogs/work": {
    title: "Shopify Case Studies UK & Global Brands | AlgoMinds",
    description:
      "Browse AlgoMinds Shopify Plus case studies across Zia Tile, BodyBio, Cousins Maine Lobster, Portola Paints, and Omre. See how our builds drive revenue.",
    ogImage: "/og/work.png",
  },
  "/blogs/careers": {
    title: "Generative AI Engineer Jobs Remote | AlgoMinds",
    description:
      "Explore generative AI engineer jobs remote and Shopify engineering openings across our UK and Islamabad hybrid team at AlgoMinds. Apply directly online.",
    ogImage: "/og/careers.png",
  },
  "/partners": {
    title: "White Label Shopify Partner Program | AlgoMinds",
    description:
      "Join the AlgoMinds white label Shopify partner program across white-label pods, reseller models, referrals, and Shopify app affiliates. Apply today.",
    ogImage: "/og/partners.png",
  },
  "/partners/reseller": {
    title: "Reseller Partner Program Software | AlgoMinds",
    description:
      "Join the AlgoMinds reseller partner program software agencies use to sell Shopify Plus builds, CRO, and B2B apps with registered deal protection. Apply.",
    ogImage: "/og/reseller.png",
  },
  "/partners/white-label": {
    title: "White Label Shopify Development | AlgoMinds",
    description:
      "Scale your studio with white label Shopify development pods under mutual NDA, Slack, and GitHub repositories with senior engineers at AlgoMinds. Apply.",
    ogImage: "/og/white-label.png",
  },
  "/partners/referral": {
    title: "Referral Partner Program Agency | AlgoMinds",
    description:
      "Refer brands to the AlgoMinds referral partner program agency teams trust for 12-month deal protection and closed-deal fees with zero quotas. Refer now.",
    ogImage: "/og/referral.png",
  },
  "/partners/shopify-affiliate": {
    title: "Shopify Affiliate Partner Program | AlgoMinds",
    description:
      "Join the AlgoMinds Shopify affiliate partner track to earn recurring revenue share recommending Shopify Plus apps with joint client onboarding. Join now.",
    ogImage: "/og/shopify-affiliate.png",
  },
  "/campus-ambassador": {
    title: "Campus Ambassador Program Pakistan | AlgoMinds",
    description:
      "Join the AlgoMinds Campus Ambassador Program Pakistan network for university students connecting campuses with software engineers and mentors. Apply.",
    ogImage: "/og/campus-ambassador.png",
  },
  "/pages/reviews": {
    title: "Shopify Client Reviews & Testimonials UK | AlgoMinds",
    description:
      "Read client feedback from BodyBio, Cousins Maine Lobster, Tillamook Country Smoker, Simms Fishing, and BSD Haus on working with AlgoMinds long term.",
    ogImage: "/og/work.png",
  },
  "/pages/best-shopify-apps": {
    title: "Best Shopify Apps for B2B Stores | AlgoMinds",
    description:
      "Compare the best Shopify apps for wholesale onboarding, B2B project wishlists, draft order invoices, and tile coverage calculators from AlgoMinds. Try.",
    ogImage: "/og/best-shopify-apps.png",
  },
  "/pages/b2b-onboarding-wholesale": {
    title: "Shopify B2B Wholesale App | AlgoMinds",
    description:
      "Automate trade applications, resale certificate uploads, and one-click B2B company pricing using the AlgoMinds Shopify B2B wholesale app. Request setup.",
    ogImage: "/og/b2b-wholesale-app.png",
  },
  "/pages/b2b-wishlist-project-planner": {
    title: "Shopify Wishlist App for B2B | AlgoMinds",
    description:
      "Give trade buyers a Shopify wishlist app organized by room with shareable spec links, PDF quotes, and draft order checkout via AlgoMinds. View features.",
    ogImage: "/og/wishlist-app.png",
  },
  "/pages/draft-order-invoices": {
    title: "Shopify Draft Order Invoice App | AlgoMinds",
    description:
      "Send branded PDF quotes, PO fields, and payment links with the AlgoMinds Shopify draft order invoice app for B2B merchants. See how workflows run now.",
    ogImage: "/og/draft-order-invoice-app.png",
  },
  "/pages/tile-paint-calculator": {
    title: "Tile Calculator Shopify App | AlgoMinds",
    description:
      "Convert square footage and overage into exact tile boxes or two-coat paint cans with the AlgoMinds tile calculator Shopify app. Test calculator today.",
    ogImage: "/og/tile-calculator-app.png",
  },
  "/collections/all": {
    title: "Complete Shopify Services & Apps Catalog | AlgoMinds",
    description:
      "Browse the AlgoMinds directory of Shopify Plus development services, CRO sprints, migrations, and B2B Shopify apps. Compare plans and request scope.",
    ogImage: "/og/services.png",
  },
  "/blogs/shopify": {
    title: "Shopify Plus Engineering & CRO Blog UK | AlgoMinds",
    description:
      "Read senior AlgoMinds guides on Shopify Plus themes, SEO-safe platform migrations, ERP connectors, CRO audits, and B2B wholesale architecture right now.",
    ogImage: "/og/default.png",
  },
  "/blogs/markets": {
    title: "Global Shopify Markets Coverage UK & US | AlgoMinds",
    description:
      "AlgoMinds supports UK, US, and global Shopify Plus commerce brands with custom theme builds, ERP middleware, B2B portals, and CRO. Book strategy review.",
    ogImage: "/og/default.png",
  },
  "/blogs/shopify-application-development": {
    title: "Custom Shopify App Case Studies UK | AlgoMinds",
    description:
      "See how AlgoMinds builds custom Shopify Functions, Checkout UI extensions, and ERP apps powering high-volume DTC and B2B stores. Explore cases right now.",
    ogImage: "/og/service-apps.png",
  },
  "/blogs/shopify-application-development/health-supplements": {
    title: "Shopify for Health Supplement Apps UK | AlgoMinds",
    description:
      "Discover how AlgoMinds builds practitioner portals, quiz discovery engines, and subscription retention apps for health supplement brands. Book a review.",
    ogImage: "/og/service-apps.png",
    ogType: "article",
  },
  "/pages/los-angeles-shopify-agency": {
    title: "Shopify Plus Agency Los Angeles, CA | AlgoMinds",
    description:
      "Work directly with AlgoMinds senior Shopify Plus strategists, UI designers, and engineers serving UK and California DTC and B2B brands. Schedule a call.",
    ogImage: "/og/default.png",
    noIndex: true,
  },

  // === SERVICES (/products/[slug]) ===
  "/products/shopify-fractional-teams": {
    title: "Fractional Shopify Teams Retainer | AlgoMinds",
    description:
      "Replace fragmented freelancers with an AlgoMinds senior Shopify Plus squad spanning strategy, design, dev, CRO, and ERP integration. Start your trial.",
    ogImage: "/og/service-fractional.png",
  },
  "/products/shopify-websites": {
    title: "Custom Shopify Website Design & Build | AlgoMinds",
    description:
      "AlgoMinds designs and builds modular Shopify Plus storefronts engineered for customer trust, brand authority, and paid-traffic conversion. Scope yours.",
    ogImage: "/og/service-websites.png",
  },
  "/products/shopify-migration": {
    title: "Shopify Plus Migration Services | AlgoMinds",
    description:
      "Migrate from WooCommerce, Magento, BigCommerce, or Squarespace to Shopify Plus with strict 301 SEO preservation via AlgoMinds. Book strategy review now.",
    ogImage: "/og/service-migration.png",
  },
  "/products/custom-shopify-applications": {
    title: "Custom Shopify App Development | AlgoMinds",
    description:
      "Ship custom Shopify Functions, Polaris admin workflows, calculators, and NetSuite ERP bridges in weekly sprints with AlgoMinds. Scope your custom build.",
    ogImage: "/og/service-apps.png",
  },
  "/products/shopify-cro-agency": {
    title: "Shopify CRO Agency & A/B Testing | AlgoMinds",
    description:
      "Lift conversion rate and average order value with structured A/B testing, PDP design, and funnel analytics from AlgoMinds. Claim your free test audit.",
    ogImage: "/og/service-cro.png",
  },

  // === CAREERS (/blogs/careers/[slug]) ===
  "/blogs/careers/client-cro-strategist-project-manager": {
    title: "CRO Strategist & PM Career in UK Studio | AlgoMinds",
    description:
      "Lead CRO roadmaps, A/B test specs, and weekly sprint execution for ambitious Shopify Plus brands with AlgoMinds in Sevenoaks UK or Islamabad. Apply now.",
    ogImage: "/og/careers.png",
  },
  "/blogs/careers/senior-shopify-plus-engineer": {
    title: "Senior Shopify Plus Engineer Role in UK | AlgoMinds",
    description:
      "Build Online Store 2.0 modular themes, Shopify Functions, and custom Polaris TypeScript apps at AlgoMinds across UK and Islamabad. Send your portfolio.",
    ogImage: "/og/careers.png",
  },
  "/blogs/careers/senior-ecommerce-brand-ui-designer": {
    title: "Senior Shopify UI Designer Role Islamabad | AlgoMinds",
    description:
      "Craft showroom-grade Figma design systems, custom calculators, and mobile buying flows for global Shopify Plus brands with AlgoMinds. Apply directly now.",
    ogImage: "/og/careers.png",
  },
  "/blogs/careers/shopify-website-designer": {
    title: "Shopify Website Designer Job UK & Hybrid | AlgoMinds",
    description:
      "Design and implement bespoke editorial Shopify storefronts, modular campaign blocks, and CRO buy boxes at AlgoMinds UK and Islamabad. Apply with work.",
    ogImage: "/og/careers.png",
  },

  // === VERTICAL HUBS & WORK CASE STUDIES (/blogs/work/[slug]) ===
  "/blogs/work/shopify-websites-for-tile-paint-brands": {
    title: "Shopify for Tile & Paint Brands | AlgoMinds",
    description:
      "Build Shopify stores for tile and paint brands with square-foot box calculators, trade portals, sample workflows, and LTL freight from AlgoMinds. View.",
    ogImage: "/og/work.png",
  },
  "/blogs/work/supplement-health-product-shopify-websites": {
    title: "Shopify for Supplement Brands | AlgoMinds",
    description:
      "Launch high-converting health supplement storefronts on Shopify Plus featuring compliant PDPs, two-click subscriptions, and guided quizzes by AlgoMinds.",
    ogImage: "/og/work.png",
  },
  "/blogs/work/shopify-agency-for-cpg-and-food-brands": {
    title: "Shopify for Food & CPG Brands | AlgoMinds",
    description:
      "Scale perishable cold-chain shipping calendars, mix-and-match build-a-box bundles, and retail locators on Shopify Plus with AlgoMinds. Explore our work.",
    ogImage: "/og/work.png",
  },
  "/blogs/work/franchise-web-design-for-food-brands": {
    title: "Shopify for Food Franchises | AlgoMinds",
    description:
      "Unify multi-market truck schedules, local catering leads, and nationwide cold-chain shipping in one Shopify Plus franchise hub with AlgoMinds builds now.",
    ogImage: "/og/work.png",
  },
  "/blogs/work/shopify-websites-for-automotive-brands": {
    title: "Shopify for Automotive Brands | AlgoMinds",
    description:
      "Power 100k+ YMM vehicle fitment catalogs, multi-warehouse NetSuite inventory sync, and dealer wholesale portals on Shopify Plus with AlgoMinds studio.",
    ogImage: "/og/work.png",
  },
  "/blogs/work/shopify-agency-for-b2b-wholesale-brands": {
    title: "Shopify for B2B Wholesale Brands | AlgoMinds",
    description:
      "Architect Shopify Plus B2B catalogs, resale certificate onboarding, Net-30 invoices, and ERP order syncs with AlgoMinds. Explore B2B systems right now.",
    ogImage: "/og/work.png",
  },
  "/blogs/work/zia-tile": {
    title: "Zia Tile Shopify Build & B2B Calculator | AlgoMinds",
    description:
      "How AlgoMinds engineered Zia Tile's square-foot buy-box calculator, B2B trade program, LTL freight checkout, and arrival estimates on Shopify. Read case.",
    ogImage: "/og/work.png",
    ogType: "article",
  },
  "/blogs/work/cousins-maine-lobster": {
    title: "Cousins Maine Lobster Shopify Plus Build | AlgoMinds",
    description:
      "See how AlgoMinds built a 60-market real-time truck schedule locator and nationwide overnight cold-chain Shopify store for Cousins Maine Lobster. View.",
    ogImage: "/og/work.png",
    ogType: "article",
  },
  "/blogs/work/natures-answer-woocommerce-migration-to-shopify-plus-website": {
    title: "Nature's Answer WooCommerce Migration Case | AlgoMinds",
    description:
      "Read how AlgoMinds migrated 600+ botanical supplement SKUs from WooCommerce to Shopify Plus with zero SEO drop, AI quiz, and B2B onboarding. Read case.",
    ogImage: "/og/work.png",
    ogType: "article",
  },
  "/blogs/work/kinto": {
    title: "Kinto Mobile-First Shopify Plus Flagship | AlgoMinds",
    description:
      "Discover how AlgoMinds translated Kinto's minimal tableware aesthetic into a fast mobile-first Shopify Plus theme with modular campaign sections. View.",
    ogImage: "/og/work.png",
    ogType: "article",
  },
  "/blogs/work/heavenly-heat-saunas": {
    title: "Heavenly Heat Saunas Shopify Configurator | AlgoMinds",
    description:
      "How AlgoMinds designed a high-ticket sauna configurator with heater specs, white-glove freight clarity, and conversion UX on Shopify Plus. View project.",
    ogImage: "/og/work.png",
    ogType: "article",
  },
  "/blogs/work/bodybio": {
    title: "BodyBio Shopify Subscriptions & B2B Build | AlgoMinds",
    description:
      "Explore AlgoMinds' multi-year Shopify Plus work for BodyBio across DTC longevity subscriptions and gated clinical practitioner wholesale stores. View.",
    ogImage: "/og/work.png",
    ogType: "article",
  },
  "/blogs/work/simms-fishing-shopify-plus-cro": {
    title: "Simms Fishing Shopify Plus CRO Case Study | AlgoMinds",
    description:
      "See how AlgoMinds streamlined 36-size technical wader matrices and mobile bundle conversion paths for Simms Fishing on Shopify Plus. Explore the case.",
    ogImage: "/og/work.png",
    ogType: "article",
  },
  "/blogs/work/tillamook-country-smoker-jerky": {
    title: "Tillamook Country Smoker Shopify Rebuild | AlgoMinds",
    description:
      "Learn how AlgoMinds delivered Tillamook Country Smoker's 2025 Shopify Plus rebuild and custom mix-and-match flavor box subscriptions. Read more today.",
    ogImage: "/og/work.png",
    ogType: "article",
  },
  "/blogs/work/bsd-haus": {
    title: "BSD Haus Tile Calculator & Trade Store | AlgoMinds",
    description:
      "How AlgoMinds launched BSD Haus with hover room-scene photography, box coverage calculations, and B2B trade applications on Shopify Plus. Explore work.",
    ogImage: "/og/work.png",
    ogType: "article",
  },
  "/blogs/work/portola-paints": {
    title: "Portola Paints Two-Coat Shopify Calculator | AlgoMinds",
    description:
      "Discover how AlgoMinds created tactile swatch buying journeys and a two-coat paint container coverage calculator for Portola Paints on Shopify sites now.",
    ogImage: "/og/work.png",
    ogType: "article",
  },
  "/blogs/work/omre-shopify-website-cro": {
    title: "OMRE Longevity Shopify CRO +27% CVR Case | AlgoMinds",
    description:
      "See how AlgoMinds redesigned OMRE's regimen PDP buy box and clinical trust hierarchy to lift Shopify conversion rate by 27% and AOV by $15. Read case.",
    ogImage: "/og/work.png",
    ogType: "article",
  },
  "/blogs/work/western-welder-ecommerce-website": {
    title: "Western Welder Shopify Drop Redesign Case | AlgoMinds",
    description:
      "Explore how AlgoMinds rebuilt Western Welder Outfitting on Shopify Plus for fast mobile collection browsing and high-traffic apparel drops. Read case.",
    ogImage: "/og/work.png",
    ogType: "article",
  },
  "/blogs/work/cherrystone-aqua-farms": {
    title: "Cherrystone Aqua Farms Perishable Shopify | AlgoMinds",
    description:
      "How AlgoMinds launched cold-chain shellfish ordering with automated carrier cutoff rules and chef B2B pricing for Cherrystone Aqua Farms. Read the case.",
    ogImage: "/og/work.png",
    ogType: "article",
  },
  "/blogs/work/pkay-metal": {
    title: "P. Kay Metal Industrial B2B Shopify Store | AlgoMinds",
    description:
      "Read how AlgoMinds built technical alloy catalogs, SDS downloads, and Net-30 RFQ workflows on Shopify for industrial leader P. Kay Metal case studies.",
    ogImage: "/og/work.png",
    ogType: "article",
  },
  "/blogs/work/embodied-moxie": {
    title: "Embodied Moxie Editorial Lookbook Shopify | AlgoMinds",
    description:
      "See how AlgoMinds fused editorial lookbook storytelling with shoppable outfit drawers and lifecycle capture for Embodied Moxie stores. Read the story.",
    ogImage: "/og/work.png",
    ogType: "article",
  },
  "/blogs/work/beverly-hills-motoring": {
    title: "Beverly Hills Motoring Fitment Shopify | AlgoMinds",
    description:
      "How AlgoMinds built a 100k+ pattern YMM car-cover fitment finder and custom crest embroidery configurator on Shopify Plus for BHMA. View the case study.",
    ogImage: "/og/work.png",
    ogType: "article",
  },
  "/blogs/work/last-island": {
    title: "Last Island Specialty Food Shopify Build | AlgoMinds",
    description:
      "Explore how AlgoMinds designed a flavor-first Shopify storefront with curated pantry bundle merchandising for Last Island. Read the full case study now.",
    ogImage: "/og/work.png",
    ogType: "article",
  },
  "/blogs/work/elway-capital-corporate-website": {
    title: "Elway Capital Editorial Corporate Website | AlgoMinds",
    description:
      "Discover how AlgoMinds engineered a disciplined institutional web flagship and partner portal experience for Elway Capital. Review the full case study.",
    ogImage: "/og/work.png",
    ogType: "article",
  },
  "/blogs/work/breathe-conversational-ai-shopping-assistant-for-shopify": {
    title: "Breathe Conversational AI App for Shopify | AlgoMinds",
    description:
      "How AlgoMinds engineered Breathe—a catalog-grounded AI shopping assistant using live Shopify Storefront metafields with inline variant cart chips. View.",
    ogImage: "/og/work.png",
    ogType: "article",
  },
  "/blogs/work/stonsho-shopify-plus-website": {
    title: "STONSHO Part Finder Shopify Plus Store | AlgoMinds",
    description:
      "Read how AlgoMinds migrated STONSHO off WordPress onto Shopify Plus with a vehicle part finder, DTC sales, and dealer wholesale portals. View the work.",
    ogImage: "/og/work.png",
    ogType: "article",
  },
  "/blogs/work/johnny-fairways-shopify-build-case-study": {
    title: "Johnny Fairways Shopify Launch Case Study | AlgoMinds",
    description:
      "How AlgoMinds launched golf headwear brand Johnny Fairways on a modular Shopify build followed by ongoing fractional growth support. Explore the work.",
    ogImage: "/og/work.png",
    ogType: "article",
  },
  "/blogs/work/bramble-kids": {
    title: "Bramble Kids Shopify Store Launch Case | AlgoMinds",
    description:
      "See how AlgoMinds combined playful art direction with conversion-focused bundle pathways for Bramble Kids' first Shopify launch. Explore case right now.",
    ogImage: "/og/work.png",
    ogType: "article",
  },
  "/blogs/work/cousins-fried-seafood": {
    title: "Cousins Fried Seafood Shopify Flagship | AlgoMinds",
    description:
      "Explore how AlgoMinds built a custom Shopify storefront with market schedules and Toast ordering links for Cousins Fried Seafood. Explore the full case.",
    ogImage: "/og/work.png",
    ogType: "article",
  },
  "/blogs/work/method-race-wheels": {
    title: "Method Race Wheels YMM Fitment on Shopify | AlgoMinds",
    description:
      "How AlgoMinds engineered Year-Make-Model wheel search, bolt pattern filtering, and cart fitment validation for Method Race Wheels on Shopify right now.",
    ogImage: "/og/work.png",
    ogType: "article",
  },
  "/blogs/work/impact-canopy": {
    title: "Impact Canopy Shopify B2B Quotes System | AlgoMinds",
    description:
      "Read how AlgoMinds built custom Shopify B2B quoting and freight workflows for Impact Canopy's commercial tent and banner storefront. Read more right now.",
    ogImage: "/og/work.png",
    ogType: "article",
  },
  "/blogs/work/plura-coffee": {
    title: "Plura Coffee Subscription Shopify Build | AlgoMinds",
    description:
      "See how AlgoMinds crafted Plura Coffee's editorial Shopify store featuring interactive consumption-based coffee subscription calculators. View the work.",
    ogImage: "/og/work.png",
    ogType: "article",
  },
  "/blogs/shopify-application-development/level": {
    title: "Level Custom Shopify Functions App (+30% CVR) | AlgoMinds",
    description:
      "Read how AlgoMinds replaced heavy theme scripts with native Shopify Functions and Cart Transforms for Level, lifting storefront conversion rate 30% today.",
    ogImage: "/og/services.png",
    ogType: "article",
  },
  "/blogs/shopify-application-development/bonde-complete-growth-engine-app-for-shopify": {
    title: "Bonde Subscriptions & Bundles App Study | AlgoMinds",
    description:
      "Discover how AlgoMinds built Bonde natively on Shopify Subscription Contracts for zero transaction fees and Mix-and-Match Build-A-Box packs right now.",
    ogImage: "/og/bonde-app.png",
    ogType: "article",
  },

  // === BLOG ARTICLES (/blogs/shopify/[slug]) ===
  "/blogs/shopify/shopify-shell-enterprise-storefront-architecture": {
    title: "Shopify Shell: What It Does & When to Use | AlgoMinds",
    description:
      "Hands-on AlgoMinds review of Shopify Shell: what Sidekick can build today, metaobject storage limits, and when custom storefront apps perform far better.",
    ogImage: "/og/default.png",
    ogType: "article",
  },
  "/blogs/shopify/shopify-canvas-modular-campaign-pages": {
    title: "Shopify Canvas: Modular Pages Without Dev | AlgoMinds",
    description:
      "Learn how AlgoMinds uses modular Shopify theme blocks and Shopify Canvas safely without breaking typography, app embeds, or future theme upgrades today.",
    ogImage: "/og/default.png",
    ogType: "article",
  },
  "/blogs/shopify/hiring-someone-to-run-your-shopify-store": {
    title: "Hiring Shopify Talent: In-House vs Team | AlgoMinds",
    description:
      "Compare freelancers, generalist agencies, and dedicated fractional Shopify Plus squads in AlgoMinds' practical 2026 hiring guide for growing stores now.",
    ogImage: "/og/default.png",
    ogType: "article",
  },
  "/blogs/shopify/shopify-plus-b2b": {
    title: "Shopify Plus B2B Guide for Merchants 2026 | AlgoMinds",
    description:
      "Compare native Shopify Companies, wholesale price catalogs, and custom B2B onboarding + Draft Order invoice workflows with AlgoMinds engineering notes.",
    ogImage: "/og/default.png",
    ogType: "article",
  },
  "/blogs/shopify/ai-seo-for-shopify": {
    title: "AI SEO & AEO for Shopify Stores Guide 2026 | AlgoMinds",
    description:
      "Learn what Shopify handles automatically for AI shopping feeds vs the technical schema, pricing transparency, and crawl improvements AlgoMinds builds.",
    ogImage: "/og/default.png",
    ogType: "article",
  },
  "/blogs/shopify/hiring-a-shopify-marketing-agency-in-2026-notes-from-shopify-plus-website-agency": {
    title: "Shopify Agency Cost & Hiring Notes 2026 | AlgoMinds",
    description:
      "Transparent notes from AlgoMinds on evaluating Shopify Plus retainers, custom build scopes, paid media handoffs, and direct engineering ownership today.",
    ogImage: "/og/default.png",
    ogType: "article",
  },
  "/blogs/shopify/horizon-ai-powered-drag-and-drop-components-block-enabled-theme-from-shopify-summer-25-edition": {
    title: "Horizon Shopify Theme Modular Blocks Guide | AlgoMinds",
    description:
      "How AlgoMinds structures nestable Shopify Horizon theme blocks so marketing teams compose fast, high-converting landing pages without JS script bloat.",
    ogImage: "/og/default.png",
    ogType: "article",
  },
  "/blogs/shopify/netsuite-erp-sync-for-eight-and-nine-figure-shopify-plus-stores": {
    title: "NetSuite ERP Sync for Shopify Plus Scale | AlgoMinds",
    description:
      "Prevent rate-limit failures and overselling with AlgoMinds queue-backed architecture patterns for NetSuite, Dynamics 365, and Shopify Plus orders now.",
    ogImage: "/og/default.png",
    ogType: "article",
  },
  "/blogs/shopify/simgym-synthetic-shoppers-and-self-healing-storefronts": {
    title: "SimGym Synthetic Shoppers QA Guide Shopify | AlgoMinds",
    description:
      "See how AlgoMinds pairs synthetic desktop and mobile storefront monitoring with strict production guardrails to catch silent filter and cart issues now.",
    ogImage: "/og/default.png",
    ogType: "article",
  },
  "/blogs/shopify/free-tile-and-paint-calculator-app-launch-for-shopify": {
    title: "Free Tile & Paint Calculator Shopify Launch | AlgoMinds",
    description:
      "Discover AlgoMinds' free Shopify app converting room square footage and cut overage directly into whole tile boxes and paint cans inside product pages.",
    ogImage: "/og/default.png",
    ogType: "article",
  },
  "/blogs/shopify/shopify-editions-summer-2025-insights-from-a-leading-shopify-agency": {
    title: "Shopify Editions Checkout & B2B Shifts | AlgoMinds",
    description:
      "Key engineering takeaways from AlgoMinds on replacing legacy checkout.liquid scripts with Shopify Functions, Cart Transforms, and modern B2B websites.",
    ogImage: "/og/default.png",
    ogType: "article",
  },
  "/blogs/shopify/cold-chain-perishable-checkout-rules-on-shopify-plus": {
    title: "Perishable Shipping & Cold-Chain Shopify | AlgoMinds",
    description:
      "Prevent weekend dry-ice spoilage with dynamic delivery cutoff calendars and transit rules engineered by AlgoMinds for CPG and specialty food stores now.",
    ogImage: "/og/default.png",
    ogType: "article",
  },
  "/blogs/shopify/brands-we-d-love-to-build-on-shopify-in-2026": {
    title: "Top Enterprise Brands Ideal for Shopify | AlgoMinds",
    description:
      "AlgoMinds breaks down five iconic consumer brands and shows how modular Shopify Plus design and subscription systems eliminate digital checkout drag now.",
    ogImage: "/og/default.png",
    ogType: "article",
  },
  "/blogs/shopify/custom-shopify-website-themes": {
    title: "Custom Shopify Themes vs Premium Themes | AlgoMinds",
    description:
      "Decide when to customize an existing Shopify theme vs build a bespoke Shopify Plus storefront from scratch with AlgoMinds budget and timeline insights.",
    ogImage: "/og/default.png",
    ogType: "article",
  },
  "/blogs/shopify/how-ai-assistants-choose-products-to-recommend": {
    title: "How AI Assistants Recommend Products 2026 | AlgoMinds",
    description:
      "Evidence-backed research by AlgoMinds on Google Shopping Graph feeds, visible prices, third-party citations, and how ChatGPT ranks store products now.",
    ogImage: "/og/default.png",
    ogType: "article",
  },
  "/blogs/shopify/how-to-sell-samples-on-shopify": {
    title: "How to Sell Samples on Shopify Without Abuse | AlgoMinds",
    description:
      "Compare variant, linked-SKU, and Function-capped sample workflows for tile, paint, and swatch brands inside AlgoMinds' Shopify Plus implementation now.",
    ogImage: "/og/default.png",
    ogType: "article",
  },
  "/blogs/shopify/migrate-from-squarespace-to-shopify": {
    title: "Migrate Squarespace to Shopify SEO Guide | AlgoMinds",
    description:
      "Move products, customers, and URL equity from Squarespace onto clean Online Store 2.0 Shopify architecture without ranking drops via AlgoMinds studio.",
    ogImage: "/og/default.png",
    ogType: "article",
  },
  "/blogs/shopify/migrate-from-wordpress-to-shopify": {
    title: "Migrate WooCommerce to Shopify SEO Playbook | AlgoMinds",
    description:
      "Step-by-step WooCommerce and WordPress migration playbook from AlgoMinds covering 301 redirect mapping, 2,048 variants, B2B catalogs, and launch testing.",
    ogImage: "/og/default.png",
    ogType: "article",
  },
  "/blogs/shopify/native-a-b-testing-on-shopify-how-rollouts-works-and-what-it-cant-do-yet": {
    title: "Shopify Rollouts Native A/B Testing Guide | AlgoMinds",
    description:
      "Understand what Shopify Rollouts natively A/B tests across themes and checkout vs when dedicated CRO tooling still makes sense, reviewed by AlgoMinds.",
    ogImage: "/og/default.png",
    ogType: "article",
  },
  "/blogs/shopify/netsuite-shopify-connector": {
    title: "NetSuite Shopify Connector Cost & Custom API | AlgoMinds",
    description:
      "Compare Oracle NetSuite Connector, Celigo, iPaaS tools, and custom API integrations with AlgoMinds real-world ERP, kit, and 3PL sync notes right here.",
    ogImage: "/og/default.png",
    ogType: "article",
  },
  "/blogs/shopify/shopify-agency-cost": {
    title: "How Much Does a Shopify Agency Cost 2026 | AlgoMinds",
    description:
      "Benchmark real Shopify agency pricing tiers for retainers, full storefront rebuilds, custom apps, and migration projects with AlgoMinds cost breakdown.",
    ogImage: "/og/default.png",
    ogType: "article",
  },
  "/blogs/shopify/shopify-analytics-showdown-northbeam-vs-triple-whale-vs-elevar": {
    title: "Northbeam vs Triple Whale vs Elevar Guide | AlgoMinds",
    description:
      "AlgoMinds compares Northbeam MMM, Triple Whale dashboards, and Elevar server-side event tracking for accurate Shopify Plus paid media attribution now.",
    ogImage: "/og/default.png",
    ogType: "article",
  },
  "/blogs/shopify/shopify-cross-device-cart-sync": {
    title: "Shopify Cross-Device Cart Sync QA Guide | AlgoMinds",
    description:
      "Inspect how Shop cross-device cart sync affects custom cart drawers, B2B pricing tags, Klaviyo recovery flows, and session reporting via AlgoMinds now.",
    ogImage: "/og/default.png",
    ogType: "article",
  },
  "/blogs/shopify/shopify-draft-order-invoices-for-b2b": {
    title: "Shopify Draft Order Invoices for B2B Guide | AlgoMinds",
    description:
      "Learn how to create, send, automate payment reminders on, and export branded PDF quotes for Shopify B2B draft order invoices using AlgoMinds apps now.",
    ogImage: "/og/default.png",
    ogType: "article",
  },
  "/blogs/shopify/shopify-simgym-test-your-store-with-ai-shoppers-before-the-real-ones-show-up": {
    title: "Shopify SimGym AI Store Testing Deep Dive | AlgoMinds",
    description:
      "Explore how Shopify SimGym simulates shopper personas before launches, what checkout flows remain untested, and how AlgoMinds pairs it with CRO today.",
    ogImage: "/og/default.png",
    ogType: "article",
  },
  "/blogs/shopify/simplify-shopify-plus-b2b-onboarding-with-wholesale-goat": {
    title: "Automate Shopify Plus B2B Trade Onboarding | AlgoMinds",
    description:
      "Streamline wholesale registrations, resale certificate collection, and automated Shopify Company profile creation using AlgoMinds Onboarding & Wholesale.",
    ogImage: "/og/default.png",
    ogType: "article",
  },
  "/blogs/shopify/the-complete-guide-to-shopify-cro-how-a-specialized-agency-drives-30-revenue-growth": {
    title: "Complete Guide to Shopify CRO & ROI Testing | AlgoMinds",
    description:
      "Discover how AlgoMinds structures statistically reliable Shopify A/B tests, mobile PDP hierarchies, and funnel audits to lift paid acquisition ROI now.",
    ogImage: "/og/default.png",
    ogType: "article",
  },
  "/blogs/shopify/why-a-cro-design-audit-is-better-than-a-full-rebuild-for-your-shopify-store": {
    title: "Shopify CRO Audit vs Full Website Rebuild | AlgoMinds",
    description:
      "Know when a targeted CRO design audit beats a full Shopify theme rebuild on cost, speed to launch, and SEO risk with AlgoMinds' complete decision guide.",
    ogImage: "/og/default.png",
    ogType: "article",
  },
  "/blogs/shopify/wishlist-b2b-project-planner-shopify-application": {
    title: "B2B Wishlist Planner App for Shopify Trade | AlgoMinds",
    description:
      "Enable interior designers and contractors to group materials by room, share PDF project quotes, and check out via Draft Orders with AlgoMinds right now.",
    ogImage: "/og/default.png",
    ogType: "article",
  },

  // === NOINDEX LEGAL / PRIVACY POLICIES ===
  "/policies/privacy-policy": {
    title: "Privacy Policy & Data Protection | AlgoMinds",
    description:
      "AlgoMinds Ltd UK GDPR, Global Privacy Control, and Shopify application sub-processor privacy disclosures covering algomindsltd.com and merchant apps.",
    noIndex: true,
  },
  "/pages/aa-privacy-policy": {
    title: "Affiliate Analytics App Privacy Policy | AlgoMinds",
    description:
      "Privacy disclosures for AlgoMinds Affiliate eCommerce Analytics covering order tracking, consent, UK GDPR rules, and merchant data retention policies.",
    noIndex: true,
  },
  "/pages/data-handling": {
    title: "Data Handling & Security Practices | AlgoMinds",
    description:
      "Overview of AlgoMinds engagement records, sub-processor governance, encryption lifecycle, and deletion procedures at contract completion.",
    noIndex: true,
  },
  "/pages/accessibility-statement": {
    title: "WCAG 2.1 AA Accessibility Statement | AlgoMinds",
    description:
      "AlgoMinds accessibility commitment, built-in assistive preferences drawer, and direct UK/Pakistan accessibility support channels on algomindsltd.com.",
    noIndex: true,
  },
  "/pages/privacy-policy-draft-order-invoice-shop-app": {
    title: "Privacy Policy: Draft Order Invoice App | AlgoMinds",
    description:
      "Privacy notice for AlgoMinds Draft Order Invoices Shopify application covering customer order data, PDF quote exports, and Shopify POS records.",
    noIndex: true,
  },
  "/pages/privacy-policy-b2b-wishlist-resource-project-planner-shop-application": {
    title: "Privacy Policy: B2B Wishlist Planner App | AlgoMinds",
    description:
      "Privacy notice for AlgoMinds B2B Wishlist Project Planner Shopify application covering project boards, PDF quotes, and saved catalog specifications.",
    noIndex: true,
  },
  "/pages/privacy-policy-bundle-goat-power-bundles-application": {
    title: "Privacy Policy: Power Bundles Shopify App | AlgoMinds",
    description:
      "Privacy notice for AlgoMinds Power Bundles / Bonde Shopify application covering store bundle rules, catalog syncs, and merchant account security.",
    noIndex: true,
  },
  "/pages/privacy-policy-wholesale-goat-b2b-pricing-application": {
    title: "Privacy Policy: B2B Wholesale Pricing App | AlgoMinds",
    description:
      "Privacy notice for AlgoMinds Wholesale Onboarding and B2B Pricing Shopify application covering trade registration data and encrypted resale files.",
    noIndex: true,
  },

  // === NOINDEX / 301-REDIRECTED DUPLICATES ===
  "/blogs/shopify-experts": {
    title: "Shopify Growth & Architecture Insights | AlgoMinds",
    description:
      "Read curated AlgoMinds articles on Shopify Plus theme architecture, B2B wholesale systems, ERP connectors, and CRO experimentation. Browse all posts.",
    noIndex: true,
  },
  "/blogs/shopify/shopify-shell": {
    title: "Shopify Shell: Enterprise Review Guide | AlgoMinds",
    description:
      "Canonical guide moved to AlgoMinds Shopify Shell Enterprise Storefront Architecture overview. Read our hands-on Sidekick and Shopify app findings.",
    noIndex: true,
    ogType: "article",
  },
  "/blogs/shopify/shopify-canvas": {
    title: "Shopify Canvas: Modular Store Blocks | AlgoMinds",
    description:
      "Canonical guide moved to AlgoMinds Shopify Canvas Modular Campaign Pages deep dive. Read how modular design blocks protect brand consistency today.",
    noIndex: true,
    ogType: "article",
  },
  "/blogs/shopify/hire-someone-to-run-your-shopify-store": {
    title: "Hire Someone to Run Your Shopify Store | AlgoMinds",
    description:
      "Canonical guide moved to AlgoMinds Hiring Shopify Talent comparison. Evaluate freelancers, generalist agencies, and dedicated senior teams today.",
    noIndex: true,
    ogType: "article",
  },
  "/blogs/work/conspire-agency-website": {
    title: "Shopify Agency Case Studies Directory | AlgoMinds",
    description:
      "Archived agency build case study. Explore AlgoMinds' active portfolio of custom Shopify Plus builds, migrations, B2B apps, and CRO programs now.",
    noIndex: true,
  },
};

export function getCityMarketSeo(city: string, state: string, stateAbbr: string): RouteSeoEntry {
  // Exact 50-60 total title chars (" | AlgoMinds" = 12 chars -> base target 38..48)
  const titleCandidates = [
    `Shopify Plus Agency in ${city}, ${stateAbbr}`,
    `Shopify Plus Development in ${city}, ${stateAbbr}`,
    `Shopify Agency in ${city}, ${state}`,
    `Shopify Design & Build in ${city}, ${stateAbbr}`,
  ];
  const base =
    titleCandidates.find((c) => c.length >= 38 && c.length <= 48) ||
    titleCandidates[0].slice(0, 48).trim();
  const title = `${base} | AlgoMinds`;

  // Exact 150-160 chars description
  const descCandidates = [
    `AlgoMinds delivers custom Shopify Plus builds, CRO testing, B2B wholesale portals, and ERP integrations for ${city}, ${state} brands. Book your call today.`,
    `AlgoMinds delivers custom Shopify Plus builds, CRO testing, B2B wholesale portals, and NetSuite ERP syncs for ${city}, ${state} commerce teams. Book a call.`,
    `AlgoMinds builds custom Shopify Plus storefronts, CRO programs, B2B portals, and ERP integrations for ${city}, ${state} commerce teams today. Book a call.`,
    `Work with AlgoMinds for custom Shopify Plus development, CRO split testing, B2B wholesale portals, and NetSuite syncs in ${city}, ${state}. Book a call now.`,
    `Work directly with AlgoMinds for custom Shopify Plus development, CRO split testing, B2B portals, and ERP syncs in ${city}, ${state}. Schedule a call now.`,
  ];
  const matched =
    descCandidates.find((d) => d.length >= 150 && d.length <= 160) ||
    descCandidates[0].slice(0, 159).replace(/\s+\S*$/, "") + ".";

  return {
    title,
    description: matched,
    ogImage: "/og/default.png",
    noIndex: true,
  };
}

export function getSeoForRoute(
  path: string,
  fallback?: { title: string; description: string; ogType?: "website" | "article" }
): RouteSeoEntry {
  const hit = ROUTE_SEO_META[path];
  if (hit) return hit;
  return {
    title: fallback?.title || "Shopify Plus Agency UK & Global | AlgoMinds",
    description:
      fallback?.description ||
      "AlgoMinds is a Shopify Plus engineering, CRO, migration, and AI enablement agency operating across Sevenoaks UK and Islamabad. Book a call today.",
    ogType: fallback?.ogType,
    noIndex: isNoIndexRoute(path) || path in DUPLICATE_REDIRECT_ROUTES,
  };
}
