"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import type { BlogPostItem } from "@/content/types";

const TOP_ART_META: Record<
  string,
  {
    art: string;
    inset?: string;
    displayDate: string;
    liveTitle?: string;
  }
> = {
  "shopify-shell-enterprise-storefront-architecture": {
    art: "/images/live/pages/blog-fallback-1.jpg",
    inset: "/images/live/pages/shopify-shell-raffle-app-hero.jpg",
    displayDate: "Dec 21, 2026",
  },
  "shopify-shell": {
    art: "/images/live/pages/blog-fallback-1.jpg",
    inset: "/images/live/pages/shopify-shell-raffle-app-hero.jpg",
    displayDate: "Dec 21, 2026",
  },
  "shopify-canvas-modular-campaign-pages": {
    art: "/images/live/pages/blog-fallback-2.jpg",
    inset: "/images/live/pages/shopify-canvas-overview-hero.jpg",
    displayDate: "Dec 21, 2026",
  },
  "shopify-canvas": {
    art: "/images/live/pages/blog-fallback-2.jpg",
    inset: "/images/live/pages/shopify-canvas-overview-hero.jpg",
    displayDate: "Dec 21, 2026",
  },
  "hiring-someone-to-run-your-shopify-store": {
    art: "/images/live/pages/blog-fallback-3.jpg",
    displayDate: "Dec 01, 2026",
  },
  "hire-someone-to-run-your-shopify-store": {
    art: "/images/live/pages/blog-fallback-3.jpg",
    displayDate: "Dec 01, 2026",
  },
};

export function BlogDirectoryInteractive({
  posts,
  tags,
}: {
  posts: BlogPostItem[];
  tags: string[];
}) {
  const [selectedTag, setSelectedTag] = useState<string>("All");
  const [page, setPage] = useState<number>(1);
  const perPage = 12;

  const filtered = useMemo(() => {
    if (selectedTag === "All") return posts;
    return posts.filter((p) => p.tags.includes(selectedTag));
  }, [posts, selectedTag]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / perPage));
  const safePage = Math.min(page, pageCount);
  const visible = filtered.slice((safePage - 1) * perPage, safePage * perPage);

  return (
    <section className="bg-white text-[#071B47] py-12 md:py-20">
      <div className="ca-inner">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-12">
          <h2 className="ca-eyebrow text-[#0A3395] m-0">Latest articles</h2>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter articles by topic">
            {["All", ...tags].map((tag) => {
              const active = selectedTag === tag;
              return (
                <button
                  key={tag}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setSelectedTag(tag);
                    setPage(1);
                  }}
                  className={`min-h-[38px] px-3.5 rounded-full text-[0.8125rem] tracking-[-0.01em] border transition-colors cursor-pointer ${
                    active
                      ? "bg-[#0A3395] text-white border-[#0A3395]"
                      : "bg-white text-[#2C426B] border-[#D8E2F0] hover:border-[#0A3395]/55"
                  }`}
                >
                  {tag}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
          {visible.map((post, idx) => {
            const artMeta = TOP_ART_META[post.slug];
            const isVisualCard = Boolean(artMeta) && safePage === 1 && idx < 3;

            if (isVisualCard && artMeta) {
              return (
                <article key={post.slug} className="group flex flex-col gap-5">
                  <Link href={post.route} className="block space-y-5 focus-visible:outline-2">
                    <div className="relative aspect-[1240/656] overflow-hidden rounded-sm bg-[#EDF3FC]">
                      <img
                        src={artMeta.art}
                        alt=""
                        aria-hidden="true"
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                      {artMeta.inset && (
                        <div className="absolute inset-x-[7.5%] inset-y-[9.5%] shadow-2xl overflow-hidden rounded-sm border border-[#D8E2F0]/80">
                          <img
                            src={artMeta.inset}
                            alt={post.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}
                    </div>
                    <h3 className="text-[clamp(1.25rem,1.8vw,1.5rem)] font-medium leading-[1.2] tracking-[-0.025em] text-[#071B47] group-hover:text-[#33486E] transition-colors m-0">
                      {post.title}
                    </h3>
                    <p className="text-[0.875rem] tracking-[-0.015em] text-[#516891] m-0">
                      {artMeta.displayDate}
                    </p>
                  </Link>
                </article>
              );
            }

            return (
              <article
                key={post.slug}
                className="group border-t border-b border-[#D8E2F0] py-6 flex flex-col justify-between gap-10"
              >
                <Link
                  href={post.route}
                  className="flex flex-col justify-between gap-10 flex-1 focus-visible:outline-2"
                >
                  <div className="space-y-3">
                    <h3 className="text-[clamp(1.25rem,1.8vw,1.5rem)] font-medium leading-[1.2] tracking-[-0.025em] text-[#071B47] group-hover:text-[#33486E] transition-colors m-0">
                      {post.title}
                    </h3>
                    <p className="text-[0.9375rem] leading-[1.5] text-[#405780] line-clamp-2 m-0">
                      {post.excerpt}
                    </p>
                  </div>
                  <div className="flex items-center justify-between gap-3 text-[0.875rem] tracking-[-0.015em] text-[#516891]">
                    <span>{post.date}</span>
                    <span className="font-mono-tech text-xs text-[#0A3395]/75">{post.readTime}</span>
                  </div>
                </Link>
              </article>
            );
          })}
        </div>

        <nav
          aria-label="Blog pagination"
          className="mt-14 pt-6 border-t border-[#D8E2F0] flex items-center justify-between gap-4"
        >
          <span className="text-sm text-[#516891]">
            Page {safePage} of {pageCount} · {filtered.length} articles
          </span>

          {pageCount > 1 && (
            <div className="flex items-center gap-2">
              {Array.from({ length: pageCount }, (_, i) => i + 1).map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setPage(num)}
                  className={`min-h-[40px] min-w-[40px] px-3.5 rounded-full text-sm border cursor-pointer transition-colors ${
                    num === safePage
                      ? "bg-[#0A3395] text-white border-[#0A3395]"
                      : "bg-white text-[#071B47] border-[#C5D4EB] hover:border-[#0A3395]"
                  }`}
                >
                  {num}
                </button>
              ))}
            </div>
          )}
        </nav>

        <div className="mt-12 pt-8 border-t border-[#D8E2F0]">
          <h3 className="ca-eyebrow text-[#0A3395] mb-5 m-0">Complete Article Directory</h3>
          <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-3 m-0 p-0 list-none text-sm">
            {posts.map((item) => (
              <li key={`archive-${item.slug}`}>
                <Link
                  href={item.route}
                  className="text-[#1E335C] hover:text-[#0A3395] hover:underline underline-offset-4"
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
