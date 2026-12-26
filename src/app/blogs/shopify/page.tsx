import React from "react";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { getSeoForRoute } from "@/lib/seo-meta";
import { BLOG_POSTS, getAllBlogTags } from "@/content/blog";
import { LivePageIntro } from "@/components/sections/LiveSubpageBlocks";
import { BlogDirectoryInteractive } from "@/components/sections/BlogDirectoryInteractive";
import { StrategyCallSection } from "@/components/sections/StrategyCallSection";

export const metadata: Metadata = buildPageMetadata({
  ...getSeoForRoute("/blogs/shopify"),
  path: "/blogs/shopify",
});

export default function ShopifyBlogPage() {
  const tags = getAllBlogTags();

  return (
    <>
      <LivePageIntro
        eyebrow="Blog"
        title="Scaling & Shopify Blog"
        display
        isH1
      />

      <BlogDirectoryInteractive posts={BLOG_POSTS} tags={tags} />

      <StrategyCallSection />
    </>
  );
}
