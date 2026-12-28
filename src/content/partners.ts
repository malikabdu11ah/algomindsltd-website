import type { FaqItem } from "./types";

export type PartnerTrackSlug =
  | "reseller"
  | "white-label"
  | "referral"
  | "shopify-affiliate";

export interface PartnerModelCard {
  slug: PartnerTrackSlug;
  route: string;
  eyebrow: string;
  badge: string;
  title: string;
  description: string;
  bullets: string[];
  ctaLabel: string;
  summaryLine: string;
}

export interface ProcessStepItem {
  num: string;
  title: string;
  description: string;
}

export interface SimpleCardItem {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  description: string;
}

export const PARTNER_METRICS = [
  { value: "2", label: "Studios in Sevenoaks UK & Islamabad" },
  { value: "4", label: "Structured partner entry models" },
  { value: "48h", label: "Senior partner review turnaround" },
] as const;

export const PARTNER_SUBPAGE_METRICS = [
  { value: "2", label: "Active engineering hubs (UK & PK)" },
  { value: "4", label: "Shopify Plus service & app lines" },
  { value: "100%", label: "NDA-backed & clean IP handoff" },
] as const;

export const PARTNER_MODELS: PartnerModelCard[] = [
  {
    slug: "reseller",
    route: "/partners/reseller",
    eyebrow: "Sell",
    badge: "Revenue share",
    title: "Reseller Partner",
    description:
      "Take AlgoMinds Shopify Plus services and apps to your market under a reseller agreement. You own the client and the contract; we price, scope, and deliver behind you.",
    bullets: [
      "Territory-based margin on services and Shopify app subscriptions",
      "Co-branded proposals, pricing support, and pre-sales engineering",
      "Deal registration so your pipeline is protected",
    ],
    ctaLabel: "Apply as a reseller",
    summaryLine: "Resell in your territory under one agreement.",
  },
  {
    slug: "white-label",
    route: "/partners/white-label",
    eyebrow: "Deliver",
    badge: "Your brand",
    title: "White-Label Delivery",
    description:
      "Sell as your own studio, deliver with our engineering. We work under your NDA, in your tools, with your process, invisible in everything the client sees.",
    bullets: [
      "Dedicated Shopify pods or full store delivery under your brand",
      "IP and artifacts transfer clean, with zero AlgoMinds fingerprints",
      "Proven across B2B wholesale, DTC builds, CRO, and AI workflows",
    ],
    ctaLabel: "Apply for white-label",
    summaryLine: "Your brand on the proposal.",
  },
  {
    slug: "referral",
    route: "/partners/referral",
    eyebrow: "Refer",
    badge: "Finder's fee",
    title: "Referral Partner",
    description:
      "Know an ecommerce brand that needs senior Shopify engineering? Make the introduction and step back, or stay involved as much as you like. Paid on closed business.",
    bullets: [
      "No certification, quota, or exclusivity",
      "Fee on first engagement plus trailing share on expansion",
      "You choose your visibility with the client",
    ],
    ctaLabel: "Refer a client",
    summaryLine: "Introduce, get paid on close.",
  },
  {
    slug: "shopify-affiliate",
    route: "/partners/shopify-affiliate",
    eyebrow: "Apps",
    badge: "Recurring Revenue",
    title: "App Affiliate (Shopify)",
    description:
      "Refer Shopify merchants to AlgoMinds apps—from B2B Onboarding and Project Planner to Draft Order Invoices and Bonde—and earn recurring revenue while they stay subscribed.",
    bullets: [
      "Tracked referral links and transparent monthly reporting",
      "We run merchant onboarding with you, not behind you",
      "Open to agencies, freelancers, and ecommerce educators",
    ],
    ctaLabel: "Go to the affiliate program",
    summaryLine: "Recurring Shopify app revenue.",
  },
];

export const WHITE_LABEL_COMMITMENTS: SimpleCardItem[] = [
  {
    title: "Sales support that stays invisible",
    description:
      "Solution architects join your pitch as your team: estimates, technical architecture, and timelines under your letterhead.",
  },
  {
    title: "Pods that scale with the account",
    description:
      "Start with two engineers, grow to a full product team. Same faces, your standup, your Slack.",
  },
  {
    title: "Compliance where your client is",
    description:
      "Contracting through our UK Registered Office (Sevenoaks, Co. No. 10384104) with GDPR-aligned engineering workflows and peer code review.",
  },
  {
    title: "Exit-clean by design",
    description:
      "Repos, docs, and credentials structured for handover from day one. If we part ways, nothing is stuck.",
  },
];

export const PARTNER_REGIONS: SimpleCardItem[] = [
  {
    eyebrow: "United Kingdom",
    title: "UK entity & oversight",
    description:
      "Registered contracting through our Sevenoaks, England entity (Co. No. 10384104) for UK and European retail groups.",
  },
  {
    eyebrow: "North America",
    title: "US & Canada overlap delivery",
    description:
      "Morning-overlap pods supporting high-growth Shopify Plus brands across Los Angeles, New York, Dallas, and Toronto.",
  },
  {
    eyebrow: "Europe",
    title: "Agency white-label hub",
    description:
      "Where white-label studio partners rely on invisible Liquid, React, and ERP engineering backed by GDPR-conscious delivery.",
  },
  {
    eyebrow: "APAC & Middle East",
    title: "Open territories",
    description:
      "First-mover reseller terms for Gulf and APAC commerce markets supported directly from our Islamabad engineering hub.",
  },
];

export const PARTNER_MAIN_PROCESS: ProcessStepItem[] = [
  {
    num: "01",
    title: "Apply",
    description:
      "Tell us your market, your clients, and the model you want. Reviewed in two business days.",
  },
  {
    num: "02",
    title: "Align",
    description:
      "A call with your partner lead: terms in writing, territory scope, and deal registration.",
  },
  {
    num: "03",
    title: "Enable",
    description:
      "Sales kits, co-branded collateral, sandbox store demos, and a named solution architect.",
  },
  {
    num: "04",
    title: "Grow",
    description:
      "Registered deals, quarterly reviews, and commercial margin that improves with volume.",
  },
];

/* ======================== RESELLER PAGE ======================== */

export const RESELLER_CATALOG: SimpleCardItem[] = [
  {
    title: "Shopify Plus Websites",
    description:
      "Modular Online Store 2.0 and Horizon builds designed around conversion velocity and mobile storytelling.",
  },
  {
    title: "Fractional Shopify Teams",
    description:
      "Senior multidisciplinary squads covering roadmap, design, dev, and CRO inside your client's retainer.",
  },
  {
    title: "Platform Migrations",
    description:
      "Zero-SEO-loss replatforming from Magento, WooCommerce, BigCommerce, or custom carts onto Shopify Plus.",
  },
  {
    title: "Conversion Rate Optimization",
    description:
      "Structured split testing, telemetry diagnostics, PDP experimentation, and AOV lift sprints.",
  },
  {
    title: "Custom Shopify Apps",
    description:
      "Checkout UI extensions, Shopify Functions, B2B calculators, and bespoke Polaris Admin workflows.",
  },
  {
    title: "AI Business Intelligence",
    description:
      "AI Business Brain indexing, synthetic storefront QA verification, and dual-reviewed self-healing pipelines.",
  },
  {
    title: "B2B & Wholesale Portals",
    description:
      "Native Shopify Companies, custom price lists, Net-30 invoicing, and trade onboarding automation.",
  },
  {
    title: "ERP & NetSuite Connectors",
    description:
      "Reliable inventory, fulfillment, and warehouse synchronization across NetSuite, Dynamics 365, and SAP.",
  },
  {
    title: "Shopify App Subscriptions",
    description:
      "Resell AlgoMinds B2B Onboarding, B2B Project Planner, Draft Order Invoices, and Bonde bundles.",
  },
];

export const RESELLER_BENEFITS: ProcessStepItem[] = [
  {
    num: "01",
    title: "Territory margin",
    description:
      "Rates are set per territory and per service line. Margin improves as registered volume grows.",
  },
  {
    num: "02",
    title: "Deal registration",
    description:
      "Register an opportunity and it is yours for 12 months. No second AlgoMinds route into the same account.",
  },
  {
    num: "03",
    title: "Pre-sales engineering",
    description:
      "A senior solution architect joins your pitch, sizes the build, and drafts technical scope sections.",
  },
  {
    num: "04",
    title: "Delivery behind the badge",
    description:
      "We scope, staff, and ship. You keep the client relationship, the invoice, and the renewal conversation.",
  },
];

export const RESELLER_TERRITORIES: SimpleCardItem[] = [
  {
    title: "United Kingdom",
    description: "Contracting and settlement through our registered UK company in Sevenoaks.",
  },
  {
    title: "North America",
    description: "Dedicated US & Canadian overlap delivery across commerce hubs.",
  },
  {
    title: "Europe",
    description: "GDPR-aligned engagements structured cleanly for EU agency groups.",
  },
  {
    title: "Rest of world",
    description:
      "APAC, Middle East, LATAM, and South Asia remain open territories with first-mover reseller terms.",
  },
];

export const RESELLER_PROCESS: ProcessStepItem[] = [
  {
    num: "01",
    title: "Apply",
    description:
      "Tell us your market, your client base, and the lines you want to carry. Reviewed in two business days.",
  },
  {
    num: "02",
    title: "Align",
    description:
      "Call with our partner lead. Territory, capabilities, margin bands, and deal registration go in writing.",
  },
  {
    num: "03",
    title: "Enable",
    description:
      "Sales kit, pricing guidance, store demo access, and a named architect for client calls.",
  },
  {
    num: "04",
    title: "Grow",
    description:
      "Register deals, review quarterly, and advance margin tiers as booked revenue scales.",
  },
];

export const RESELLER_FIT_YES = [
  "Already sell digital strategy, media, or commerce consulting into a defined market.",
  "Want to hold the primary contract and commercial relationship yourself.",
  "Have client demand but lack a dedicated Shopify Plus engineering bench.",
  "Are asked for custom apps, migrations, or CRO sprints you currently turn away.",
];

export const RESELLER_FIT_ALT = [
  {
    label: "Prefer invisible execution purely under your studio letterhead",
    cta: "See White-Label Delivery",
    href: "/partners/white-label",
  },
  {
    label: "Want to introduce opportunities without managing contracts",
    cta: "See Referral Partner",
    href: "/partners/referral",
  },
  {
    label: "Recommend Shopify apps directly to client storefronts",
    cta: "See App Affiliate",
    href: "/partners/shopify-affiliate",
  },
];

export const RESELLER_FAQS: FaqItem[] = [
  {
    question: "Do I need a minimum volume or a certification?",
    answer:
      "No. There is no upfront quota and no certification gate to sign. Margin bands adjust with closed volume, while full partner support starts on day one.",
  },
  {
    question: "Who signs the contract with the client?",
    answer:
      "You do. AlgoMinds contracts with your agency or consultancy, not directly with your end client, unless you explicitly ask us to contract direct.",
  },
  {
    question: "Can I sell outside my primary territory?",
    answer:
      "Register the deal and we will review it promptly. Territory establishes your baseline commercial terms rather than locking out cross-border opportunities.",
  },
  {
    question: "What happens if two partners bring the same account?",
    answer:
      "Deal registration settles priority. The first approved registration on a qualified named account holds protection for 12 months.",
  },
  {
    question: "How does invoicing work?",
    answer:
      "You invoice your end client directly. AlgoMinds Ltd invoices your firm cleanly per milestone or monthly schedule.",
  },
  {
    question: "How fast can we receive a quote for a prospect?",
    answer:
      "Standard store builds and CRO scopes return within two business days. Complex ERP or multi-store architectures begin with a scoping call first.",
  },
];

/* ======================== WHITE-LABEL PAGE ======================== */

export const WHITE_LABEL_PILLARS: SimpleCardItem[] = [
  {
    title: "Your NDA",
    description:
      "We sign your non-disclosure agreement. Our engineers are covered before viewing a single theme file or brief.",
  },
  {
    title: "Your tools",
    description:
      "Your Jira, your GitHub repos, your Slack, your CI. Your client never logs into any external AlgoMinds portal.",
  },
  {
    title: "Your process",
    description:
      "Your sprint ceremonies, branch conventions, and QA checklists. We adapt directly to your studio delivery rhythm.",
  },
  {
    title: "Clean IP transfer",
    description:
      "Code, documentation, and Shopify assets transfer cleanly to you with zero AlgoMinds watermarks or author tags.",
  },
];

export const WHITE_LABEL_PODS: Array<{ stage: string; composition: string; description: string }> = [
  {
    stage: "Discovery",
    composition: "2 senior engineers",
    description: "Audit the existing store, prototype architecture, and keep fixed burn low.",
  },
  {
    stage: "Scope firms up",
    composition: "+ UI designer, + QA lead",
    description: "Figma systems and multi-viewport QA join before first code freeze.",
  },
  {
    stage: "Client commits",
    composition: "Full product squad",
    description: "Solution architect, Liquid/React engineers, CRO analyst, and delivery lead sized quarterly.",
  },
];

export const WHITE_LABEL_PROCESS: ProcessStepItem[] = [
  {
    num: "01",
    title: "Apply",
    description:
      "Share the overflow builds or stacks your studio needs covered. Reviewed within two business days.",
  },
  {
    num: "02",
    title: "Align",
    description:
      "Mutual NDA signed, wholesale rate card agreed, and delivery cadence matched to your internal team.",
  },
  {
    num: "03",
    title: "Enable",
    description:
      "Lead solution architect assigned, repository/Slack permissions provisioned, and pod shortlisted.",
  },
  {
    num: "04",
    title: "Grow",
    description:
      "Scale engineer capacity up or down around booked retainer demand with quarterly check-ins.",
  },
];

export const WHITE_LABEL_FIT_YES = [
  "Run a creative, growth, or paid media agency turning away complex Shopify dev work.",
  "Need strict studio invisibility under your own client-facing identity.",
  "Have custom B2B, Checkout UI, or NetSuite integration scopes beyond internal capacity.",
  "Want elastic senior capacity without full-time UK/US payroll overhead.",
];

export const WHITE_LABEL_FIT_ALT = [
  {
    label: "Prefer reselling co-branded solutions directly in your region",
    cta: "See Reseller Partner",
    href: "/partners/reseller",
  },
  {
    label: "Simply want to pass on vetted leads without scoping",
    cta: "See Referral Partner",
    href: "/partners/referral",
  },
  {
    label: "Earn recurring shares recommending Shopify B2B & bundle apps",
    cta: "See App Affiliate",
    href: "/partners/shopify-affiliate",
  },
];

export const WHITE_LABEL_FAQS: FaqItem[] = [
  {
    question: "Will my client ever find out?",
    answer:
      "Not from us. Our engineers work strictly under your studio identity, inside your communication tools, and under your NDA with clean commit authorship.",
  },
  {
    question: "Can I interview the engineers before committing?",
    answer:
      "Yes. You review profiles and interview the assigned engineers ahead of kickoff. If any fit feels off, we swap seamlessly.",
  },
  {
    question: "How quickly can a white-label pod start?",
    answer:
      "Two senior Shopify Plus engineers typically start within two weeks of commercial alignment. Larger multi-discipline pods are scheduled transparently up front.",
  },
  {
    question: "What happens when a client project ends?",
    answer:
      "Notice periods are clear inside the partner MSA. Clean handover practices ensure repos, docs, and deployment keys remain cleanly in your control.",
  },
  {
    question: "Who owns the source code and IP?",
    answer:
      "Your studio (and by extension your client) owns 100% of custom work upon settlement under our white-label agreement.",
  },
  {
    question: "Can pods align with UK, US, or Gulf time zones?",
    answer:
      "Yes. Daily standups and overlap hours are agreed per squad across our UK registered hub and Islamabad engineering center.",
  },
];

/* ======================== REFERRAL PAGE ======================== */

export const REFERRAL_PROCESS: ProcessStepItem[] = [
  {
    num: "01",
    title: "Apply",
    description: "One short form. Reviewed within two business days with zero heavy onboarding gates.",
  },
  {
    num: "02",
    title: "Introduce",
    description:
      "Share the contact or make a warm email/Slack intro to hello@algomindsltd.com. We take it from there.",
  },
  {
    num: "03",
    title: "Track",
    description: "You receive transparent stage updates from discovery through proposal without chasing.",
  },
  {
    num: "04",
    title: "Earn",
    description: "Your referral fee is paid upon client signature and settled invoice.",
  },
];

export const REFERRAL_RATE_BANDS: SimpleCardItem[] = [
  {
    eyebrow: "Starting rate",
    title: "Entry band",
    description:
      "Individual introductions, project-scoped engagements, or new referral relationships.",
  },
  {
    eyebrow: "Uplift",
    title: "Active partner",
    description:
      "Partners sending qualified commerce leads regularly across quarters with high proposal conversion.",
  },
  {
    eyebrow: "Highest rate",
    title: "Top band",
    description:
      "Consistent high-value Shopify Plus brands and retainers where we plan engineering capacity alongside you.",
  },
];

export const REFERRAL_NO_OBLIGATIONS = [
  "No certification exam or mandatory partner training to pass.",
  "No minimum annual referral quota to keep active status.",
  "No exclusivity clause restricting who else you recommend.",
  "No expectation to sell, scope tickets, or manage delivery.",
];

export const REFERRAL_PERSONAS: SimpleCardItem[] = [
  {
    title: "Consultants and advisors",
    description:
      "Merchants already ask who builds reliable Shopify architecture. The introduction takes one email.",
  },
  {
    title: "Performance & paid media agencies",
    description:
      "Route broken PDPs, slow themes, or migrations outside your creative remit instead of leaving conversion on the table.",
  },
  {
    title: "Former colleagues",
    description:
      "You know which commerce directors need senior Shopify engineering they cannot hire quickly in-house.",
  },
  {
    title: "Investors & accelerators",
    description:
      "Portfolio DTC and B2B brands need conversion-ready storefronts long before building internal engineering teams.",
  },
  {
    title: "Fractional CTOs",
    description:
      "You set architecture direction and build-versus-buy strategy; we become your reliable execution bench.",
  },
  {
    title: "Ecosystem operators",
    description:
      "Technology partners, ERP consultants, and 3PL leads connected directly with scaling Shopify merchants.",
  },
];

export const REFERRAL_FAQS: FaqItem[] = [
  {
    question: "When do I get paid?",
    answer:
      "After the referred brand signs an agreement and settles its first invoice. Payment schedule and percentages are set clearly in writing.",
  },
  {
    question: "How long is my referral protected?",
    answer:
      "12 months from the date we confirm acceptance of your introduction.",
  },
  {
    question: "What if the brand is already talking to AlgoMinds?",
    answer:
      "We verify CRM history immediately upon receipt and inform you candidly within five business days.",
  },
  {
    question: "Do I need to attend sales or scoping calls?",
    answer:
      "No. You choose whether to simply make a warm email introduction or remain actively copied on kickoff milestones.",
  },
  {
    question: "Can I refer more than one company?",
    answer:
      "Yes—there is no cap on introduced accounts or combined payouts.",
  },
  {
    question: "How do payouts work?",
    answer:
      "Submit your invoice and AlgoMinds Ltd settles within 30 days of cleared client funds via GBP, USD, or PKR bank transfer.",
  },
  {
    question: "Is there a formal referral agreement?",
    answer:
      "Yes. Once approved, we issue a short, plain-English Referral Partner Agreement covering attribution windows, fees, and confidentiality.",
  },
];

/* ======================== SHOPIFY AFFILIATE PAGE ======================== */

export interface AffiliateAppCard {
  name: string;
  price: string;
  description: string;
  image: string;
  detailHref: string;
}

export const AFFILIATE_HERO_BULLETS = [
  "Recurring revenue share for as long as the merchant remains subscribed",
  "We lead technical onboarding with you on the call, never behind your back",
  "Open to Shopify agencies, freelancers, consultants, and educators",
];

export const AFFILIATE_APPS: AffiliateAppCard[] = [
  {
    name: "B2B Onboarding & Wholesale",
    price: "$29–$79/mo",
    description:
      "Turn trade applications and resale certificate uploads into approved native Shopify B2B Companies and Net-30 catalogs in one click.",
    image: "/images/live/all/ca-app-wholesale-tour.jpg",
    detailHref: "/pages/b2b-onboarding-wholesale",
  },
  {
    name: "B2B Wishlist Project Planner",
    price: "$29–$99/mo",
    description:
      "Enable architects, designers, and buyers to group SKUs by job site and room, export branded PDF quotes, and send Draft Orders.",
    image: "/images/live/all/ca-app-wishlist-tour.jpg",
    detailHref: "/pages/b2b-wishlist-project-planner",
  },
  {
    name: "Draft Order Invoices & Quotes",
    price: "$29–$79/mo",
    description:
      "Convert Shopify draft orders into customer-ready PDF quotes, PO workflows, and self-serve Net-30 invoice payment links.",
    image: "/images/live/all/ca-app-drafts-tour.jpg",
    detailHref: "/pages/draft-order-invoices",
  },
  {
    name: "Bonde Subscriptions & Bundles",
    price: "Growth Engine",
    description:
      "Zero-fee native Shopify subscription contracts, mix-and-match Build-A-Box bundles, and fast retention customer portals.",
    image: "/images/mockups/bonde-complete-growth-engine-app-for-shopify-desktop.webp",
    detailHref: "/blogs/shopify-application-development/bonde-complete-growth-engine-app-for-shopify",
  },
];

export const AFFILIATE_PROCESS: ProcessStepItem[] = [
  {
    num: "01",
    title: "Apply",
    description:
      "Share your client base and the AlgoMinds apps you plan to recommend. Reviewed in two business days.",
  },
  {
    num: "02",
    title: "Onboard",
    description:
      "A brief intro call with tracked partner attribution, sandbox store credentials, and revenue-share terms in writing.",
  },
  {
    num: "03",
    title: "Refer",
    description:
      "Introduce merchant stores through your tracked partner flow while our engineering team joins onboarding alongside you.",
  },
  {
    num: "04",
    title: "Earn",
    description:
      "Monthly commission reporting and recurring payouts as long as installed stores maintain paid subscriptions.",
  },
];

export const AFFILIATE_FAQS: FaqItem[] = [
  {
    question: "Do I have to promote all four apps?",
    answer:
      "No. Recommend only the apps that genuinely solve your merchants' B2B or subscription needs. You can add additional apps anytime.",
  },
  {
    question: "How long does recurring commission last?",
    answer:
      "Revenue share applies for the duration of an active paid subscription referred through your affiliate attribution, pausing only if the merchant cancels.",
  },
  {
    question: "Is there a minimum payout threshold?",
    answer:
      "Payouts settle once accrued approved commission reaches $100; balances under $100 roll seamlessly into the next monthly statement.",
  },
  {
    question: "Who handles merchant onboarding and theme setup?",
    answer:
      "Our engineering team handles configuration and theme embed styling directly alongside your account lead so your client experiences seamless service.",
  },
  {
    question: "Can I also refer custom theme or CRO services?",
    answer:
      "Yes—custom services and fractional engagements run through our Referral Partner track with deal registration.",
  },
];

/* ======================== CAMPUS AMBASSADOR PAGE ======================== */

export const CAMPUS_SCALE_CARDS = [
  { value: "4", label: "Core tracks: Dev, UI/UX, CRO & Community" },
  { value: "16+", label: "Target campus cities across Pakistan & UK" },
  { value: "1:1", label: "Direct mentorship with studio engineering leads" },
  { value: "100%", label: "Verified completion letter & event toolkit" },
  { value: "5–8h", label: "Flexible weekly schedule around classes" },
] as const;

export interface CampusChapterCity {
  city: string;
  region: string;
  universities: string[];
  accordion?: boolean;
}

export const CAMPUS_CHAPTER_CITIES: CampusChapterCity[] = [
  {
    city: "Islamabad",
    region: "ICT · HQ Studio Hub",
    accordion: true,
    universities: [
      "NUST (H-12)",
      "FAST-NUCES",
      "COMSATS University",
      "PIEAS",
      "NUML",
      "Air University",
      "Bahria University",
      "Riphah International University",
      "Quaid-i-Azam University",
      "SZABIST Islamabad",
    ],
  },
  {
    city: "Lahore",
    region: "Punjab Chapter",
    accordion: true,
    universities: [
      "LUMS",
      "FAST-NUCES",
      "UET Lahore",
      "PUCIT / University of Punjab",
      "COMSATS Lahore",
      "ITU",
      "GCU Lahore",
      "UMT",
      "UCP",
      "Superior University",
      "FCCU",
      "LCWU",
    ],
  },
  {
    city: "Karachi",
    region: "Sindh Chapter",
    universities: ["IBA Karachi", "FAST Karachi", "NED UET", "SZABIST Karachi", "Habib University"],
  },
  {
    city: "Rawalpindi",
    region: "Punjab Chapter",
    universities: ["NUST MCS", "PMAS Arid Agriculture", "FJWU"],
  },
  {
    city: "Peshawar",
    region: "KPK Chapter",
    universities: ["IMSciences Peshawar", "UET Peshawar", "FAST Peshawar"],
  },
  {
    city: "Faisalabad",
    region: "Punjab Chapter",
    universities: ["FAST Chiniot-Faisalabad", "NTU", "UAF"],
  },
  {
    city: "Multan",
    region: "South Punjab",
    universities: ["BZU Multan", "NFC IET"],
  },
  {
    city: "Jamshoro & Hyderabad",
    region: "Sindh Chapter",
    universities: ["Mehran UET", "University of Sindh"],
  },
  {
    city: "Quetta & Topi",
    region: "Balochistan & KPK",
    universities: ["GIKI Topi", "BUITEMS Quetta"],
  },
  {
    city: "Mirpur & Abbottabad",
    region: "AJK & Hazara",
    universities: ["MUST Mirpur", "COMSATS Abbottabad"],
  },
  {
    city: "London & Sevenoaks",
    region: "UK Student Societies",
    universities: ["London CS & Entrepreneurship Societies", "University of Kent Partner Outreach"],
  },
];

export const CAMPUS_JOURNEY_STEPS: Array<{
  tag: string;
  title: string;
  description: string;
}> = [
  {
    tag: "01 · Apply",
    title: "Application & Screen",
    description:
      "Submit your university profile, societies, and weekly schedule. Reviewed directly by our Islamabad & UK campus desk.",
  },
  {
    tag: "02 · Onboard",
    title: "Cohort Kickoff",
    description:
      "Receive your official AlgoMinds Ambassador Playbook, event templates, and mentor pairing session.",
  },
  {
    tag: "03 · Activate",
    title: "Campus Events",
    description:
      "Lead interactive Shopify & React workshops, Figma design jams, and career Q&As on campus.",
  },
  {
    tag: "04 · Advance",
    title: "Capstone & Internships",
    description:
      "Earn verified leadership certification and fast-track interviews for internships and junior engineering pods.",
  },
];

export const CAMPUS_RESPONSIBILITIES = [
  {
    key: "hackathons",
    title: "Organize hackathons",
    description:
      "Run coding challenges, Shopify theme sprints, and UI/UX problem-solving events on campus.",
  },
  {
    key: "tours",
    title: "Lead studio sessions",
    description:
      "Coordinate visits to AlgoMinds Islamabad (Emirates Tower, F-7 Markaz) and live remote walkthroughs with UK leads.",
  },
  {
    key: "community",
    title: "Build community",
    description:
      "Connect student builders with full-stack commerce engineers, designers, and alumni founders.",
  },
  {
    key: "experience",
    title: "Gain hands-on experience",
    description:
      "Join live portfolio critiques, sharpen technical communication, and unlock internship tracks at AlgoMinds.",
  },
] as const;

export const CAMPUS_MENTORS = [
  {
    desk: "Islamabad Studio · F-7 Markaz",
    name: "Campus Program Desk",
    role: "Community Operations & Chapters",
    summary: "Coordinates university approvals, co-branded event kits, and semester milestones.",
  },
  {
    desk: "Shopify Plus Squad",
    name: "Engineering Mentorship",
    role: "Next.js, Liquid & Shopify Functions",
    summary: "Leads live architecture clinics, code walkthroughs, and hackathon judging.",
  },
  {
    desk: "Editorial Design Team",
    name: "UI/UX & Brand Mentors",
    role: "Figma Design Systems & CRO",
    summary: "Hosts PDP critique workshops and visual commerce tear-downs for student designers.",
  },
  {
    desk: "UK & Global Strategy",
    name: "Sevenoaks Advisory Lead",
    role: "Career Readiness & Hiring Path",
    summary: "Reviews graduating ambassador portfolios and fast-tracks high performers to interviews.",
  },
];

export const CAMPUS_OUTCOMES: SimpleCardItem[] = [
  {
    eyebrow: "Technical Growth",
    title: "Verified Studio Mentorship",
    description:
      "Direct code reviews and Figma design critiques from engineers shipping global eight- and nine-figure storefronts.",
  },
  {
    eyebrow: "Career Advantage",
    title: "Fast-Track Hiring Pipeline",
    description:
      "Priority interviews for summer internships and associate roles across our engineering and design teams.",
  },
  {
    eyebrow: "Credentials & Support",
    title: "Official Certification & Event Backing",
    description:
      "Verified completion certificates, LinkedIn endorsements, speaker support, and campus event resources.",
  },
];

export const CAMPUS_FAQS: FaqItem[] = [
  {
    question: "Who is eligible to apply for the AlgoMinds Campus Ambassador Program?",
    answer:
      "Undergraduate or postgraduate students (typically semesters 3 to 8) studying Computer Science, Software Engineering, UI/UX Design, Data Science, or Digital Business across Pakistan and UK partner universities.",
  },
  {
    question: "How many hours per week does the role require?",
    answer:
      "Most ambassadors contribute 5 to 8 flexible hours per week, scheduled around midterms and finals, focused on two flagship campus activations per semester.",
  },
  {
    question: "Where do applications go and how quickly will I hear back?",
    answer:
      "All applications route directly to our team at hello@algomindsltd.com. Shortlisted applicants receive an invite for a brief 15-minute intro chat.",
  },
  {
    question: "What do Campus Ambassadors receive upon completion?",
    answer:
      "An official AlgoMinds Ambassador completion letter, direct mentorship sessions, speaker support for campus societies, and fast-track consideration for paid internships and graduate roles.",
  },
];
