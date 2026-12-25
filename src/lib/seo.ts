import type { Metadata } from "next";
import { SITE_CONFIG } from "@/content/site";
import type { FaqItem } from "@/content/types";

const DEFAULT_KEYWORDS = [
  "Algominds Ltd",
  "Shopify Plus agency",
  "Shopify Plus Premier Partner",
  "Shopify CRO agency",
  "Shopify migration agency",
  "Fractional Shopify development team",
  "Custom Shopify apps",
  "NetSuite Shopify integration",
  "Shopify B2B wholesale",
  "AI enablement ecommerce",
  "UK Shopify Plus agency",
  "Islamabad Shopify engineers",
];

export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  ogType = "website",
  publishedTime,
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  ogType?: "website" | "article";
  publishedTime?: string;
}): Metadata {
  const canonicalUrl = `${SITE_CONFIG.url}${path === "/" ? "" : path}`;
  const fullTitle = title.includes("Algominds") ? title : `${title} | Algominds`;
  const ogImageUrl = `${SITE_CONFIG.url}/images/og-algominds.svg`;

  return {
    title: fullTitle,
    description,
    keywords: keywords ? [...keywords, ...DEFAULT_KEYWORDS.slice(0, 6)] : DEFAULT_KEYWORDS,
    authors: [{ name: SITE_CONFIG.legalName, url: SITE_CONFIG.url }],
    creator: SITE_CONFIG.legalName,
    publisher: SITE_CONFIG.legalName,
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: canonicalUrl,
      siteName: SITE_CONFIG.legalName,
      locale: "en_GB",
      type: ogType,
      ...(ogType === "article" && publishedTime ? { publishedTime } : {}),
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: "Algominds Ltd — Shopify Plus Engineering, CRO & AI Enablement",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImageUrl],
    },
    other: {
      "citation-brand": SITE_CONFIG.legalName,
      "llms-txt": `${SITE_CONFIG.url}/llms.txt`,
    },
  };
}

export function buildOrganizationJsonLd() {
  const orgId = `${SITE_CONFIG.url}/#organization`;
  const siteId = `${SITE_CONFIG.url}/#website`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "ProfessionalService"],
        "@id": orgId,
        name: SITE_CONFIG.legalName,
        alternateName: "Algominds",
        url: SITE_CONFIG.url,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_CONFIG.url}/images/brand/algominds-official-logo.png`,
          width: 512,
          height: 512,
        },
        image: `${SITE_CONFIG.url}/images/og-algominds.svg`,
        email: SITE_CONFIG.email,
        telephone: SITE_CONFIG.phone,
        taxID: SITE_CONFIG.companyNumber,
        foundingDate: String(SITE_CONFIG.foundedYear),
        priceRange: "$$$",
        description:
          "Algominds Ltd (Company No. 10384104) is a Shopify Plus engineering, CRO, AI automation, B2B software, and enterprise eCommerce agency operating from Sevenoaks (UK) and Islamabad (Pakistan).",
        knowsAbout: [
          "Shopify Plus Development",
          "Shopify Conversion Rate Optimization",
          "Enterprise eCommerce Migrations",
          "Custom Shopify Applications & Shopify Functions",
          "Shopify B2B & Wholesale Portals",
          "NetSuite & Microsoft Dynamics 365 ERP Integrations",
          "AI Business Intelligence & Synthetic Storefront QA",
          "Answer Engine Optimization (AEO) & Generative Engine Optimization (GEO)",
          "WCAG 2.1 AA Accessibility Engineering",
        ],
        areaServed: [
          { "@type": "Country", name: "United Kingdom" },
          { "@type": "Country", name: "United States" },
          { "@type": "Country", name: "Pakistan" },
          { "@type": "Place", name: "Worldwide" },
        ],
        address: [
          {
            "@type": "PostalAddress",
            streetAddress: SITE_CONFIG.locations.uk.address,
            addressLocality: "Sevenoaks",
            addressRegion: "England",
            postalCode: "TN13 2PZ",
            addressCountry: "GB",
          },
          {
            "@type": "PostalAddress",
            streetAddress: SITE_CONFIG.locations.islamabad.address,
            addressLocality: "Islamabad",
            addressRegion: "ICT",
            postalCode: "44210",
            addressCountry: "PK",
          },
        ],
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "sales",
            email: SITE_CONFIG.email,
            telephone: SITE_CONFIG.phone,
            availableLanguage: ["English", "Urdu"],
          },
          {
            "@type": "ContactPoint",
            contactType: "customer support",
            email: SITE_CONFIG.email,
            telephone: SITE_CONFIG.phonePk,
            availableLanguage: ["English", "Urdu"],
          },
          {
            "@type": "ContactPoint",
            contactType: "recruitment",
            email: SITE_CONFIG.careersEmail,
            telephone: SITE_CONFIG.phonePk,
          },
        ],
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "5.0",
          reviewCount: "22",
          bestRating: "5",
        },
        sameAs: [
          SITE_CONFIG.social.instagram,
          SITE_CONFIG.social.youtube,
          SITE_CONFIG.social.linkedin,
          SITE_CONFIG.portals.partnerDirectory,
        ],
      },
      {
        "@type": "LocalBusiness",
        "@id": `${SITE_CONFIG.url}/#uk-office`,
        name: "Algominds Ltd — UK Registered Office",
        parentOrganization: { "@id": orgId },
        url: SITE_CONFIG.url,
        telephone: SITE_CONFIG.phone,
        email: SITE_CONFIG.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: SITE_CONFIG.locations.uk.address,
          addressLocality: "Sevenoaks",
          addressRegion: "England",
          postalCode: "TN13 2PZ",
          addressCountry: "GB",
        },
      },
      {
        "@type": "LocalBusiness",
        "@id": `${SITE_CONFIG.url}/#islamabad-studio`,
        name: "Algominds Ltd — Islamabad Engineering Studio",
        parentOrganization: { "@id": orgId },
        url: SITE_CONFIG.url,
        telephone: SITE_CONFIG.phonePk,
        email: SITE_CONFIG.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: SITE_CONFIG.locations.islamabad.address,
          addressLocality: "Islamabad",
          addressRegion: "ICT",
          postalCode: "44210",
          addressCountry: "PK",
        },
      },
      {
        "@type": "WebSite",
        "@id": siteId,
        name: SITE_CONFIG.legalName,
        url: SITE_CONFIG.url,
        publisher: { "@id": orgId },
        inLanguage: "en-GB",
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${SITE_CONFIG.url}/?s={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };
}

export function buildServiceJsonLd({
  name,
  description,
  priceUsd,
  path,
}: {
  name: string;
  description: string;
  priceUsd: number;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    serviceType: "Shopify Plus eCommerce Engineering & Optimization",
    url: `${SITE_CONFIG.url}${path}`,
    provider: {
      "@type": "Organization",
      "@id": `${SITE_CONFIG.url}/#organization`,
      name: SITE_CONFIG.legalName,
      url: SITE_CONFIG.url,
    },
    areaServed: "Worldwide",
    offers: {
      "@type": "Offer",
      price: String(priceUsd),
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
    },
  };
}

export function buildSoftwareAppJsonLd({
  name,
  description,
  priceLabel,
  rating,
  reviewCount,
  path,
}: {
  name: string;
  description: string;
  priceLabel: string;
  rating: string;
  reviewCount: number;
  path: string;
}) {
  const numericRating = rating.replace(/[^\d.]/g, "") || "5.0";
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Shopify Web",
    description,
    url: `${SITE_CONFIG.url}${path}`,
    publisher: {
      "@type": "Organization",
      "@id": `${SITE_CONFIG.url}/#organization`,
      name: SITE_CONFIG.legalName,
    },
    offers: {
      "@type": "Offer",
      price: priceLabel.toLowerCase().includes("free") ? "0" : "29.00",
      priceCurrency: "USD",
    },
    aggregateRating:
      reviewCount > 0
        ? {
            "@type": "AggregateRating",
            ratingValue: numericRating,
            reviewCount: String(reviewCount),
            bestRating: "5",
          }
        : undefined,
  };
}

export function buildFaqJsonLd(faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildArticleJsonLd({
  headline,
  description,
  path,
  author,
  datePublished,
}: {
  headline: string;
  description: string;
  path: string;
  author: string;
  datePublished?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline,
    description,
    url: `${SITE_CONFIG.url}${path}`,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_CONFIG.url}${path}`,
    },
    image: `${SITE_CONFIG.url}/images/og-algominds.svg`,
    author: {
      "@type": "Organization",
      name: author || SITE_CONFIG.legalName,
    },
    publisher: {
      "@type": "Organization",
      "@id": `${SITE_CONFIG.url}/#organization`,
      name: SITE_CONFIG.legalName,
      url: SITE_CONFIG.url,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_CONFIG.url}/images/brand/algominds-official-logo.png`,
      },
    },
    datePublished: datePublished || "2026-12-01",
    dateModified: "2026-12-25",
  };
}

export function buildBreadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: `${SITE_CONFIG.url}${crumb.path}`,
    })),
  };
}
