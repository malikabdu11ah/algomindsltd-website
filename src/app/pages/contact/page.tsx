import React from "react";
import type { Metadata } from "next";
import { SITE_CONFIG } from "@/content/site";
import { buildPageMetadata } from "@/lib/seo";
import { getSeoForRoute } from "@/lib/seo-meta";
import { ContactQualificationForm } from "@/components/interactive/ContactQualificationForm";

export const metadata: Metadata = buildPageMetadata({
  ...getSeoForRoute("/pages/contact"),
  path: "/pages/contact",
  keywords: [
    "Contact AlgoMinds",
    "Shopify Plus Agency Contact",
    "Hire Shopify Plus Developers UK",
    "Shopify Agency Islamabad",
    "Book Shopify Consultation",
  ],
});

export default function ContactPage() {
  const contactLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact AlgoMinds",
    url: `${SITE_CONFIG.url}/pages/contact`,
    description:
      "Start a Shopify Plus build, migration, CRO program, custom app, or AI system with AlgoMinds across Sevenoaks UK and Islamabad.",
    mainEntity: {
      "@id": `${SITE_CONFIG.url}/#organization`,
    },
  };

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_CONFIG.url,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Contact",
        item: `${SITE_CONFIG.url}/pages/contact`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <ContactQualificationForm />
    </>
  );
}
