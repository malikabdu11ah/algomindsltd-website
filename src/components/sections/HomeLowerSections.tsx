import React from "react";
import Link from "next/link";
import { PillButton } from "@/components/ui/PillButton";
import { Reveal } from "@/components/ui/Reveal";
import { TestimonialsCarousel } from "@/components/sections/TestimonialsCarousel";
import { StrategyCallSection } from "@/components/sections/StrategyCallSection";
import { HomeFaqSection } from "@/components/sections/HomeFaqSection";

const LIVE_SERVICES_ROWS = [
  {
    index: "01",
    title: "Shopify Growth & Support Teams",
    description:
      "Hire your super employee. Our senior team of Shopify specialists brings together design, development, CRO, and strategy under one roof. Reliable support, rapid fixes, and a dedicated partner for minor updates to major overhauls.",
    href: "/products/shopify-fractional-teams",
  },
  {
    index: "02",
    title: "Shopify eCommerce Websites",
    description:
      "We design and develop Shopify websites engineered for growth. By focusing on customer trust and intuitive user journeys, we turn visitors into buyers. Our builds ensure your brand doesn’t just blend in, but stands out with a unique, professional shopping experience.",
    href: "/products/shopify-websites",
  },
  {
    index: "03",
    title: "Shopify Migrations",
    description:
      "Move to Shopify from WooCommerce, BigCommerce, Magento or Squarespace without losing the SEO you have earned. We map every product, customer, order and URL, rebuild the front end on a modern theme, and launch with redirects, analytics and training in place.",
    href: "/products/shopify-migration",
  },
  {
    index: "04",
    title: "Shopify Applications",
    description:
      "Powering hundreds of millions of dollars in annual revenue. From complex custom applications to public applications used by hundreds of stores - we've done it all. We know how to build applications that scale.",
    href: "/products/custom-shopify-applications",
  },
  {
    index: "05",
    title: "Shopify Conversion Rate Optimization",
    description:
      "Our CRO process is all about data-driven testing, beautiful design, user psychology and fine-tuning every element between a click and a sale. We identify leaks, run structured experiments and turn browsers into buyers - consistently and effective.",
    href: "/products/shopify-cro-agency",
  },
] as const;

const LIVE_SHOPIFY_APPS = [
  {
    name: "Bonde",
    tagline: "Subscriptions, no transaction fees",
    description:
      "Bonde is a best-in-class Shopify subscription app with no transaction fees. Loyalty, upsells and bundles are built in alongside subscriptions, so one app runs your whole repeat-purchase program instead of five stitched together.",
    href: "/blogs/shopify-application-development/bonde-complete-growth-engine-app-for-shopify",
    storeUrl: "https://apps.shopify.com/bonde-subscription-upsells",
  },
  {
    name: "Onboarding & Wholesale",
    tagline: "B2B for your Shopify store",
    description:
      "Wholesale registration forms with approval, buyer document management, and B2B pricing on any Shopify plan. Unlimited price groups, net terms, and quick order.",
    href: "/pages/b2b-onboarding-wholesale",
    storeUrl: "https://apps.shopify.com/wholesale-b2b-trade-program",
  },
  {
    name: "Wishlist Project Planner",
    tagline: "B2B for your Shopify store",
    description:
      "Shopify wishlist app for B2B & project planning: multiple wishlists, subgroups, quantities, sharing, PDF quotes, draft orders & add to cart.",
    href: "/pages/b2b-wishlist-project-planner",
    storeUrl: "https://apps.shopify.com/wishlist-project-planner",
  },
  {
    name: "Draft Order Invoices",
    tagline: "B2B for your Shopify store",
    description:
      "Customers view & pay draft order invoices from their account page - with PDF downloads, quote requests, automated payment reminders, and Shopify POS support.",
    href: "/pages/draft-order-invoices",
    storeUrl: "https://apps.shopify.com/draft-order-invoices",
  },
  {
    name: "Tile & Paint Calculator",
    tagline: "For tile and paint stores",
    description:
      "Tile and paint buy boxes for Shopify product pages: square feet to whole boxes with overage, coats to containers, spec rows, catalog health and sample tracking. Free.",
    href: "/pages/tile-paint-calculator",
    storeUrl: "https://apps.shopify.com/tile-paint-calculator",
  },
] as const;

const LIVE_BLOG_CARDS = [
  {
    title: "Shopify Shell: What It Does Today, and Should You Use It Yet?",
    date: "Dec 21, 2026",
    dateTime: "2026-12-21",
    href: "/blogs/shopify/shopify-shell-enterprise-storefront-architecture",
    aspectClass: "md:aspect-[448/514] aspect-[448/330]",
    framed: true,
    artBg: "/images/live/blog/blog-fallback-1.jpg",
    image: "/images/live/blog/shopify-shell-raffle-app-hero.jpg",
    imageAlt:
      "A raffle app built by Shopify Shell, showing entries, days left and a Draw winner button",
  },
  {
    title: "Shopify Canvas: How to Use It and What It Can't Do Yet",
    date: "Dec 21, 2026",
    dateTime: "2026-12-21",
    href: "/blogs/shopify/shopify-canvas-modular-campaign-pages",
    aspectClass: "md:aspect-[448/411] aspect-[448/330]",
    framed: true,
    artBg: "/images/live/blog/blog-fallback-2.jpg",
    image: "/images/live/blog/shopify-canvas-overview-hero.jpg",
    imageAlt:
      "Shopify Canvas showing the home page, product and collection templates of a store side by side",
  },
  {
    title:
      "Hiring Someone to Run Your Shopify Store: Freelancers, a Generalist Agency or a Senior Shopify Team",
    date: "Dec 01, 2026",
    dateTime: "2026-12-01",
    href: "/blogs/shopify/hiring-someone-to-run-your-shopify-store",
    aspectClass: "md:aspect-[448/300] aspect-[16/10]",
    framed: false,
    artBg: "",
    image: "/images/live/blog/blog-fallback-3.jpg",
    imageAlt:
      "Dedicated senior Shopify Plus engineering team collaboration preview for store management",
  },
] as const;

function ShopifyBagMonoSvg() {
  return (
    <svg width="24" height="24" viewBox="0 0 30 30" fill="currentColor" aria-hidden="true">
      <path d="m23.1 3.54c-0.02 0-0.07 0.03-0.09 0.03-0.03 0-0.36 0.09-0.9 0.26-0.52-1.54-1.47-2.96-3.13-2.96h-0.14c-0.36-0.5-0.92-0.83-1.57-0.87-3.88 0-5.74 4.84-6.32 7.3-1.49 0.46-2.58 0.8-2.7 0.85-0.84 0.26-0.87 0.29-0.96 1.08-0.1 0.58-2.29 17.58-2.29 17.58l16.95 3.18zm-3.74-1.61c0.86 0.09 1.42 1.08 1.78 2.19q-0.65 0.21-1.44 0.46v-0.31q0-0.08 0-0.17-0.01-1.17-0.36-2.22c0 0 0.02 0.05 0.02 0.05zm-0.68 2.79v0.17c-0.94 0.29-1.97 0.61-2.99 0.92 0.26-1.61 1.24-2.94 2.58-3.7l0.03-0.01c0.25 0.7 0.39 1.52 0.39 2.36q0 0.14-0.01 0.28 0-0.01 0-0.02zm-1.54-3.68q0.29 0 0.51 0.17c-1.75 1.04-2.95 2.86-3.14 4.96v0.02q-1.23 0.4-2.36 0.73c0.65-2.24 2.22-5.87 4.99-5.87zm0.67 13.09c-0.64-0.32-1.4-0.52-2.21-0.53-1.81 0-1.88 1.13-1.88 1.42 0 1.54 4.05 2.15 4.05 5.79q0.02 0.2 0.02 0.43c0 2.36-1.91 4.27-4.27 4.27q-0.01 0-0.01 0-0.08 0-0.17 0c-1.67 0-3.18-0.7-4.25-1.83l0.8-2.61c0.78 0.68 1.75 1.15 2.82 1.33h0.03q0.02 0 0.04 0c0.65 0 1.17-0.52 1.18-1.16 0-2.03-3.31-2.12-3.31-5.45q0-0.03 0-0.07c0-3.02 2.45-5.48 5.47-5.48q0.3 0 0.58 0.03h-0.02q0.12-0.01 0.26-0.01 1.14 0.01 2.11 0.48l-0.03-0.02-1.18 3.4zm4.53 15.83l9.02-1.95c0 0-3.25-22.01-3.28-22.15-0.02-0.14-0.13-0.24-0.26-0.24-0.12 0-2.41-0.17-2.41-0.17 0 0-1.6-1.6-1.8-1.77q-0.07-0.06-0.15-0.09l-1.15 26.37z" />
    </svg>
  );
}

export function HomeLowerSections() {
  return (
    <>
      {/* Live Dark Testimonials Carousel (`.ca-testimonials-section`) */}
      <TestimonialsCarousel />

      {/* Live Services Matrix (`01–05`, `.ca-services-section`) */}
      <section className="bg-[#F8FBFF] text-[#071B47] py-12 md:py-[72px]">
        <div className="ca-inner">
          <p className="ca-eyebrow text-[#0A3395] mb-6">Our Services</p>

          <div className="border-b border-[#D8E2F0]">
            {LIVE_SERVICES_ROWS.map((svc, idx) => (
              <Reveal
                key={svc.index}
                delay={idx * 0.04}
                className="grid grid-cols-[auto_1fr] md:grid-cols-[56px_minmax(0,1fr)_minmax(0,1fr)] gap-4 md:gap-x-10 md:gap-y-6 items-start py-8 border-t border-[#D8E2F0]"
              >
                <div className="text-[2.25rem] leading-none text-[#0A3395]/75" aria-hidden="true">
                  {svc.index}
                </div>
                <h2 className="ca-heading-3 text-[#071B47] m-0">{svc.title}</h2>
                <div className="col-span-2 md:col-span-1 flex flex-col items-start gap-6">
                  <p className="text-[1rem] leading-[1.5] text-[#1E335C] m-0">{svc.description}</p>
                  <PillButton href={svc.href} variant="outline" size="sm">
                    Learn More
                  </PillButton>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Live 5-Row Public Shopify Apps Section (`.ca-apps-section`, `#FFFFFF`) */}
      <section id="apps" className="bg-[#EDF3FC] text-[#071B47] py-14 md:py-20">
        <div className="ca-inner">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 md:gap-10 mb-14 md:mb-[120px]">
            <div className="max-w-[920px]">
              <h2 className="ca-heading-2 m-0 md:indent-[7vw]">
                Our apps power hundreds of Shopify stores and reach millions of customers every
                month.
              </h2>
              <p className="mt-6 max-w-[640px] text-[1.125rem] md:text-[1.25rem] leading-[1.4] tracking-[-0.02em] text-[#1E335C]">
                They&apos;re built specifically for established, high-revenue business owners, with
                features tailored to the way they actually run their stores.
              </p>
            </div>

            <div className="order-first md:order-none flex flex-row-reverse md:flex-col items-center md:items-end justify-between md:self-stretch gap-4 md:gap-6 shrink-0">
              <PillButton href="#book-a-call" variant="outline" size="sm">
                Book a call
              </PillButton>
              <p className="ca-eyebrow text-[#0A3395] md:pt-1.5 md:text-right">Our Shopify Apps</p>
            </div>
          </div>

          <ul className="border-b border-[#D8E2F0] m-0 p-0 list-none">
            {LIVE_SHOPIFY_APPS.map((app) => (
              <li
                key={app.name}
                className="grid grid-cols-1 md:grid-cols-[minmax(0,395px)_minmax(0,480px)_auto] justify-between gap-6 md:gap-x-10 items-start py-10 border-t border-[#D8E2F0]"
              >
                <div className="flex flex-col gap-2.5">
                  <h3 className="text-[2.25rem] leading-[1.1] tracking-[-0.03em] m-0">
                    <Link
                      href={app.href}
                      className="text-inherit no-underline hover:underline underline-offset-[0.12em]"
                    >
                      {app.name}
                    </Link>
                  </h3>
                  <p className="text-[1rem] leading-[1.2] tracking-[-0.02em] uppercase text-[#475E88] m-0">
                    {app.tagline}
                  </p>
                </div>

                <p className="text-[1rem] leading-[1.5] text-[#1E335C] m-0">{app.description}</p>

                <div className="flex justify-start md:justify-end">
                  <a
                    href={app.storeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${app.name}: Find it on the Shopify App Store`}
                    className="inline-flex items-center gap-2 h-[42px] pl-[14px] pr-[18px] rounded-full bg-[#0A3395] text-white no-underline whitespace-nowrap hover:opacity-85 transition-opacity"
                  >
                    <ShopifyBagMonoSvg />
                    <span className="flex flex-col gap-[2px] leading-none">
                      <span className="text-[0.5rem] font-semibold tracking-[0.04em] uppercase">
                        Find it on the
                      </span>
                      <span className="text-[1rem] font-semibold tracking-[-0.01em]">
                        Shopify App Store
                      </span>
                    </span>
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Live Staggered Scale & Shopify Blog Section (`.ca-blog-section`, `#071E54`) */}
      <section className="bg-gradient-to-br from-[#071E54] via-[#092878] to-[#0A3395] text-white py-14 md:py-20">
        <div className="ca-inner">
          <h2 className="ca-eyebrow text-[#EAF1FF] pb-6 mb-8 md:mb-10 border-b border-white/20">
            Scale &amp; Shopify Blog
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 items-start">
            {LIVE_BLOG_CARDS.map((card) => (
              <Link
                key={card.title}
                href={card.href}
                className="group flex flex-col gap-6 text-inherit no-underline"
              >
                <div
                  className={`relative overflow-hidden bg-white/8 ${card.aspectClass}`}
                >
                  {card.framed ? (
                    <>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={card.artBg}
                        alt=""
                        aria-hidden="true"
                        width={640}
                        height={480}
                        loading="lazy"
                        decoding="async"
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={card.image}
                        alt={card.imageAlt}
                        width={640}
                        height={480}
                        loading="lazy"
                        decoding="async"
                        className="absolute inset-0 m-auto w-auto h-auto max-w-[86%] max-h-[86%] rounded-lg shadow-[0_20px_48px_#00000073] transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </>
                  ) : (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={card.image}
                      alt={card.imageAlt}
                      width={640}
                      height={420}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  )}
                </div>

                <div className="flex flex-col gap-4">
                  <h3 className="text-[1.5rem] leading-[1.1] tracking-[-0.03em] font-normal group-hover:opacity-80 transition-opacity m-0">
                    {card.title}
                  </h3>
                  <p className="text-[1rem] leading-[1.2] tracking-[-0.02em] uppercase text-[#93C5FD] m-0">
                    <time dateTime={card.dateTime}>{card.date}</time>
                  </p>
                </div>
              </Link>
            ))}

            <div className="md:col-start-3 md:justify-self-end flex w-full md:w-auto pt-2">
              <PillButton
                href="/blogs/shopify"
                variant="light"
                size="sm"
                className="w-full md:w-auto"
              >
                View All
              </PillButton>
            </div>
          </div>
        </div>
      </section>

      {/* Live Google Meet 30-Minute Scheduler (`#book-a-call`, `#FFFFFF`) */}
      <StrategyCallSection />

      {/* Live 3-Category Tabbed FAQ Accordion (`#home-faq`, `#FFFFFF`) */}
      <HomeFaqSection />
    </>
  );
}
