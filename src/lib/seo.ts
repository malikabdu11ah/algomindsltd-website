import type { Metadata } from "next";
import { SITE_CONFIG } from "@/content/site";
import type { CareerRoleItem, FaqItem } from "@/content/types";

const BRAND_NAME = "AlgoMinds";

const DEFAULT_KEYWORDS = [
  "AlgoMinds",
  "Shopify agency London",
  "Shopify Plus agency",
  "Shopify development services UK",
  "Shopify CRO agency",
  "Shopify migration agency",
  "Fractional Shopify team",
  "Custom Shopify apps",
  "Shopify B2B wholesale",
  "AI agents for ecommerce",
];

function toIsoDate(value?: string): string | undefined {
  if (!value) return undefined;
  const parsed = Date.parse(value);
  if (Number.isNaN(parsed)) return undefined;
  return new Date(parsed).toISOString().slice(0, 10);
}

export function normalizeBrandSpelling(input: string): string {
  return input
    .replace(/\bAlgominds Ltd\b/g, BRAND_NAME)
    .replace(/\bAlgominds\b/g, BRAND_NAME);
}

export function resolveOgImage(path: string, explicitOgImage?: string): string {
  if (explicitOgImage) return explicitOgImage;
  if (path === "/") return "/og/home.png";
  if (path === "/collections/services" || path === "/collections/all") return "/og/services.png";
  if (path === "/products/shopify-fractional-teams") return "/og/service-fractional.png";
  if (path === "/products/shopify-websites") return "/og/service-websites.png";
  if (path === "/products/shopify-migration") return "/og/service-migration.png";
  if (path === "/products/custom-shopify-applications") return "/og/service-apps.png";
  if (path === "/products/shopify-cro-agency") return "/og/service-cro.png";
  if (path.startsWith("/products/")) return "/og/services.png";
  if (path === "/pages/best-shopify-apps") return "/og/best-shopify-apps.png";
  if (path === "/pages/b2b-onboarding-wholesale") return "/og/b2b-wholesale-app.png";
  if (path === "/pages/b2b-wishlist-project-planner") return "/og/wishlist-app.png";
  if (path === "/pages/draft-order-invoices") return "/og/draft-order-invoice-app.png";
  if (path === "/pages/tile-paint-calculator") return "/og/tile-calculator-app.png";
  if (path === "/blogs/shopify-application-development/bonde-complete-growth-engine-app-for-shopify") {
    return "/og/bonde-app.png";
  }
  if (path === "/pages/pricing") return "/og/pricing.png";
  if (path === "/pages/ai") return "/og/ai.png";
  if (path === "/blogs/work" || path.startsWith("/blogs/work/")) return "/og/work.png";
  if (path === "/pages/contact") return "/og/contact.png";
  if (path === "/blogs/careers" || path.startsWith("/blogs/careers/")) return "/og/careers.png";
  if (path === "/partners") return "/og/partners.png";
  if (path === "/partners/reseller") return "/og/reseller.png";
  if (path === "/partners/white-label") return "/og/white-label.png";
  if (path === "/partners/referral") return "/og/referral.png";
  if (path === "/partners/shopify-affiliate") return "/og/shopify-affiliate.png";
  if (path === "/campus-ambassador") return "/og/campus-ambassador.png";
  return "/og/default.png";
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  ogType = "website",
  ogImage,
  ogAlt,
  noIndex = false,
  publishedTime,
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  ogType?: "website" | "article";
  ogImage?: string;
  ogAlt?: string;
  noIndex?: boolean;
  publishedTime?: string;
}): Metadata {
  const canonicalUrl = `${SITE_CONFIG.url}${path === "/" ? "/" : path}`;
  const cleanTitle = normalizeBrandSpelling(title);
  const fullTitle = cleanTitle.includes(`| ${BRAND_NAME}`)
    ? cleanTitle
    : `${cleanTitle} | ${BRAND_NAME}`;
  const cleanDescription = normalizeBrandSpelling(description);
  const relOgImage = resolveOgImage(path, ogImage);
  const ogImageUrl = `${SITE_CONFIG.url}${relOgImage}`;
  const resolvedOgAlt = ogAlt || `${fullTitle} — AlgoMinds`;
  const isoPublished = toIsoDate(publishedTime);

  return {
    title: fullTitle,
    description: cleanDescription,
    keywords: keywords ? [...keywords, ...DEFAULT_KEYWORDS.slice(0, 6)] : DEFAULT_KEYWORDS,
    authors: [{ name: BRAND_NAME, url: `${SITE_CONFIG.url}/` }],
    creator: BRAND_NAME,
    publisher: BRAND_NAME,
    robots: noIndex
      ? {
          index: false,
          follow: true,
          googleBot: {
            index: false,
            follow: true,
          },
        }
      : {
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
      description: cleanDescription,
      url: canonicalUrl,
      siteName: BRAND_NAME,
      locale: "en_GB",
      type: ogType,
      ...(ogType === "article" && isoPublished ? { publishedTime: isoPublished } : {}),
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: resolvedOgAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: cleanDescription,
      images: [ogImageUrl],
    },
    other: {
      "citation-brand": BRAND_NAME,
      "llms-txt": `${SITE_CONFIG.url}/llms.txt`,
    },
  };
}

export function buildOrganizationJsonLd() {
  const orgId = `${SITE_CONFIG.url}/#organization`;
  const siteId = `${SITE_CONFIG.url}/#website`;

  // Only social profile URLs explicitly present in codebase (`src/content/site.ts`)
  const verifiedSocialUrls = [
    SITE_CONFIG.social.linkedin,
    SITE_CONFIG.social.instagram,
    SITE_CONFIG.social.youtube,
  ].filter(Boolean);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": orgId,
        name: BRAND_NAME,
        url: `${SITE_CONFIG.url}/`,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_CONFIG.url}/icon-512x512.png`,
          width: 512,
          height: 512,
        },
        image: `${SITE_CONFIG.url}/og/default.png`,
        email: SITE_CONFIG.email,
        telephone: SITE_CONFIG.phone,
        description:
          "AlgoMinds is a Shopify Plus design, development, migration, CRO, custom application, and AI enablement agency operating across Sevenoaks (UK) and Islamabad.",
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
        sameAs: verifiedSocialUrls,
      },
      {
        "@type": "WebSite",
        "@id": siteId,
        name: BRAND_NAME,
        alternateName: ["Algominds", "algomindsltd.com"],
        url: `${SITE_CONFIG.url}/`,
        publisher: { "@id": orgId },
        inLanguage: "en-GB",
      },
    ],
  };
}

export function buildServiceJsonLd({
  name,
  description,
  path,
}: {
  name: string;
  description: string;
  priceUsd?: number;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: normalizeBrandSpelling(name),
    description: normalizeBrandSpelling(description),
    serviceType: "Shopify Plus eCommerce Engineering & Optimization",
    url: `${SITE_CONFIG.url}${path}`,
    provider: {
      "@type": "Organization",
      "@id": `${SITE_CONFIG.url}/#organization`,
      name: BRAND_NAME,
      url: `${SITE_CONFIG.url}/`,
    },
    areaServed: "Worldwide",
  };
}

export function buildSoftwareAppJsonLd({
  name,
  description,
  priceLabel,
  path,
}: {
  name: string;
  description: string;
  priceLabel: string;
  rating?: string;
  reviewCount?: number;
  path: string;
}) {
  const isFree = priceLabel.toLowerCase().includes("free");
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Shopify Web",
    description: normalizeBrandSpelling(description),
    url: `${SITE_CONFIG.url}${path}`,
    publisher: {
      "@type": "Organization",
      "@id": `${SITE_CONFIG.url}/#organization`,
      name: BRAND_NAME,
    },
    ...(isFree
      ? {
          offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "USD",
          },
        }
      : {}),
  };
}

export function buildFaqJsonLd(faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: normalizeBrandSpelling(item.question),
      acceptedAnswer: {
        "@type": "Answer",
        text: normalizeBrandSpelling(item.answer),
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
  const isoDate = toIsoDate(datePublished);
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: normalizeBrandSpelling(headline),
    description: normalizeBrandSpelling(description),
    url: `${SITE_CONFIG.url}${path}`,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_CONFIG.url}${path}`,
    },
    image: `${SITE_CONFIG.url}${resolveOgImage(path)}`,
    author: {
      "@type": "Organization",
      name: author ? normalizeBrandSpelling(author) : BRAND_NAME,
    },
    publisher: {
      "@type": "Organization",
      "@id": `${SITE_CONFIG.url}/#organization`,
      name: BRAND_NAME,
      url: `${SITE_CONFIG.url}/`,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_CONFIG.url}/icon-512x512.png`,
        width: 512,
        height: 512,
      },
    },
    ...(isoDate ? { datePublished: isoDate, dateModified: isoDate } : {}),
  };
}

export function buildJobPostingJsonLd(role: CareerRoleItem) {
  const locLower = role.location.toLowerCase();
  const jobLocations = [];

  if (locLower.includes("sevenoaks") || locLower.includes("uk")) {
    jobLocations.push({
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        streetAddress: SITE_CONFIG.locations.uk.address,
        addressLocality: "Sevenoaks",
        addressRegion: "England",
        postalCode: "TN13 2PZ",
        addressCountry: "GB",
      },
    });
  }

  if (locLower.includes("islamabad") || locLower.includes("pakistan")) {
    jobLocations.push({
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        streetAddress: SITE_CONFIG.locations.islamabad.address,
        addressLocality: "Islamabad",
        addressRegion: "ICT",
        postalCode: "44210",
        addressCountry: "PK",
      },
    });
  }

  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: role.title,
    description: normalizeBrandSpelling(
      [
        role.summary,
        "Responsibilities: " + role.responsibilities.join(" "),
        "Qualifications: " + role.qualifications.join(" "),
      ].join(" ")
    ),
    ...(role.datePosted ? { datePosted: role.datePosted } : {}),
    employmentType: "FULL_TIME",
    url: `${SITE_CONFIG.url}${role.route}`,
    hiringOrganization: {
      "@type": "Organization",
      "@id": `${SITE_CONFIG.url}/#organization`,
      name: BRAND_NAME,
      sameAs: `${SITE_CONFIG.url}/`,
      logo: `${SITE_CONFIG.url}/icon-512x512.png`,
    },
    ...(jobLocations.length === 1
      ? { jobLocation: jobLocations[0] }
      : jobLocations.length > 1
      ? { jobLocation: jobLocations }
      : {}),
  };
}

export function buildBreadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: normalizeBrandSpelling(crumb.name),
      item: `${SITE_CONFIG.url}${crumb.path === "/" ? "/" : crumb.path}`,
    })),
  };
}
