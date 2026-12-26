import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CASE_STUDIES, getWorkCaseBySlug } from "@/content/case-studies";
import { VERTICAL_HUBS, getVerticalHubBySlug } from "@/content/verticals";
import { LIVE_WORK_GRID_CARDS, EXTRA_WORK_GRID_CARDS } from "@/content/live-media";
import { getLivePageSpec } from "@/content/live-editorial-registry";
import { buildBreadcrumbJsonLd, buildFaqJsonLd, buildPageMetadata } from "@/lib/seo";
import { getSeoForRoute } from "@/lib/seo-meta";
import { TilePaintCalculator } from "@/components/interactive/TilePaintCalculator";
import { CaseStudyTemplate } from "@/components/sections/CaseStudyTemplate";
import { LiveVerticalHubView } from "@/components/sections/LiveEditorialTemplates";

const EXTRA_WORK_SLUGS = [
  "stonsho-shopify-plus-website",
  "johnny-fairways-shopify-build-case-study",
  "conspire-agency-website",
  "bramble-kids",
  "cousins-fried-seafood",
  "method-race-wheels",
  "impact-canopy",
  "plura-coffee",
] as const;

const EXTRA_HUB_SLUGS = ["shopify-agency-for-b2b-wholesale-brands"] as const;

export async function generateStaticParams() {
  const workSlugs = CASE_STUDIES.filter((c) => c.category === "work").map((c) => ({
    slug: c.slug,
  }));
  const verticalSlugs = VERTICAL_HUBS.map((v) => ({ slug: v.slug }));
  return [
    ...verticalSlugs,
    ...workSlugs,
    ...EXTRA_HUB_SLUGS.map((slug) => ({ slug })),
    ...EXTRA_WORK_SLUGS.map((slug) => ({ slug })),
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const hub = getVerticalHubBySlug(slug);
  if (hub) {
    return buildPageMetadata({
      ...getSeoForRoute(hub.route, {
        title: `${hub.title} | AlgoMinds`,
        description: hub.heroSubhead,
      }),
      path: hub.route,
    });
  }
  const cs = getWorkCaseBySlug(slug);
  if (cs) {
    return buildPageMetadata({
      ...getSeoForRoute(cs.route, {
        title: `${cs.client}: ${cs.vertical} Shopify Case Study | AlgoMinds`,
        description: cs.summary,
      }),
      path: cs.route,
    });
  }
  const spec = getLivePageSpec(`/blogs/work/${slug}`);
  if (spec) {
    return buildPageMetadata({
      ...getSeoForRoute(spec.route, {
        title: spec.title || `${spec.h1} | AlgoMinds`,
        description: spec.description || spec.summary,
      }),
      path: spec.route,
    });
  }
  return buildPageMetadata({
    title: "Work Case Study | AlgoMinds",
    description: "Explore Shopify Plus client builds and case studies engineered by AlgoMinds.",
    path: "/blogs/work",
  });
}

export default async function WorkSlugPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  const verticalHub = getVerticalHubBySlug(slug);
  if (verticalHub) {
    const spec = getLivePageSpec(verticalHub.route);
    const matchingCards = verticalHub.featuredCaseSlugs
      .map(
        (s) =>
          LIVE_WORK_GRID_CARDS.find((c) => c.route.endsWith(`/${s}`)) ||
          (s === "beverly-hills-motoring" ? EXTRA_WORK_GRID_CARDS.stonsho : undefined)
      )
      .filter((c): c is NonNullable<typeof c> => Boolean(c));

    const hubCards =
      matchingCards.length > 0 ? matchingCards : LIVE_WORK_GRID_CARDS.slice(0, 4);

    const sections =
      spec && spec.sections.length > 0
        ? spec.sections
        : verticalHub.domainPillars.map((p, idx) => ({
            id: `pillar-${idx + 1}`,
            heading: p.title,
            paragraphs: [p.detail],
            bullets: [],
          }));

    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(
              buildBreadcrumbJsonLd([
                { name: "Home", path: "/" },
                { name: "Work", path: "/blogs/work" },
                { name: verticalHub.shortLabel, path: verticalHub.route },
              ])
            ),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(buildFaqJsonLd(verticalHub.faqs)),
          }}
        />

        <LiveVerticalHubView
          eyebrow={verticalHub.eyebrow}
          title={verticalHub.heroHeadline}
          lead={verticalHub.heroSubhead}
          pills={[
            "Shopify Plus Premier Partner",
            "B2B & Wholesale",
            verticalHub.shortLabel,
            "NetSuite & ERP",
            "Senior Team",
          ]}
          collageImages={hubCards.slice(0, 3).map((c) => c.backdropImage)}
          cards={hubCards}
          sections={sections}
          faqs={verticalHub.faqs}
          extraSlot={
            verticalHub.hasTileCalculator ? (
              <section className="bg-[#EDF3FC] text-[#071B47] py-14 md:py-20 border-t border-b border-[#D8E2F0]/80">
                <div className="ca-inner space-y-6">
                  <div className="max-w-2xl space-y-2">
                    <p className="ca-eyebrow text-[#0A3395]">Interactive Vertical Proof</p>
                    <h2 className="ca-heading-2">
                      Live Tile &amp; Paint Buy-Box Coverage Calculator
                    </h2>
                    <p className="text-[#2C426B]">
                      Interactive bidirectional math modeled on Algominds architectural buy boxes:
                      test <code>24 sq ft</code> with <code>15%</code> overage or switch to Paint
                      Two-Coat estimation.
                    </p>
                  </div>
                  <TilePaintCalculator />
                </div>
              </section>
            ) : undefined
          }
        />
      </>
    );
  }

  // Extra B2B Wholesale Vertical Hub from live sitemap
  if (slug === "shopify-agency-for-b2b-wholesale-brands") {
    const spec = getLivePageSpec(`/blogs/work/${slug}`)!;
    const hubCards = [
      LIVE_WORK_GRID_CARDS.find((c) => c.slug === "zia-tile")!,
      LIVE_WORK_GRID_CARDS.find((c) => c.slug === "natures-answer")!,
      LIVE_WORK_GRID_CARDS.find((c) => c.slug === "bsd-haus")!,
      EXTRA_WORK_GRID_CARDS.stonsho,
    ];
    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(
              buildBreadcrumbJsonLd([
                { name: "Home", path: "/" },
                { name: "Work", path: "/blogs/work" },
                { name: "B2B & Wholesale Brands", path: spec.route },
              ])
            ),
          }}
        />
        {spec.faqs.length > 0 && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(buildFaqJsonLd(spec.faqs)),
            }}
          />
        )}
        <LiveVerticalHubView
          eyebrow={spec.eyebrow || "B2B & Wholesale Shopify Plus"}
          title={spec.h1}
          lead={spec.summary || spec.description}
          pills={
            spec.pills.length > 0
              ? spec.pills
              : ["B2B Catalogs", "Net Terms", "Trade Onboarding", "ERP Sync"]
          }
          collageImages={spec.galleryImages.slice(0, 3)}
          cards={hubCards}
          sections={spec.sections}
          faqs={spec.faqs}
        />
      </>
    );
  }

  // Existing 16 work case studies OR extra 8 live work case studies
  const cs = getWorkCaseBySlug(slug);
  if (cs) {
    return <CaseStudyTemplate study={cs} />;
  }

  const extraSpec = getLivePageSpec(`/blogs/work/${slug}`);
  if (!extraSpec) notFound();

  const syntheticStudy = {
    slug,
    route: extraSpec.route,
    client: extraSpec.h1.split(":")[0].trim(),
    category: "work" as const,
    vertical: extraSpec.eyebrow || "Shopify Plus",
    headline: extraSpec.h1,
    summary: extraSpec.summary || extraSpec.description,
    challenge:
      extraSpec.sections[0]?.paragraphs[0] ||
      extraSpec.description ||
      extraSpec.summary,
    solution:
      extraSpec.sections[1]?.paragraphs[0] ||
      extraSpec.sections[0]?.paragraphs[1] ||
      extraSpec.summary,
    outcomes:
      extraSpec.sections[0]?.bullets.slice(0, 4).length
        ? extraSpec.sections[0].bullets.slice(0, 4)
        : extraSpec.pills.slice(0, 4),
    deliverables:
      extraSpec.pills.length > 0
        ? extraSpec.pills
        : ["Website design & development", "Shopify Plus", "CRO"],
    liveUrlLabel: "algomindsltd.com",
    image: extraSpec.heroImage || "/images/live/pages/zia-tile-card.jpg",
  };

  return <CaseStudyTemplate study={syntheticStudy} />;
}
