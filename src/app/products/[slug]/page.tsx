import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SERVICES, getServiceBySlug } from "@/content/services";
import {
  CRO_MARQUEE_CARDS,
  EXTRA_WORK_GRID_CARDS,
  LIVE_PARTNER_CLIENTS,
  LIVE_WORK_GRID_CARDS,
  MIGRATION_MARQUEE_CARDS,
} from "@/content/live-media";
import type { FaqItem } from "@/content/types";
import { buildBreadcrumbJsonLd, buildFaqJsonLd, buildPageMetadata, buildServiceJsonLd } from "@/lib/seo";
import { getSeoForRoute } from "@/lib/seo-meta";
import {
  LiveBuildSpectrumSection,
  LiveFitSection,
  LiveLeftFaqSection,
  LiveMarqueeHero,
  LiveMoreProjectsSection,
  LivePageIntro,
  LivePartnerClientsSection,
  LiveServicesMatrixSection,
  LiveWorkStaggeredGrid,
} from "@/components/sections/LiveSubpageBlocks";
import {
  CroApproachesSection,
  CroRoiCalculator,
  CustomClientAppsSection,
  CustomPublicAppsSection,
  LiveProcessGrid,
  LiveValuesGrid,
  MigrationHeroPlanner,
  MigrationPlatformSwitcher,
  SprintPricingMatrix,
} from "@/components/sections/LiveProductSections";
import {
  FractionalArchitectureFlow,
  FractionalCapabilitiesSection,
  FractionalCommunicationWall,
  FractionalMonthOneSection,
  FractionalPricingBand,
  FractionalQuestionsMarquee,
} from "@/components/sections/LiveFractionalSections";
import { TestimonialsCarousel } from "@/components/sections/TestimonialsCarousel";
import { StrategyCallSection } from "@/components/sections/StrategyCallSection";
import { PillButton } from "@/components/ui/PillButton";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return buildPageMetadata({
    ...getSeoForRoute(service.route, {
      title: `${service.title} | AlgoMinds`,
      description: service.description,
    }),
    path: service.route,
  });
}

const WEBSITES_PROCESS = [
  {
    code: "01",
    title: "Art Direction",
    description: "Your brand, translated into a store customers remember and trust",
  },
  {
    code: "02",
    title: "Strategy",
    description: "Online strategy review, positioning, and content strategy",
  },
  {
    code: "03",
    title: "UX",
    description:
      "The core purchasing journey, wireframed with working copy your team refines",
  },
  {
    code: "04",
    title: "Design",
    description: "Home and product pages designed in full, desktop and mobile",
  },
  {
    code: "05",
    title: "Development",
    description: "Modern Shopify theme architecture, optimized for SEO and speed",
  },
  {
    code: "06",
    title: "Handoff",
    description:
      "Expert training and an app stack review; your team runs it without a developer",
  },
];

const WEBSITES_VALUES = [
  {
    eyebrow: "Your team",
    title: "Publish without\na developer",
    paragraphs: [
      "The pain we hear most: the current store is hard to change, and every update waits on a developer.",
      "Our builds are modular. Reusable sections your marketing team assembles into new pages and edits directly, no ticket required.",
    ],
  },
  {
    eyebrow: "Your ad spend",
    title: "Landing pages at\ncampaign speed",
    paragraphs: [
      "Paid campaigns need dedicated landing pages, and they need them this week, not next sprint.",
      "The same reusable sections spin up campaign pages per audience or offer, so your ad team can test and iterate without touching code.",
    ],
  },
  {
    eyebrow: "Your rankings",
    title: "Migrate without\nlosing SEO",
    paragraphs: [
      "The biggest fear in any replatform is losing years of earned SEO overnight.",
      "Nearly a hundred migrations in, our process carries your URLs, redirects, and structured data across, so rankings and traffic come with you.",
    ],
  },
];

const WEBSITES_FAQS: FaqItem[] = [
  {
    question: "What makes Algominds different from other Shopify agencies?",
    answer:
      "As a Shopify agency with 15+ years of platform experience since 2011, we've completed hundreds of projects with a 98% satisfaction rate. Unlike many Shopify development agencies, we offer both strategic guidance and technical execution from our UK and Islamabad studios, treating your website as a living product that drives real business results. Our boutique approach means you work directly with seasoned experts, not junior developers.",
  },
  {
    question: "Do you only work with Shopify, or do you build on other platforms?",
    answer:
      "While we're experienced with multiple platforms, Shopify is our specialty and where we deliver the most value. As dedicated Shopify Plus developers, we believe Shopify offers the best combination of scalability, reliability, and ecosystem support for growing DTC brands. Our deep platform expertise allows us to leverage Shopify's full potential in ways generalist agencies cannot.",
  },
  {
    question: "What does a Algominds Build cost and how long does it take?",
    answer:
      "A Algominds Build runs $15K to $75K and takes 6 to 12 weeks. Most land between $25K and $45K. It is built for funded early-growth brands and established eCommerce teams that need a fast, conversion-focused launch on a structured timeline. We combine proven Shopify architecture with our CRO and DTC experience to ship a store that's ready to scale with paid traffic.",
  },
  {
    question: "Can you migrate my existing website to Shopify?",
    answer:
      "Absolutely. As experienced Shopify developers, we handle migrations from various platforms including WooCommerce, Magento, BigCommerce, and custom solutions. Our migration process includes SEO preservation strategies, data migration (products, customers, orders), URL redirect planning, design improvement opportunities, and performance optimization.",
  },
];

const CRO_PROCESS = [
  {
    code: "01",
    title: "Initial Audit",
    description:
      "We start by assessing your current website, analyzing key metrics, and identifying opportunities for improvement. This deep dive shows what’s working, what’s not, and where we can unlock more profit.",
  },
  {
    code: "02",
    title: "Strategize",
    description:
      "With insights from the audit, we develop a data-driven strategy tailored to your business: hypotheses to test, user experience to optimize, and a clear roadmap to higher conversions.",
  },
  {
    code: "03",
    title: "Design / Develop",
    description:
      "Our team brings the strategy to life through high-converting design and seamless development, so the site looks great, works flawlessly, and is built to drive results.",
  },
  {
    code: "04",
    title: "Test",
    description:
      "A/B tests, heatmaps, and user behavior analysis validate each change before it goes site-wide, refining the experience for maximum impact.",
  },
  {
    code: "05",
    title: "Analyze",
    description:
      "Data doesn’t lie. We track conversions, read the results, and surface the insights that fine-tune your store’s effectiveness for consistent growth.",
  },
  {
    code: "06",
    title: "Implement",
    description:
      "Once a change proves out, we roll it out at scale. From speed to UX, we ship the final steps for long-term success.",
  },
];

const CRO_VALUES = [
  {
    eyebrow: "Start here",
    title: "CRO Website Audit",
    paragraphs: [
      "A full CRO audit of your Shopify storefront with prioritized recommendations based on analytics, UX, and behavior insights. Lower traffic means you need bigger, immediate wins, and the audit finds them.",
    ],
    bullets: [
      "In-depth site and data analysis",
      "Prioritized conversion roadmap",
      "Flat-rate, one-time engagement",
    ],
  },
  {
    eyebrow: "Conversion optimized pages",
    title: "CRO-Focused Shopify Design",
    paragraphs: [
      "Our designers and developers implement high-impact conversion improvements based on CRO strategy, not just aesthetics: landing pages, product pages, or a full redesign.",
    ],
    bullets: [
      "2–3 week delivery for landing pages",
      "Custom designed and developed in house",
      "Unlimited design revisions",
    ],
  },
  {
    eyebrow: "Over 50,000 visitors / month",
    title: "Ongoing CRO Support",
    paragraphs: [
      "We monitor, test, and evolve your Shopify storefront over time to keep lifting conversion rate and AOV. Higher traffic allows nuanced, data-driven refinements through formulated A/B tests.",
    ],
    bullets: [
      "A/B testing",
      "Fully managed and ongoing CRO",
      "In-depth site and data analysis",
      "Free first test",
    ],
  },
];

const CRO_FAQS: FaqItem[] = [
  {
    question: "Is the first test really free?",
    answer:
      "Yes. Your first A/B test is completely free, no strings attached. It's our way of showing the value of optimization before you commit to anything. The only cost is a monthly subscription to the A/B testing Shopify tool we use.",
  },
  {
    question: "How much traffic does my store need to run A/B tests?",
    answer:
      "We typically recommend at least 30,000 monthly visitors to ensure results reach statistical significance. If you're under that, we can still help with other CRO strategies like heatmaps, user testing, or a design audit.",
  },
  {
    question: "Do I need to sign a long-term contract?",
    answer:
      "A/B testing is an ongoing process. It requires consistent iteration to drive meaningful results. That said, not everything needs a long-term commitment. We offer flat-rate pricing for one-time services like landing page design or a CRO audit if you just need a starting point.",
  },
  {
    question: "How long do tests take?",
    answer:
      "Test duration depends on your traffic. Higher-traffic stores can reach meaningful results in as little as 1–2 weeks, while lower-traffic stores may take longer. We'll help you prioritize what to test and when.",
  },
];

const APPS_VALUES = [
  {
    eyebrow: "Storefront",
    title: "Tools your customers\nuse to buy",
    paragraphs: [
      "Part finders, quantity and overage calculators, sample ordering, store locators, configurators. Anything that turns a complicated purchase into a simple one, built into your theme so it feels native.",
    ],
  },
  {
    eyebrow: "Integrations",
    title: "Shopify talking to\nthe rest of the business",
    paragraphs: [
      "ERP, 3PL and warehouse systems, freight carriers, distributor inventory, PIM and accounting. Two-way syncs that keep arrival estimates, stock and pricing honest without anyone re-keying data.",
    ],
  },
  {
    eyebrow: "Operations",
    title: "Admin tools your\nteam lives in",
    paragraphs: [
      "Trade and wholesale applications with approvals, franchise and dealer portals, bundle builders, order routing rules. Embedded in the Shopify admin so there is one place to work.",
    ],
  },
];

const APPS_PROCESS = [
  {
    code: "01",
    title: "Discovery",
    description:
      "A call and a written scope: the problem, the data involved, the Shopify APIs it touches, and what done looks like",
  },
  {
    code: "02",
    title: "Design",
    description:
      "Admin and storefront screens wireframed in Polaris and your theme, so there are no surprises at launch",
  },
  {
    code: "03",
    title: "Build",
    description:
      "A Shopify app on the Admin and Storefront APIs, with webhooks and background jobs sized for your order volume",
  },
  {
    code: "04",
    title: "QA",
    description: "Tested against your real catalog and orders on a development store",
  },
  {
    code: "05",
    title: "Launch",
    description:
      "Installed, monitored and documented, with your team trained on the admin side",
  },
  {
    code: "06",
    title: "Support",
    description:
      "Ongoing through a fractional team retainer, or a sprint when you need the next feature",
  },
];

const APPS_FAQS: FaqItem[] = [
  {
    question: "Do we own the app?",
    answer:
      "Yes. Custom apps are built as your own Shopify app, installed on your store, with the code and the Partner Dashboard app in your name. We host and maintain it under a retainer, or hand it to your team.",
  },
  {
    question: "Will it break when Shopify updates?",
    answer:
      "We build on Shopify's versioned Admin and Storefront APIs and keep the app on a supported version. API deprecations are handled as part of support, before they become a problem.",
  },
  {
    question: "Can you integrate with our ERP or warehouse?",
    answer:
      "That is most of what we do: ERPs including NetSuite, 3PLs and warehouse systems, freight carriers, distributor inventory feeds. If it has an API or a file export, we can sync it, two ways where it matters.",
  },
  {
    question: "How is this different from your public apps?",
    answer:
      "Our public apps (Wholesale, Wishlist, Draft Order Invoices, Bonde) solve common problems for hundreds of stores. Custom work is for the problem only your business has. Often the answer is a public app plus a small custom piece, and we will tell you when that is the cheaper route.",
  },
];

const MIGRATION_STEPS = [
  {
    code: "01",
    title: "Data",
    description:
      "Products, variants, customers, orders, reviews and content moved over complete, mapped and verified. No data loss.",
  },
  {
    code: "02",
    title: "SEO preservation",
    description:
      "Titles, metadata, structured data and internal links carried across so rankings hold or improve after launch.",
  },
  {
    code: "03",
    title: "Redirects",
    description:
      "Every old URL mapped and 301-redirected to its new home, including collections, blog posts and media.",
  },
  {
    code: "04",
    title: "Design upgrade",
    description:
      "Theme setup to match your brand, or a complete redesign on a modern, conversion-focused Shopify foundation.",
  },
  {
    code: "05",
    title: "Performance",
    description:
      "Fast-loading themes, Shopify's optimized checkout and Shop Pay. Clients typically see page loads up to 2x faster.",
  },
  {
    code: "06",
    title: "QA and launch",
    description:
      "Analytics and pixel continuity (GA4, Meta, Klaviyo), full QA, launch support and training so your team is ready on day one.",
  },
];

const MIGRATION_FAQS: FaqItem[] = [
  {
    question: "How long does a Shopify migration take?",
    answer:
      "Most moves take six to twelve weeks, including design. Timing depends mainly on how many pages we design from scratch. The data moves quickly. Getting access to your current store, domain and payment processor usually takes the longest, so we ask for access first.",
  },
  {
    question: "Will I lose SEO rankings when I move to Shopify?",
    answer:
      "No. SEO preservation is part of every migration. We map every old URL to its new home with 301 redirects, carry over titles, metadata and structured data, and keep your internal links intact. Clients see organic traffic preserved or improved after launch.",
  },
  {
    question: "What data gets migrated?",
    answer:
      "Products and variants, customers, order history, reviews, blog posts, pages and media. We map the data model of your current platform to Shopify's, verify counts and spot-check records before launch, so nothing is lost on the way over.",
  },
  {
    question: "Can my store stay live during the migration?",
    answer:
      "Yes. We build the new Shopify store alongside your current one and only switch the domain over when everything is tested. Orders placed in the final stretch are synced before launch so no customer is left behind.",
  },
  {
    question: "Do I need Shopify Plus?",
    answer:
      "Not always. Shopify handles most stores. Shopify Plus makes sense for brands with B2B pricing, custom checkout needs, international storefronts, high order volumes or Magento-level complexity. We'll recommend the right plan on the strategy call.",
  },
  {
    question: "What happens to my apps, plugins and integrations?",
    answer:
      "We audit everything your current store depends on and replace each piece with a Shopify native feature or a trusted app. Analytics and pixels (GA4, Meta, Klaviyo and others) are migrated so tracking continues without a gap.",
  },
  {
    question: "Can you redesign the store at the same time?",
    answer:
      "Yes, and most clients do. A migration is the ideal moment to upgrade the design, since we are rebuilding the front end anyway. See our Shopify website builds for how that works.",
  },
];

const FRACTIONAL_FAQS: FaqItem[] = [
  {
    question: "What does replacing the department actually mean?",
    answer:
      "Strategy, design, development, and project management under one accountable owner. You get the output of four or five hires without recruiting, ramp, or payroll, and one person answers for all of it.",
  },
  {
    question: "How fast do things actually get fixed?",
    answer:
      "Urgent items jump the queue the day they land. Everything else gets scored, scheduled, and tracked in your portal, so you always know what ships next and nothing waits for a status meeting.",
  },
  {
    question: "Can you work with our ad agency, SEO contractor, or in-house team?",
    answer:
      "Yes. Plenty of clients keep a paid or SEO partner, and we are the team that makes their asks real on the store, attribution included. If you would rather consolidate, we can take those lanes too.",
  },
  {
    question: "Can our team still make changes ourselves?",
    answer:
      "Yes. It is your store and your admin. We build so your team can run content, products, and campaigns without us, and we take the work that needs engineers.",
  },
  {
    question: "Do you handle rebuilds and migrations, or only ongoing work?",
    answer:
      "All sorts. Clients point their bandwidth wherever it is needed, so a rebuild or migration can become the focus of the engagement for a stretch. When it is a big lift on a short clock, we scope it as a project alongside the retainer.",
  },
  {
    question: "Is there a minimum commitment?",
    answer:
      "Plans run on 12-month or six-month commitments, and the first month is a paid trial. After it you have seven days to opt out and owe only that month. We are looking for brands where a long-term partnership is on the table.",
  },
  {
    question: "Do you handle email, SEO, or ads?",
    answer:
      "Yes, and increasingly that is the point. Email through Klaviyo and onsite SEO, including AI search visibility, are part of the retainer. Google and Meta management is rolling out now. It all runs through the same team that builds the store, so the landing page, the flow, and the campaign are one piece of work, not three vendors' tickets.",
  },
  {
    question: "Do you work with AI?",
    answer:
      "Two different things, and we keep them separate. Your team learning to use AI for the jobs they already have, like product copy, support macros, ad variations and SEO briefs, is part of the retainer: we run working sessions on it, and we handle AI search visibility so ChatGPT and the shopping agents describe your products accurately. Building AI agents on your store data is not. An agent that answers support from your orders or quotes your B2B customers has to be tested, monitored and tuned continuously after launch, so it runs as its own retainer with its own senior engineer, for brands at $15M+. Ask on the call and we will scope it.",
  },
];

export default async function ProductServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const jsonLd = buildServiceJsonLd({
    name: service.title,
    description: service.description,
    path: service.route,
  });

  const breadcrumbLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Shopify Development Services", path: "/collections/services" },
    { name: service.shortTitle, path: service.route },
  ]);

  const activeFaqs =
    slug === "shopify-websites"
      ? WEBSITES_FAQS
      : slug === "shopify-cro-agency"
      ? CRO_FAQS
      : slug === "custom-shopify-applications"
      ? APPS_FAQS
      : slug === "shopify-migration"
      ? MIGRATION_FAQS
      : FRACTIONAL_FAQS;

  const faqSchema = buildFaqJsonLd(activeFaqs);

  const zia = LIVE_WORK_GRID_CARDS.find((c) => c.slug === "zia-tile")!;
  const bodybio = LIVE_WORK_GRID_CARDS.find((c) => c.slug === "bodybio")!;
  const portola = LIVE_WORK_GRID_CARDS.find((c) => c.slug === "portola-paints")!;
  const omre = LIVE_WORK_GRID_CARDS.find((c) => c.slug === "omre")!;
  const natures = LIVE_WORK_GRID_CARDS.find((c) => c.slug === "natures-answer")!;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {slug === "shopify-websites" && (
        <>
          <LiveMarqueeHero
            eyebrow="Shopify Website Design & Development"
            title="Your website is your flagship. That's how we design it."
            description="Every marketing dollar you spend lands there first. We design Shopify stores that earn trust, guide the customer journey, and convert the traffic you're already paying for."
          />

          <LiveProcessGrid
            eyebrow="The Algominds Build"
            statement={
              <>
                Your store has seconds to earn trust and guide customers towards a purchase.{" "}
                <span className="text-[#0A3395]/75">
                  Our six-phase process is proven to consistently produce beautiful, on-brand stores
                  engineered around the customer journey.
                </span>
              </>
            }
            items={WEBSITES_PROCESS}
          />

          <LiveBuildSpectrumSection />

          <LiveValuesGrid
            eyebrow="Built for growth"
            statement="Your next build decides the next few years of revenue"
            items={WEBSITES_VALUES}
          />

          <LiveWorkStaggeredGrid
            eyebrow="Top projects"
            cards={LIVE_WORK_GRID_CARDS.slice(0, 10)}
          />

          <LivePageIntro
            eyebrow="Shopify migrations"
            dark
            withRule
            statement={
              <>
                Migrating to Shopify? Trusted SEO preservation.{" "}
                <span className="text-[#93C5FD]">
                  Our team has completed close to a hundred migrations from Magento, WooCommerce,
                  etc. No migration is too complex. Ensure your migration goes smoothly with no SEO
                  loss.
                </span>
              </>
            }
            ctaLabel="Book a call"
            ctaHref="#book-a-call"
          />

          <LiveMoreProjectsSection />

          <LiveFitSection
            eyebrow="Built for brands ready to scale up"
            heading="Built for brands that take their store seriously."
            fitIf={[
              "You’re investing in traffic and want stronger returns",
              "Traffic isn’t the issue - conversion is",
              "You’re ready to clarify positioning, messaging, and structure",
              "Your design feels templated, generic, or misaligned with your brand",
              "You understand that trust and journey drive performance",
            ]}
            notAFitIf={[
              "You’re not actively investing in traffic",
              "You only need minor tweaks",
              "You’re not yet generating meaningful revenue or backed by serious funding",
              "You believe aesthetics alone will fix performance",
              "Just looking for implementation not guidance",
            ]}
          />

          <TestimonialsCarousel />

          <LiveServicesMatrixSection eyebrow="Our Services" />

          <LiveLeftFaqSection
            id="faq"
            eyebrow="FAQ"
            statement="Frequently asked questions"
            ctaLabel="Book a call"
            ctaHref="#book-a-call"
            items={WEBSITES_FAQS}
          />
        </>
      )}

      {slug === "shopify-cro-agency" && (
        <>
          <LiveMarqueeHero
            title="The Shopify CRO agency for more conversions, more revenue, more growth."
            description="Powerful data-backed strategies to maximize your Shopify store’s growth. We find where your store leaks revenue, test what actually converts, and ship the fixes. Your first A/B test is on us."
            ctaLabel="Book a Strategy Call"
            cards={CRO_MARQUEE_CARDS}
          />

          <LivePageIntro
            eyebrow="Results, not smoke and mirrors"
            statement={
              <>
                Conversion rate lifts of 11% to 15% and average order value lifts of 12% to 35% on
                the Shopify stores we optimize.{" "}
                <span className="text-[#0A3395]/75">
                  Most stores waste the traffic they pay for because they never test what actually
                  converts. We analyze your site, find your #1 conversion opportunity, and send you
                  a test blueprint you can implement immediately.
                </span>
              </>
            }
            ctaLabel="Get Your Free A/B Test"
            ctaHref="#cro-calculator"
          />

          <LiveProcessGrid
            eyebrow="We handle everything from start to finish"
            statement="Our steps to unlocking more profit. A six-step conversion rate optimization process, from the initial audit through testing, analysis, and implementation, run end to end by our senior team."
            items={CRO_PROCESS}
          />

          <LiveValuesGrid
            eyebrow="Shopify CRO services"
            statement="Select a plan that best fits your business"
            items={CRO_VALUES}
          />

          <CroApproachesSection />

          <CroRoiCalculator />

          <LiveWorkStaggeredGrid
            eyebrow="CRO case studies"
            cards={[EXTRA_WORK_GRID_CARDS.simms, omre, bodybio, portola]}
            ctaText="Read the Case Study"
          />

          <LiveFitSection
            eyebrow="Is this right for you?"
            heading="Built for stores with traffic to optimize."
            fitIf={[
              "You already have traffic and revenue, and want more from both",
              "You do 30,000+ monthly visitors, or want an audit to prepare for testing",
              "You want decisions backed by data, not opinions",
              "You can commit to ongoing iteration, not a one-time fix",
              "You care about AOV and lifetime value, not just conversion rate",
            ]}
            notAFitIf={[
              "You’re still validating the product or just getting started",
              "You want one quick change and no follow-through",
              "You expect results without testing",
              "You value lowest cost over best outcome",
              "You want implementation only, with no strategy",
            ]}
          />

          <TestimonialsCarousel />

          <LiveServicesMatrixSection eyebrow="Our Services" />

          <LiveLeftFaqSection
            id="faq"
            eyebrow="The honest answers"
            statement="Frequently asked questions"
            ctaLabel="Book a call"
            ctaHref="#book-a-call"
            items={CRO_FAQS}
          />
        </>
      )}

      {slug === "custom-shopify-applications" && (
        <>
          <LiveMarqueeHero
            eyebrow="Custom Shopify App Development"
            title="Apps that do what Shopify can't out of the box."
            description="Trade programs, ERP and freight integrations, part finders, the tools your team lives in. We build custom Shopify apps on the same APIs our public apps run on, so they ship in sprints and hold up under real order volume."
          />

          <CustomPublicAppsSection />

          <CustomClientAppsSection />

          <LiveValuesGrid
            eyebrow="What we build"
            statement="Three kinds of custom app. One team that has shipped all of them."
            items={APPS_VALUES}
          />

          <LiveProcessGrid
            eyebrow="How a sprint works"
            statement="Scoped in a week, shipped in sprints. You see working software every Friday, on a development store, before anything touches production."
            items={APPS_PROCESS}
          />

          <SprintPricingMatrix />

          <LiveFitSection
            eyebrow="Is this right for you?"
            heading="Built for stores where the workaround has become the bottleneck."
            fitIf={[
              "An app-store app almost does it, and the gap costs you orders or hours every week",
              "You run B2B, trade, dealer or franchise channels on the same store",
              "Your inventory, pricing or shipping data lives in an ERP, 3PL or distributor system",
              "You're on Shopify or Shopify Plus and doing meaningful volume",
            ]}
            notAFitIf={[
              "You need a theme tweak, not software",
              "An existing app fits and just needs configuring",
              "You're pre-revenue and the spec changes weekly",
              "You want it built off-platform, outside Shopify's APIs",
            ]}
          />

          <TestimonialsCarousel />

          <LiveLeftFaqSection
            id="faq"
            eyebrow="FAQ"
            statement="Frequently asked questions"
            ctaLabel="Book a call"
            ctaHref="#book-a-call"
            items={APPS_FAQS}
          />

          <LiveServicesMatrixSection eyebrow="Our Services" />
        </>
      )}

      {slug === "shopify-migration" && (
        <>
          <MigrationHeroPlanner />

          <div className="bg-white pb-8">
            <div className="ca-brands" aria-label="Migration client launches">
              <div className="ca-brands__wrapper">
                {[0, 1].map((loopIdx) => (
                  <div key={loopIdx} className="ca-brands__row" aria-hidden={loopIdx === 1}>
                    {MIGRATION_MARQUEE_CARDS.map((card, i) => (
                      <div key={`${loopIdx}-${i}`} className="ca-brands__item">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={card.image}
                          alt={loopIdx === 1 ? "" : `${card.client} Shopify migration launch preview — ${card.tag}`}
                          aria-hidden={loopIdx === 1 ? "true" : undefined}
                          width={640}
                          height={480}
                          className="ca-brands__img"
                          loading={loopIdx === 0 && i < 4 ? "eager" : "lazy"}
                        />
                        {card.logo && (
                          <div className="ca-brands__logo">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={card.logo} alt="" aria-hidden="true" width={180} height={60} loading="lazy" />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <LiveProcessGrid
            eyebrow="Every migration includes"
            statement="What's included in every Shopify migration. Migrating data isn't the hardest part. We don't just copy your store, we rebuild it to grow."
            ctaLabel=""
            items={MIGRATION_STEPS}
          />

          <MigrationPlatformSwitcher />

          <LiveWorkStaggeredGrid
            eyebrow="Migration case studies"
            cards={[natures, portola, EXTRA_WORK_GRID_CARDS.stonsho, zia]}
          />

          <LiveLeftFaqSection
            id="faq"
            eyebrow="Migration FAQ"
            statement="Frequently asked questions"
            ctaLabel="Book a call"
            ctaHref="#book-a-call"
            items={MIGRATION_FAQS}
          />

          <TestimonialsCarousel />

          <LiveServicesMatrixSection eyebrow="Our Services" />
        </>
      )}

      {slug === "shopify-fractional-teams" && (
        <>
          <LiveMarqueeHero
            eyebrow="Shopify Plus Premier Development Agency"
            title="Strategy, design and engineering. One senior team."
            description="A senior team that becomes part of yours. In your Slack and on your standups, working from one focused roadmap, with work that keeps shipping."
            ctaLabel="Book a Strategy Call"
          />

          <FractionalCapabilitiesSection />

          <FractionalArchitectureFlow />

          <FractionalMonthOneSection />

          <LivePartnerClientsSection
            eyebrow="Built to stick around"
            statement="We don't just launch projects. We build long-term partnerships, becoming an extension of your team as your business evolves."
            ctaLabel="Book a call"
            ctaHref="#book-a-call"
            clients={LIVE_PARTNER_CLIENTS}
            white
            compactIntro
          />

          <FractionalQuestionsMarquee />

          <FractionalCommunicationWall />

          <FractionalPricingBand />

          <LiveLeftFaqSection
            id="faq"
            eyebrow="FAQ"
            statement="The honest answers, before the call."
            ctaLabel="Book a call"
            ctaHref="#book-a-call"
            items={FRACTIONAL_FAQS}
            largeAnswers
          />

          <TestimonialsCarousel />

          <section className="bg-[#071E54] text-[#FFFFFF] py-16 md:py-24">
            <div className="ca-inner grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
              <div className="lg:col-span-4 space-y-5">
                <h2 className="ca-eyebrow text-[#93C5FD] m-0">Fit &amp; stage</h2>
                <p className="ca-statement text-white m-0 max-w-[20ch]">Book a strategy call</p>
                <PillButton href="#book-a-call" variant="light" size="sm">
                  Book a call
                </PillButton>
              </div>
              <div className="lg:col-span-8 space-y-8">
                <p className="text-[1.125rem] leading-[1.6] text-[#EAF1FF] m-0">
                  The first call is an introduction: some light discovery and a feel for whether we
                  are a fit on both sides. If we are, the next step is Month One: an audit, the
                  first fixes and a roadmap for the next six months. Then you hand your store&apos;s
                  entire task list to a senior team that integrates with yours. No training, no
                  ramp.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-white/15">
                  <div>
                    <h3 className="ca-eyebrow text-[#7DE8C7] mb-2">Who it&apos;s for</h3>
                    <p className="text-[1rem] leading-[1.55] text-[#EAF1FF] m-0">
                      Brands pushing into at minimum eight figures, if not nine, where improvements
                      at scale pay for themselves.
                    </p>
                  </div>
                  <div>
                    <h3 className="ca-eyebrow text-[#93C5FD] mb-2">Who it&apos;s not for</h3>
                    <p className="text-[1rem] leading-[1.55] text-white/70 m-0">
                      Brands earlier than that, or teams looking for sporadic help. The model only
                      works at the right stage, and we hold to that.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <LiveFitSection
            eyebrow="Is this right for you?"
            heading="Built for brands that take their store seriously."
            ctaLabel="Book a call"
            ctaHref="#book-a-call"
            fitIf={[
              "You already have traffic and revenue",
              "Your store is core to growth, not an afterthought",
              "You want the store, email and SEO handled by one team",
              "You're tired of juggling freelancers and agencies",
              "You want consistent improvement, not one-off projects that start from zero",
              "You need senior judgment, not junior execution",
            ]}
            notAFitIf={[
              "You're just getting started or still validating",
              "You just need “a few tweaks”",
              "You value lowest cost over best outcome",
              "You want to manage multiple vendors yourself",
              "You don't value long-term ownership",
            ]}
          />
        </>
      )}

      <StrategyCallSection />
    </>
  );
}
