import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BLOG_POSTS, getBlogPostBySlug } from "@/content/blog";
import { getLivePageSpec } from "@/content/live-editorial-registry";
import { buildArticleJsonLd, buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { getSeoForRoute } from "@/lib/seo-meta";
import { LiveArticleView } from "@/components/sections/LiveEditorialTemplates";

export async function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) {
    return buildPageMetadata({
      title: "Shopify Growth Blog | AlgoMinds",
      description: "AlgoMinds engineering and growth guides for Shopify Plus brands.",
      path: "/blogs/shopify",
    });
  }
  return buildPageMetadata({
    ...getSeoForRoute(post.route, {
      title: `${post.title} | AlgoMinds`,
      description: post.excerpt,
      ogType: "article",
    }),
    path: post.route,
    ogType: "article",
    publishedTime: post.date,
    keywords: post.tags,
  });
}

export default async function BlogPostArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const spec = getLivePageSpec(post.route) ?? {
    route: post.route,
    title: `${post.title} | Algominds`,
    description: post.excerpt,
    h1: post.title,
    eyebrow: post.tags[0] || "Shopify Growth",
    summary: post.excerpt,
    date: post.date,
    darkHero: true,
    pills: post.tags,
    heroImage: "/images/live/pages/blog-fallback-1.jpg",
    galleryImages: [],
    sections: post.sections.map((s, idx) => ({
      id: `section-${idx + 1}`,
      heading: s.heading,
      paragraphs: [s.body],
      bullets: [],
    })),
    faqs: [],
  };

  const related = BLOG_POSTS.filter((p) => p.slug !== post.slug)
    .slice(0, 3)
    .map((p) => ({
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
              headline: post.title,
              description: post.excerpt,
              path: post.route,
              author: post.author,
              datePublished: post.date,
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
              { name: "Shopify Growth Blog", path: "/blogs/shopify" },
              { name: post.title, path: post.route },
            ])
          ),
        }}
      />

      <LiveArticleView
        spec={spec}
        relatedArticles={related}
        tags={post.tags}
        readTime={post.readTime}
      />
    </>
  );
}
