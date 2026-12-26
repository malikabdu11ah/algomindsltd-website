import React from "react";
import type { Metadata } from "next";
import { HomeHero } from "@/components/sections/HomeHero";
import { FeaturedWorkSection } from "@/components/sections/FeaturedWorkSection";
import { HomeLowerSections } from "@/components/sections/HomeLowerSections";
import { buildPageMetadata } from "@/lib/seo";
import { getSeoForRoute } from "@/lib/seo-meta";

const homeSeo = getSeoForRoute("/");

export const metadata: Metadata = buildPageMetadata({
  title: homeSeo.title,
  description: homeSeo.description,
  path: "/",
  ogImage: homeSeo.ogImage,
});

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <FeaturedWorkSection />
      <HomeLowerSections />
    </>
  );
}
