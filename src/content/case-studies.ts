import { z } from "zod";
import { caseStudySchema, type CaseStudyItem } from "./types";

const RAW_CASE_STUDIES: CaseStudyItem[] = [
  {
    slug: "zia-tile",
    route: "/blogs/work/zia-tile",
    client: "Zia Tile",
    category: "work",
    vertical: "Tile & Home Renovation",
    tenureBadge: "+6 years partnered",
    headline: "Trade program, coverage calculator, arrival estimates, and LTL freight.",
    summary:
      "Daily Shopify Plus design, development, and custom application engineering since the flagship build—turning artisanal Moroccan zellige and cement tile into an effortless D2C and B2B trade buying experience.",
    challenge:
      "Ordering handcrafted tile online failed when buyers had to manually divide room dimensions by irregular box coverage (2.3 sq ft/box), estimate cuts and breakage, calculate heavy pallet LTL freight, or email reps for designer trade pricing.",
    solution:
      "We engineered an embedded square-footage coverage calculator directly inside the Product Buy Box, automated B2B trade account onboarding with resale certificate capture, added live transit arrival estimates + warehouse will-call pickup, and unified ADA & privacy telemetry.",
    outcomes: [
      "+6 years continuous daily development partnership since initial flagship launch",
      "Dramatically reduced short orders & partial-pallet LTL return friction via +15% overage defaults",
      "Launched the B2B Onboarding & Wishlist systems that spun out into Algominds's public Shopify App Suite",
    ],
    deliverables: [
      "Website design & development",
      "Checkout-critical software",
      "Arrival estimates",
      "LTL freight",
      "Warehouse pickup",
      "Trade program",
      "ADA & privacy compliance",
      "Attribution setup",
    ],
    liveUrlLabel: "ziatile.com",
    image: "/images/mockups/zia-tile.webp",
    desktopImage: "/images/mockups/zia-tile-desktop.webp",
    mobileImage: "/images/mockups/zia-tile-mobile.webp",
    tint: "#1F4F48",
    quote: {
      text: "Algominds builds with real operational empathy—the calculator, freight logic, and trade portals actually reflect how tile is bought and shipped.",
      author: "Zia Tile Team",
      role: "Operations & Trade Leadership",
    },
    featuredOnHome: true,
  },
  {
    slug: "cousins-maine-lobster",
    route: "/blogs/work/cousins-maine-lobster",
    client: "Cousins Maine Lobster",
    category: "work",
    vertical: "Food Franchises & CPG",
    tenureBadge: "+6 years partnered",
    headline: "60-market real-time truck schedule sync paired with nationwide cold-chain eCommerce.",
    summary:
      "Unified nationwide overnight lobster roll kit shipping with a hyper-local ZIP/city truck finder serving over 60 roving franchise territories across the United States.",
    challenge:
      "Local food truck followers needed real-time 7-day shift schedules and preorder triggers per metro area, while nationwide fans wanted overnight dry-ice seafood kits delivered straight to their door.",
    solution:
      "Architected a high-speed edge-synced truck locator calendar connected to regional franchise schedules alongside cold-chain Shopify Plus checkout and franchise market landing pages.",
    outcomes: [
      "+6 years partnered across franchise growth and national CPG scaling",
      "60+ metro markets served in one cohesive mobile-first location finder",
      "Merged local restaurant traffic seamlessly with high-AOV overnight shipping kits",
    ],
    deliverables: [
      "Shopify Plus flagship architecture",
      "Real-time 60-market truck locator",
      "Cold-chain shipping cutoff logic",
      "Franchise territory SEO framework",
      "Fractional ongoing development",
    ],
    liveUrlLabel: "cousinsmainelobster.com",
    image: "/images/mockups/cousins-maine-lobster.webp",
    desktopImage: "/images/mockups/cousins-maine-lobster-desktop.webp",
    mobileImage: "/images/mockups/cousins-maine-lobster-mobile.webp",
    tint: "#D8432B",
    featuredOnHome: true,
  },
  {
    slug: "natures-answer-woocommerce-migration-to-shopify-plus-website",
    route: "/blogs/work/natures-answer-woocommerce-migration-to-shopify-plus-website",
    client: "Nature's Answer",
    category: "work",
    vertical: "Health & Supplements",
    tenureBadge: "Enterprise Migration",
    headline: "600+ SKU WooCommerce migration to Shopify Plus with AI quiz and B2B wholesale.",
    summary:
      "Migrated an established 1972 New York botanical supplement pioneer from bottlenecked WooCommerce infrastructure onto scalable Shopify Plus with zero organic traffic loss.",
    challenge:
      "Over 600 botanical SKUs, legacy WordPress/WooCommerce plugins, complex compliance labels, and separate B2B practitioner portals were slowing mobile page loads and hamstringing marketing campaigns.",
    solution:
      "Executed an airtight SEO-safe WooCommerce-to-Shopify Plus migration, engineered fast collection filtering, launched an AI-powered supplement finder quiz, and deployed unified B2B wholesale onboarding and recurring subscriptions.",
    outcomes: [
      "Clean zero-drop organic SEO cutover across 600+ herbal extract SKUs",
      "Sub-second faceted mobile navigation and guided quiz recommendation engine",
      "Consolidated D2C retail and wholesale practitioner operations on Shopify Plus",
    ],
    deliverables: [
      "Shopify migration",
      "Website design & development",
      "Shopify B2B wholesale app",
      "B2B onboarding system",
      "Large catalog filtering",
      "AI-powered quiz",
      "Subscription strategy",
    ],
    liveUrlLabel: "naturesanswer.com",
    image: "/images/mockups/natures-answer-woocommerce-migration-to-shopify-plus-website.webp",
    desktopImage:
      "/images/mockups/natures-answer-woocommerce-migration-to-shopify-plus-website-desktop.webp",
    mobileImage:
      "/images/mockups/natures-answer-woocommerce-migration-to-shopify-plus-website-mobile.webp",
    tint: "#2A3E24",
    featuredOnHome: true,
  },
  {
    slug: "kinto",
    route: "/blogs/work/kinto",
    client: "Kinto",
    category: "work",
    vertical: "Homeware & Lifestyle",
    tenureBadge: "Design Flagship",
    headline: "Restrained Japanese tableware and pour-over design engineered for 70%+ mobile traffic.",
    summary:
      "Translated Kinto's tactile minimalism into an editorial Shopify Plus flagship that treats the smartphone as the primary showroom without sacrificing visual calm.",
    challenge:
      "With over 70% of traffic arriving on mobile devices, oversized studio photography and generic themes made product specifications, thermal capacities, and replacement parts hard to shop on small screens.",
    solution:
      "Built a mobile-first Horizon / OS 2.0 modular theme system with sub-second collection filtering, architectural typography, size comparison diagrams, and quick-add ritual sets.",
    outcomes: [
      "Mobile-first architecture tuned for >70% smartphone visitor share",
      "Preserved refined editorial whitespace alongside crisp conversion ergonomics",
      "Modular block theme empowering Kinto's internal team to publish seasonal campaigns rapidly",
    ],
    deliverables: [
      "Art direction & UI/UX design",
      "Mobile-first Shopify Plus theme",
      "Modular block editorial CMS",
      "Sub-second PLP filtering",
    ],
    liveUrlLabel: "kinto-usa.com",
    image: "/images/mockups/kinto.webp",
    desktopImage: "/images/mockups/kinto-desktop.webp",
    mobileImage: "/images/mockups/kinto-mobile.webp",
    tint: "#4A4842",
    featuredOnHome: true,
  },
  {
    slug: "heavenly-heat-saunas",
    route: "/blogs/work/heavenly-heat-saunas",
    client: "Heavenly Heat Saunas",
    category: "work",
    vertical: "Home Renovation & Wellness",
    tenureBadge: "High-AOV Flagship",
    headline: "Custom $5,000+ infrared and traditional sauna configurator with freight clarity.",
    summary:
      "Engineered a high-trust research and configuration storefront for handcrafted zero-VOC cedar and hemlock saunas ranging from $3,500 to $12,000+.",
    challenge:
      "High-ticket sauna buyers worry about electrical requirements, room dimensions, EMF testing disclosures, and liftgate freight delivery—causing hesitation at checkout.",
    solution:
      "Created an interactive capacity, heater (Harvia vs full-spectrum), and chromotherapy configurator paired with downloadable spec sheets, white-glove delivery estimators, and financing clarity.",
    outcomes: [
      "Lifted high-AOV self-serve checkout confidence across 1- to 5-person cabin models",
      "Streamlined heater, wood species, and voltage compatibility inside one clean PDP",
      "Reduced pre-sale engineering support tickets through upfront spec transparency",
    ],
    deliverables: [
      "Shopify Plus flagship build",
      "Interactive sauna & heater configurator",
      "Custom LTL & white-glove freight UX",
      "Spec-sheet document architecture",
    ],
    liveUrlLabel: "heavenlyheatsaunas.com",
    image: "/images/mockups/heavenly-heat-saunas.webp",
    desktopImage: "/images/mockups/heavenly-heat-saunas-desktop.webp",
    mobileImage: "/images/mockups/heavenly-heat-saunas-mobile.webp",
    tint: "#5B3B28",
    featuredOnHome: true,
  },
  {
    slug: "bodybio",
    route: "/blogs/work/bodybio",
    client: "BodyBio",
    category: "work",
    vertical: "Health & Supplements",
    tenureBadge: "+7 years partnered",
    headline: "Seven years of continuous Shopify Plus growth, subscriptions, and practitioner wholesale.",
    summary:
      "Long-term technical and conversion partner helping cellular health pioneer BodyBio scale multi-fold across D2C subscriptions and clinical practitioner accounts.",
    challenge:
      "BodyBio needed clean scientific credibility for physicians while making liposomal phosphatidylcholine and butyrate regimens easy for everyday consumers to subscribe to.",
    solution:
      "Engineered two-click Subscribe & Save selectors, practitioner B2B account onboarding, compliance-safe education modules, and ongoing weekly CRO and theme enhancements.",
    outcomes: [
      "+7 years partnered across rebuilds, B2B growth, and daily optimization",
      "Frictionless dual D2C + clinical practitioner portal on one Shopify Plus instance",
      "Vendor-verified cornerstone testimonial cited by leadership team",
    ],
    deliverables: [
      "Fractional Shopify Plus team",
      "Two-click subscription buy box",
      "Practitioner B2B wholesale portal",
      "FDA-conscious content hierarchy",
    ],
    liveUrlLabel: "bodybio.com",
    image: "/images/mockups/bodybio.webp",
    desktopImage: "/images/mockups/bodybio-desktop.webp",
    mobileImage: "/images/mockups/bodybio-mobile.webp",
    tint: "#173131",
    quote: {
      text: "We literally would not be where we are today if it weren't for Algominds. I cannot recommend them enough.",
      author: "Leadership Team",
      role: "BodyBio",
    },
  },
  {
    slug: "simms-fishing-shopify-plus-cro",
    route: "/blogs/work/simms-fishing-shopify-plus-cro",
    client: "Simms Fishing",
    category: "work",
    vertical: "Apparel & Technical Gear",
    tenureBadge: "Enterprise CRO",
    headline: "Enterprise conversion optimization across technical fishing waders, boots, and layering systems.",
    summary:
      "Data-driven CRO engagement streamlining complex 36-size wader sizing matrices and multi-layer cold-weather gear discovery on Shopify Plus.",
    challenge:
      "Anglers buying high-stakes technical waders had to cross-reference chest girth, inseam length, and boot size simultaneously—leading to sizing hesitation and high bounce rates on mobile PDPs.",
    solution:
      "Redesigned size selection workflows, simplified mobile navigation pathways, surfaced clear wader-plus-boot pairing bundles, and ran continuous high-velocity A/B experiments.",
    outcomes: [
      "Faster mobile variant selection across dozens of chest × inseam sizes",
      "Increased accessory attach rates inside the buy box and cart drawer",
      "Documented enterprise CRO playbooks across high-traffic seasonal peaks",
    ],
    deliverables: [
      "Shopify Plus CRO program",
      "Complex size-matrix UX engineering",
      "Bundle & cart drawer testing",
      "Telemetry & funnel diagnostics",
    ],
    liveUrlLabel: "simmsfishing.com",
    image: "/images/mockups/simms-fishing-shopify-plus-cro.webp",
    desktopImage: "/images/mockups/simms-fishing-shopify-plus-cro-desktop.webp",
    mobileImage: "/images/mockups/simms-fishing-shopify-plus-cro-mobile.webp",
    tint: "#364637",
  },
  {
    slug: "tillamook-country-smoker-jerky",
    route: "/blogs/work/tillamook-country-smoker-jerky",
    client: "Tillamook Country Smoker",
    category: "work",
    vertical: "Food & CPG",
    tenureBadge: "+7 years partnered",
    headline: "2025 Shopify Plus rebuild and Bonde build-a-box subscriptions for an Oregon smokehouse icon.",
    summary:
      "Seven-year partnership encompassing a full modern rebuild, custom mix-and-match flavor box configurators, and Bonde zero-fee recurring jerky deliveries.",
    challenge:
      "Snack shoppers love sampling multiple flavors rather than committing to single-SKU bulk cases, requiring an intuitive custom box builder that works reliably with recurring subscriptions.",
    solution:
      "Executed a modern 2025 storefront rebuild pairing tactile smokehouse storytelling with Bonde-powered Mix-and-Match Build-A-Box packs and mobile-first navigation.",
    outcomes: [
      "+7 years continuous Shopify Plus stewardship",
      "Higher AOV and multi-flavor attachment via custom Build-A-Box configurators",
      "Migrated subscriptions onto zero-fee Bonde architecture",
    ],
    deliverables: [
      "2025 Shopify Plus full rebuild",
      "Bonde Mix-and-Match Build-A-Box",
      "Subscription retention UX",
      "Fractional engineering & CRO",
    ],
    liveUrlLabel: "tcsjerky.com",
    image: "/images/mockups/tillamook-country-smoker-jerky.webp",
    desktopImage: "/images/mockups/tillamook-country-smoker-jerky-desktop.webp",
    mobileImage: "/images/mockups/tillamook-country-smoker-jerky-mobile.webp",
    tint: "#7B2A1A",
  },
  {
    slug: "bsd-haus",
    route: "/blogs/work/bsd-haus",
    client: "BSD Haus",
    category: "work",
    vertical: "Tile & Home Renovation",
    tenureBadge: "The Algominds Build",
    headline: "Art direction, shop-by-space UX, hover room reveals, tile calculator, and trade application.",
    summary:
      "Launched architectural surface brand BSD Haus with an editorial storefront featuring contextual swatch-to-room installation hover reveals, trade dealer onboarding, and live square-footage calculation.",
    challenge:
      "Specifiers and architects couldn't judge slab texture from flat square swatches alone and needed frictionless sample ordering alongside trade dealer approvals.",
    solution:
      "Designed crisp architectural cards that smoothly swap from tile close-up to full in-room architectural installations on hover, paired with Shopify B2B Onboarding and our Tile & Paint Calculator.",
    outcomes: [
      "Showroom-grade art direction eliminating template fatigue",
      "Shop-by-space navigation (Wet Room, Fireplace, Facade) lifted category depth",
      "Seamless dealer application & Net-30 B2B onboarding from launch day",
    ],
    deliverables: [
      "Art direction & design system",
      "Shop-by-space IA & hover room reveal",
      "Tile calculator & sample ordering",
      "Trade & dealer B2B application",
      "LTL freight checkout rules",
    ],
    liveUrlLabel: "bsdhaus.com",
    image: "/images/mockups/bsd-haus.webp",
    desktopImage: "/images/mockups/bsd-haus-desktop.webp",
    mobileImage: "/images/mockups/bsd-haus-mobile.webp",
    tint: "#4A4640",
    hoverImage: "/images/mockups/bsd-haus-room.webp",
  },
  {
    slug: "portola-paints",
    route: "/blogs/work/portola-paints",
    client: "Portola Paints",
    category: "work",
    vertical: "Tile & Home Renovation",
    tenureBadge: "Color & Finish UX",
    headline: "Two-coat paint coverage calculator, lime wash finishes, and color swatch buying journey.",
    summary:
      "Elevated Los Angeles artisan paint maker Portola Paints with intuitive finish comparisons (Roman Clay, Lime Wash, Eggshell) and a container coverage calculator.",
    challenge:
      "Homeowners and designers struggle to translate wall square footage into quarts, gallons, and 5-gallon buckets when switching between specialty plasters and traditional paints.",
    solution:
      "Engineered a tactile color swatch selector and multi-container Paint Calculator calculating two-coat coverage in square feet alongside $6 sample pots.",
    outcomes: [
      "Removed manual paint-gallon guesswork directly inside the PDP buy box",
      "Accelerated designer sample pot ordering before large multi-gallon orders",
      "Unified Los Angeles showroom credibility with nationwide ecommerce fulfillment",
    ],
    deliverables: [
      "Interactive paint container buy box",
      "Roman Clay / Lime Wash swatch UX",
      "Sample allowance workflow",
      "Ongoing Shopify Plus development",
    ],
    liveUrlLabel: "portolapaints.com",
    image: "/images/mockups/portola-paints.webp",
    desktopImage: "/images/mockups/portola-paints-desktop.webp",
    mobileImage: "/images/mockups/portola-paints-mobile.webp",
    tint: "#6D7A66",
  },
  {
    slug: "omre-shopify-website-cro",
    route: "/blogs/work/omre-shopify-website-cro",
    client: "Omre",
    category: "work",
    vertical: "Health & Supplements",
    tenureBadge: "+27% CVR / +$15 AOV",
    headline: "Evidence-backed longevity PDP redesign delivering +27% conversion rate and +$15 AOV.",
    summary:
      "Applied structured CRO research and buy-box hierarchy testing for clinical cellular aging brand Omre, lifting both checkout conversion and order size significantly.",
    challenge:
      "Skeptical longevity shoppers needed clear dosing science, third-party lab verification, and intuitive multi-month supply tiers without scrolling through dense walls of text.",
    solution:
      "Restructured the mobile and desktop PDP around a transparent regimen buy box highlighting cost-per-day savings, stacked social proof, and streamlined single/multi-bottle selection.",
    outcomes: [
      "+27% measured increase in overall storefront conversion rate",
      "+$15 increase in average order value through 2-month & 3-month regimen bundles",
      "Faster mobile comprehension across paid acquisition landing traffic",
    ],
    deliverables: [
      "CRO experimentation & A/B testing",
      "Longevity regimen buy box architecture",
      "Mobile PDP trust hierarchy",
      "Subscription attach optimization",
    ],
    liveUrlLabel: "omre.co",
    image: "/images/mockups/omre-shopify-website-cro.webp",
    desktopImage: "/images/mockups/omre-shopify-website-cro-desktop.webp",
    mobileImage: "/images/mockups/omre-shopify-website-cro-mobile.webp",
    tint: "#15181F",
  },
  {
    slug: "western-welder-ecommerce-website",
    route: "/blogs/work/western-welder-ecommerce-website",
    client: "Western Welder Outfitting",
    category: "work",
    vertical: "Apparel & Workwear",
    tenureBadge: "Flash-Drop Redesign",
    headline: "Revenue-focused Shopify Plus apparel redesign handling high-concurrency limited drops.",
    summary:
      "Rebuilt pipeline welders' favorite FR apparel & custom hood outfitter with crystal-clear garment fitment, rugged editorial photography, and peak-drop checkout resilience.",
    challenge:
      "Limited apparel releases drove sudden traffic spikes where sluggish mobile collections and ambiguous sizing caused abandoned checkouts and sizing returns.",
    solution:
      "Engineered lightweight collection cards, instant fit guidance, low-stock cues, and streamlined slide-out cart upsells tuned for mobile speed during drops.",
    outcomes: [
      "Higher drop-day conversion stability under heavy concurrent traffic",
      "Clearer mobile navigation cutting time-to-cart across core FR categories",
      "Increased cart-drawer accessory attach across welding caps and decals",
    ],
    deliverables: [
      "Revenue-focused Shopify Plus redesign",
      "High-concurrency drop optimization",
      "Mobile collection & fit UX",
      "Slide-out cart upsell architecture",
    ],
    liveUrlLabel: "westernwelderoutfitting.com",
    image: "/images/mockups/western-welder-ecommerce-website.webp",
    desktopImage: "/images/mockups/western-welder-ecommerce-website-desktop.webp",
    mobileImage: "/images/mockups/western-welder-ecommerce-website-mobile.webp",
    tint: "#5C4735",
  },
  {
    slug: "cherrystone-aqua-farms",
    route: "/blogs/work/cherrystone-aqua-farms",
    client: "Cherrystone Aqua Farms",
    category: "work",
    vertical: "Food & CPG",
    tenureBadge: "Cold-Chain Commerce",
    headline: "Perishable East Coast shellfish eCommerce with cutoff-aware harvest dispatch calendars.",
    summary:
      "Brought Virginia Eastern Shore heritage clam and oyster aquaculture online with strict zone-based cold-chain transit protection.",
    challenge:
      "Live shellfish cannot sit in weekend carrier warehouses; every order must respect air-chilled shipping zones, harvest days, and seasonal holiday blackouts.",
    solution:
      "Built a custom harvest dispatch selector right in checkout and product flows plus B2B wholesale ordering for chefs and coastal distributors.",
    outcomes: [
      "Protected live-arrival guarantee via automated carrier cutoff blackout dates",
      "Opened direct-to-consumer recurring shellfish sales alongside wholesale restaurant buyers",
    ],
    deliverables: [
      "Custom perishable dispatch calendar",
      "Cold-chain zone shipping validation",
      "Shopify Plus D2C + chef wholesale storefront",
    ],
    liveUrlLabel: "cherrystoneaqua.com",
    image: "/images/mockups/cherrystone-aqua-farms.webp",
    desktopImage: "/images/mockups/cherrystone-aqua-farms-desktop.webp",
    mobileImage: "/images/mockups/cherrystone-aqua-farms-mobile.webp",
    tint: "#1C4952",
  },
  {
    slug: "pkay-metal",
    route: "/blogs/work/pkay-metal",
    client: "P. Kay Metal",
    category: "work",
    vertical: "B2B Industrial & Manufacturing",
    tenureBadge: "Industrial B2B",
    headline: "Enterprise B2B quoting, alloy specification ledger, and multi-location procurement on Shopify.",
    summary:
      "Modernized Los Angeles specialty solder, anode, and metal recycler P. Kay Metal with structured spec discovery, RFQ quoting, and ERP-ready B2B ordering.",
    challenge:
      "Industrial procurement teams ordering thousands of pounds of RoHS-compliant solder and reclaiming dross needed spec sheets, Net-30 terms, and custom spot-quote workflows.",
    solution:
      "Delivered a structured alloy catalog, technical TDS/SDS downloads, multi-location Shopify B2B portal workflows, and fast Draft Order quoting.",
    outcomes: [
      "Moved manual phone/fax alloy reorders into streamlined digital B2B self-service",
      "Enabled instant procurement onboarding for aerospace and electronics buyers",
    ],
    deliverables: [
      "B2B procurement portal",
      "Technical specification ledger",
      "Draft Order & Net-30 RFQ flows",
      "Custom ERP integration architecture",
    ],
    liveUrlLabel: "pkaymetal.com",
    image: "/images/mockups/pkay-metal.webp",
    desktopImage: "/images/mockups/pkay-metal-desktop.webp",
    mobileImage: "/images/mockups/pkay-metal-mobile.webp",
    tint: "#242E36",
  },
  {
    slug: "embodied-moxie",
    route: "/blogs/work/embodied-moxie",
    client: "Embodied Moxie",
    category: "work",
    vertical: "Apparel & Lifestyle",
    tenureBadge: "Brand + Conversion",
    headline: "Editorial lookbook storytelling fused with fast mobile shopping drawers and retention flows.",
    summary:
      "Crafted a distinctive apparel and lifestyle storefront pairing editorial visual rhythm with frictionless variant selection and Klaviyo retention capture.",
    challenge:
      "Lifestyle brands frequently lose conversion velocity when rich visual lookbooks disconnect shoppers from quick add-to-bag controls.",
    solution:
      "Built shoppable lookbook drawers allowing shoppers to configure sizes and add multi-item outfits without losing scroll position.",
    outcomes: [
      "Seamless shop-the-look UX elevating units per transaction",
      "Clean brand voice integrated tightly with SMS & email capture flows",
    ],
    deliverables: [
      "Brand-aligned Shopify design & build",
      "Shoppable mobile lookbook drawer",
      "Klaviyo lifecycle integration",
    ],
    liveUrlLabel: "embodiedmoxie.com",
    image: "/images/mockups/embodied-moxie.webp",
    desktopImage: "/images/mockups/embodied-moxie-desktop.webp",
    mobileImage: "/images/mockups/embodied-moxie-mobile.webp",
    tint: "#6B4236",
  },
  {
    slug: "beverly-hills-motoring",
    route: "/blogs/work/beverly-hills-motoring",
    client: "Beverly Hills Motoring",
    category: "work",
    vertical: "Automotive & Fitment",
    tenureBadge: "Est. 1974 Heritage",
    headline: "100,000+ automotive fitment patterns and live bespoke embroidery customization on Shopify Plus.",
    summary:
      "Reimagined iconic collector-car cover maker Beverly Hills Motoring with instant vehicle pattern matching and real-time trim/crest previews.",
    challenge:
      "Rare vintage and modern exotic cars span more than 100,000 distinct custom-fit patterns that overwhelmed standard theme dropdowns.",
    solution:
      "Engineered a rapid Year/Make/Model/Submodel fitment engine alongside live monogram and crest personalization directly on the PDP.",
    outcomes: [
      "Eliminated manual paper fitment lookups across collector & exotic models",
      "Boosted made-to-order embroidery attach via real-time visual preview",
    ],
    deliverables: [
      "YMM vehicle fitment index",
      "Interactive crest & fabric configurator",
      "Made-to-order production metafields",
    ],
    liveUrlLabel: "beverlyhillsmotoring.com",
    image: "/images/mockups/beverly-hills-motoring.webp",
    desktopImage: "/images/mockups/beverly-hills-motoring-desktop.webp",
    mobileImage: "/images/mockups/beverly-hills-motoring-mobile.webp",
    tint: "#283136",
  },
  {
    slug: "last-island",
    route: "/blogs/work/last-island",
    client: "Last Island",
    category: "work",
    vertical: "Food & CPG",
    tenureBadge: "Coastal CPG Launch",
    headline: "Editorial CPG flagship engineered around tactile flavor storytelling and high-repeat bundles.",
    summary:
      "Designed and launched a bright, personality-rich food & beverage storefront balancing hospitality warmth with high-converting pantry multi-packs.",
    challenge:
      "Emerging specialty CPG brands need instant emotional resonance on mobile first-touch without cluttering checkout steps.",
    solution:
      "Paired atmospheric coastal typography with crisp flavor-pack comparison cards and one-tap cart drawers.",
    outcomes: [
      "Clean story-to-cart funnel lifting first-time sampler pack conversion",
      "Reusable OS 2.0 campaign sections for seasonal drops",
    ],
    deliverables: [
      "Brand digital translation & UI design",
      "OS 2.0 Shopify store build",
      "Bundled pantry SKU merchandising",
    ],
    liveUrlLabel: "lastisland.com",
    image: "/images/mockups/last-island.webp",
    desktopImage: "/images/mockups/last-island-desktop.webp",
    mobileImage: "/images/mockups/last-island-mobile.webp",
    tint: "#B84723",
  },
  {
    slug: "elway-capital-corporate-website",
    route: "/blogs/work/elway-capital-corporate-website",
    client: "Elway Capital",
    category: "work",
    vertical: "Corporate & Financial",
    tenureBadge: "Institutional Flagship",
    headline: "High-trust corporate flagship and investor communication architecture for private asset management.",
    summary:
      "Brought Algominds's restrained editorial rigor to institutional investment firm Elway Capital with disciplined typography and streamlined investor portal access.",
    challenge:
      "Institutional partners require authoritative clarity, subtle precision, and zero marketing bloat across mobile and desktop briefings.",
    solution:
      "Built a high-contrast Swiss/editorial architecture emphasizing thesis clarity, leadership credentials, and secure partner portal routing.",
    outcomes: [
      "Sub-second load times with stark editorial authority",
      "WCAG 2.1 AA typography discipline across every executive view",
    ],
    deliverables: [
      "Corporate digital identity",
      "Editorial layout & typography system",
      "Investor portal integration",
    ],
    liveUrlLabel: "elwaycapital.com",
    image: "/images/mockups/elway-capital-corporate-website.webp",
    desktopImage: "/images/mockups/elway-capital-corporate-website-desktop.webp",
    mobileImage: "/images/mockups/elway-capital-corporate-website-mobile.webp",
    tint: "#1F2A33",
  },
  {
    slug: "breathe-conversational-ai-shopping-assistant-for-shopify",
    route: "/blogs/work/breathe-conversational-ai-shopping-assistant-for-shopify",
    client: "Breathe",
    category: "work",
    vertical: "AI Enablement & Custom Software",
    tenureBadge: "Conversational AI App",
    headline: "Grounded conversational AI shopping assistant built specifically for complex Shopify catalogs.",
    summary:
      "Designed and engineered Breathe to answer real fitment, compatibility, and coverage questions using live merchant metafields and inventory—zero hallucinated product claims.",
    challenge:
      "Generic AI chatbots hallucinate specs, ignore regional stock, and annoy serious buyers looking for technical fitment or formulation answers.",
    solution:
      "Indexed merchant metafields, compatibility tables, and policy docs into a sub-second retrieval layer outputting verified recommendations with one-click Add-to-Cart variant chips.",
    outcomes: [
      "<320ms p95 retrieval grounded directly in live Shopify Storefront API data",
      "Clear conversational cart attribution tracking assisted revenue cleanly",
    ],
    deliverables: [
      "Custom Shopify AI application",
      "Catalog & metafield retrieval index",
      "Streaming inline PDP/Cart assistant UI",
    ],
    liveUrlLabel: "algomindsltd.com/pages/ai",
    image: "/images/mockups/breathe-conversational-ai-shopping-assistant-for-shopify.webp",
    desktopImage:
      "/images/mockups/breathe-conversational-ai-shopping-assistant-for-shopify-desktop.webp",
    mobileImage:
      "/images/mockups/breathe-conversational-ai-shopping-assistant-for-shopify-mobile.webp",
    tint: "#2E254D",
  },
  {
    slug: "level",
    route: "/blogs/shopify-application-development/level",
    client: "Level",
    category: "app-dev",
    vertical: "Shopify Application Development",
    tenureBadge: "+30% CVR Uplift",
    headline: "Custom Shopify application architecture and checkout-critical extensions delivering +30% CVR.",
    summary:
      "Engineered bespoke Shopify App & Cart Transform workflows for Level, replacing fragile legacy theme scripts with edge-native performance.",
    challenge:
      "Off-the-shelf bundle and discounting apps added heavy render-blocking JavaScript and confused promo stacking during peak promotions.",
    solution:
      "Built a dedicated Shopify Application using native Shopify Functions and Polaris admin controls—cutting client script payload while lifting conversion by 30%.",
    outcomes: [
      "+30% measured conversion rate improvement reported by vendor",
      "Zero client-side discount flicker via native edge Cart Transforms",
      "Clean Polaris Admin tooling for merchandising teams",
    ],
    deliverables: [
      "Custom Shopify Application",
      "Shopify Functions & Cart Transforms",
      "Embedded Polaris Admin UX",
      "Friday live demo engineering sprints",
    ],
    liveUrlLabel: "algomindsltd.com/products/custom-shopify-applications",
    image: "/images/mockups/level.webp",
    desktopImage: "/images/mockups/level-desktop.webp",
    mobileImage: "/images/mockups/level-mobile.webp",
    tint: "#1E422C",
  },
  {
    slug: "bonde-complete-growth-engine-app-for-shopify",
    route: "/blogs/shopify-application-development/bonde-complete-growth-engine-app-for-shopify",
    client: "Bonde Growth Engine",
    category: "app-dev",
    vertical: "Public Shopify App · Subscriptions",
    tenureBadge: "5.0 ★ · 0% Transaction Fee",
    headline: "Best-in-class Shopify subscriptions, bundles & build-a-box with zero extra transaction fees.",
    summary:
      "Algominds's flagship public SaaS application powering recurring revenue and custom bundle builders across Tillamook Country Smoker, Nature's Answer, and hundreds of Shopify stores.",
    challenge:
      "Legacy subscription platforms siphon 1%+ of recurring GMV while forcing merchants to stitch together separate apps for bundles, build-a-box, and upsells.",
    solution:
      "Built Bonde on modern React, Neon Postgres, Trigger.dev, and Shopify Native Subscription Contracts—delivering instant two-click subscribe selectors, customer self-serve swaps, and 0% transaction fees.",
    outcomes: [
      "5.0 ★ rating across verified Shopify App Store reviews",
      "Powers hundreds of Shopify Plus & scaling D2C brands monthly",
      "Eliminates multi-app bundle/subscription script conflicts",
    ],
    deliverables: [
      "Native Shopify Subscription Contracts engine",
      "Mix-and-Match Build-A-Box UI",
      "Customer self-serve portal (skip/swap/pause)",
      "Klaviyo & Mixpanel webhook telemetry",
    ],
    liveUrlLabel: "getbonde.com",
    image: "/images/mockups/bonde-complete-growth-engine-app-for-shopify.webp",
    desktopImage: "/images/mockups/bonde-complete-growth-engine-app-for-shopify-desktop.webp",
    mobileImage: "/images/mockups/bonde-complete-growth-engine-app-for-shopify-mobile.webp",
    tint: "#9E3B1D",
  },
];

export const CASE_STUDIES: CaseStudyItem[] = z.array(caseStudySchema).parse(RAW_CASE_STUDIES);

export function getWorkCaseBySlug(slug: string): CaseStudyItem | undefined {
  return CASE_STUDIES.find((c) => c.category === "work" && c.slug === slug);
}

export function getAppDevCaseBySlug(slug: string): CaseStudyItem | undefined {
  return CASE_STUDIES.find((c) => c.category === "app-dev" && c.slug === slug);
}

export function getFeaturedHomeCases(): CaseStudyItem[] {
  return CASE_STUDIES.filter((c) => c.featuredOnHome);
}
