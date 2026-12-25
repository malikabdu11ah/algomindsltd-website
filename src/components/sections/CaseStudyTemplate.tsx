import React from "react";
import type { CaseStudyItem } from "@/content/types";
import { getLivePageSpec } from "@/content/live-editorial-registry";
import { buildArticleJsonLd, buildBreadcrumbJsonLd } from "@/lib/seo";
import { LiveCaseView } from "@/components/sections/LiveEditorialTemplates";

export function CaseStudyTemplate({ study }: { study: CaseStudyItem }) {
  const spec = getLivePageSpec(study.route);

  const resolvedSpec = spec ?? {
    route: study.route,
    title: `${study.client} | Algominds`,
    description: study.summary,
    h1: study.client,
    eyebrow: study.vertical,
    summary: study.summary,
    date: "",
    darkHero: true,
    pills: study.deliverables,
    heroImage: study.desktopImage || study.image,
    galleryImages: [study.image],
    sections: [
      {
        id: "challenge",
        heading: "The Challenge",
        paragraphs: [study.challenge],
        bullets: [],
      },
      {
        id: "solution",
        heading: "Strategic & Technical Solution",
        paragraphs: [study.solution],
        bullets: study.deliverables,
      },
      {
        id: "outcomes",
        heading: "Measured Outcomes",
        paragraphs: ["Commercial impact across conversion rate, average order value, and team speed."],
        bullets: study.outcomes,
      },
    ],
    faqs: [],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildArticleJsonLd({
              headline: `${study.client} — ${study.headline}`,
              description: study.summary,
              path: study.route,
              author: "Algominds",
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
              { name: "Our Work", path: "/blogs/work" },
              { name: study.client, path: study.route },
            ])
          ),
        }}
      />

      <LiveCaseView
        spec={resolvedSpec}
        deliverables={study.deliverables}
        quote={study.quote}
      />
    </>
  );
}
