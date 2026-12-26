import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CASE_STUDIES, getAppDevCaseBySlug } from "@/content/case-studies";
import { BLOG_POSTS } from "@/content/blog";
import { getLivePageSpec } from "@/content/live-editorial-registry";
import { buildArticleJsonLd, buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { getSeoForRoute } from "@/lib/seo-meta";
import { CaseStudyTemplate } from "@/components/sections/CaseStudyTemplate";
import { LiveArticleView } from "@/components/sections/LiveEditorialTemplates";

const EXTRA_APP_DEV_SLUGS = ["health-supplements"] as const;

export async function generateStaticParams() {
  const caseSlugs = CASE_STUDIES.filter((c) => c.category === "app-dev").map((c) => ({
    slug: c.slug,
  }));
  return [...caseSlugs, ...EXTRA_APP_DEV_SLUGS.map((slug) => ({ slug }))];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = getAppDevCaseBySlug(slug);
  if (study) {
    return buildPageMetadata({
      ...getSeoForRoute(study.route, {
        title: `${study.client} — Shopify App Case Study | AlgoMinds`,
        description: study.summary,
      }),
      path: study.route,
    });
  }
  const spec = getLivePageSpec(`/blogs/shopify-application-development/${slug}`);
  if (spec) {
    return buildPageMetadata({
      ...getSeoForRoute(spec.route, {
        title: spec.title,
        description: spec.description,
      }),
      path: spec.route,
    });
  }
  return buildPageMetadata({
    title: "Shopify Application Development | AlgoMinds",
    description: "Custom Shopify application architecture and integrations by AlgoMinds.",
    path: "/products/custom-shopify-applications",
  });
}

export default async function AppDevStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getAppDevCaseBySlug(slug);
  if (study) return <CaseStudyTemplate study={study} />;

  const spec = getLivePageSpec(`/blogs/shopify-application-development/${slug}`);
  if (!spec) notFound();

  const related = BLOG_POSTS.slice(0, 3).map((p) => ({
    title: p.title,
    date: p.date,
    route: p.route,
    excerpt: p.excerpt,
    tags: p.tags,
  }));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildArticleJsonLd({
              headline: spec.h1,
              description: spec.description || spec.summary,
              path: spec.route,
              author: "AlgoMinds",
            })
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildBreadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "App Development", path: "/blogs/shopify-application-development" },
              { name: spec.h1, path: spec.route },
            ])
          ),
        }}
      />
      <LiveArticleView
        spec={spec}
        relatedArticles={related}
        tags={["Shopify Apps", "Health & Supplements", "Shopify Plus"]}
      />
    </>
  );
}
