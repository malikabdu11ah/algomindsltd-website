import React from "react";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { BLOG_POSTS, getAllBlogTags } from "@/content/blog";
import { LivePageIntro } from "@/components/sections/LiveSubpageBlocks";
import { BlogDirectoryInteractive } from "@/components/sections/BlogDirectoryInteractive";
import { StrategyCallSection } from "@/components/sections/StrategyCallSection";

export const metadata: Metadata = buildPageMetadata({
  title: "Shopify Experts Insights & Playbooks | Algominds",
  description:
    "Curated Shopify Plus architecture briefs, expert recommendations, CRO tear-downs, and migration guides authored by Algominds Ltd.",
  path: "/blogs/shopify-experts",
});

export default function ShopifyExpertsIndexPage() {
  const tags = getAllBlogTags();

  return (
    <>
      <LivePageIntro
        eyebrow="Editorial & Advisory"
        title="Shopify Experts"
        display
        isH1
        subtitle="Practical engineering playbooks, ERP lessons, and conversion notes for eight- and nine-figure Shopify merchants."
      />

      <BlogDirectoryInteractive posts={BLOG_POSTS} tags={tags} />

      <StrategyCallSection />
    </>
  );
}
