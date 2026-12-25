import React from "react";
import { HomeHero } from "@/components/sections/HomeHero";
import { FeaturedWorkSection } from "@/components/sections/FeaturedWorkSection";
import { HomeLowerSections } from "@/components/sections/HomeLowerSections";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <FeaturedWorkSection />
      <HomeLowerSections />
    </>
  );
}
