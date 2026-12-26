import React from "react";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { getSeoForRoute } from "@/lib/seo-meta";
import { BLOG_POSTS, getAllBlogTags } from "@/content/blog";
import { LivePageIntro } from "@/components/sections/LiveSubpageBlocks";
import { BlogDirectoryInteractive } from "@/components/sections/BlogDirectoryInteractive";
import { StrategyCallSection } from "@/components/sections/StrategyCallSection";

export const metadata: Metadata = buildPageMetadata({
  ...getSeoForRoute("/blogs/shopify-experts"),
  path: "/blogs/shopify-experts",
  noIndex: true,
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
