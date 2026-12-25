import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MARKET_CITIES, getMarketCityBySlug } from "@/content/markets";
import { LIVE_WORK_GRID_CARDS } from "@/content/live-media";
import { buildBreadcrumbJsonLd, buildFaqJsonLd, buildPageMetadata } from "@/lib/seo";
import { LiveStudioAndMarketView } from "@/components/sections/LiveEditorialTemplates";

export async function generateStaticParams() {
  return MARKET_CITIES.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const city = getMarketCityBySlug(slug);
  if (!city) {
    return buildPageMetadata({
      title: "Global Shopify Plus Markets | Algominds",
      description: "Shopify Plus agency serving high-growth commerce brands worldwide.",
      path: "/blogs/markets",
    });
  }
  return buildPageMetadata({
    title: `Shopify Plus Agency in ${city.city}, ${city.stateAbbr} | Algominds`,
    description: `Dedicated senior Shopify Plus builds, migrations, CRO, fractional teams & NetSuite ERP integrations for ${city.city}, ${city.state} eCommerce brands.`,
    path: city.route,
  });
}

export default async function CityMarketPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const city = getMarketCityBySlug(slug);
  if (!city) notFound();

  const localFaqs = [
    {
      question: `How does Algominds collaborate with ${city.city}, ${city.stateAbbr} eCommerce teams?`,
      answer: `Our senior strategists, designers, and engineers work inside your Slack channels daily and host live Google Meet roadmap sessions tuned to ${city.city} business hours—with zero junior handoffs.`,
    },
    {
      question: `What services does Algominds offer in ${city.city}?`,
      answer: `We deliver Fractional Shopify Teams ($6k–$20k/mo), Custom Shopify Plus Website Builds ($15k–$100k+), zero-SEO-loss Migrations, B2B Wholesale Portals, NetSuite / Dynamics 365 ERP integrations, and high-velocity CRO.`,
    },
    {
      question: `Do you work with both D2C and B2B wholesale brands in ${city.state}?`,
      answer: `Yes—across ${city.industries.join(", ")}, we architect unified D2C + Shopify Plus B2B storefronts alongside custom public apps like B2B Onboarding & Wholesale and Draft Order Invoices.`,
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildBreadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Markets", path: "/blogs/markets" },
              { name: `${city.city}, ${city.stateAbbr}`, path: city.route },
            ])
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildFaqJsonLd(localFaqs)),
        }}
      />

      <LiveStudioAndMarketView
        eyebrow={`${city.state} (${city.stateAbbr}) · Shopify Plus Engineering`}
        title={`Shopify Plus Agency in ${city.city}, ${city.stateAbbr}`}
        description={city.regionNote}
        sections={[
          {
            id: "capabilities",
            heading: `Scaling Shopify Plus Brands in ${city.city}`,
            paragraphs: [
              city.regionNote,
              `Whether your team operates across ${city.industries.join(", ")}, Algominds replaces scattered freelancers with one cohesive Shopify Plus engineering & conversion partner.`,
            ],
            bullets: [
              "Fractional Senior Teams ($6k–$20k/mo, Month One $6,000 paid trial)",
              "Custom Shopify Plus Flagship Builds & Redesigns ($15k–$100k+)",
              "Zero-SEO-loss Migrations from Magento, WooCommerce & BigCommerce",
              "B2B Wholesale Portals, Custom ERP Connectors & CRO Sprints",
            ],
          },
        ]}
        cards={LIVE_WORK_GRID_CARDS.slice(0, 6)}
        faqs={localFaqs}
      />
    </>
  );
}
