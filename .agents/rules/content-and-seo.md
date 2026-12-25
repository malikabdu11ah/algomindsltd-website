---
trigger: model_decision
description: "Apply when creating or editing routes, metadata, JSON-LD schema, case studies, blog posts, vertical landing pages, or city market pages."
---

# Content, SEO & Answer Engine Optimization (AEO) Rules

1. Every route MUST export Next.js `generateMetadata` (or static `metadata`) with unique title (`<Page Title> | Conspire`), concise description, canonical URL, and OpenGraph fields.
2. Inject valid JSON-LD `<script type="application/ld+json">` per route type:
   - Root layout: `Organization` (Conspire LLC, Los Angeles & San Diego, founded 2011, Shopify Plus Premier Partner).
   - `/products/*`: `Service` + `Offer` with published starting USD price.
   - `/pages/best-shopify-apps` & individual app pages: `SoftwareApplication` with `AggregateRating` where applicable.
   - FAQ sections across Homepage, Pricing, Services, and Vertical Hubs: `FAQPage` matching visible text verbatim.
   - `/blogs/shopify/*` & `/blogs/work/*`: `Article` + `BreadcrumbList`.
3. AEO Formatting: Keep direct answers, pricing figures, timelines, and specs visible in semantic HTML—never hide commercial facts inside canvas-only widgets.
