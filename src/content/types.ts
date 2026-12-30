import { z } from "zod";

export const faqItemSchema = z.object({
  question: z.string(),
  answer: z.string(),
});

export const serviceSchema = z.object({
  index: z.string(),
  slug: z.string(),
  route: z.string(),
  title: z.string(),
  shortTitle: z.string(),
  tagline: z.string(),
  catalogPrice: z.number(),
  catalogPriceLabel: z.string(),
  pricingSummary: z.string(),
  timeline: z.string(),
  description: z.string(),
  highlights: z.array(z.string()),
  fitIf: z.array(z.string()),
  notAFitIf: z.array(z.string()),
  deliverables: z.array(z.string()),
  faqs: z.array(faqItemSchema),
});

export const caseStudySchema = z.object({
  slug: z.string(),
  route: z.string(),
  client: z.string(),
  category: z.enum(["work", "app-dev"]),
  vertical: z.string(),
  tenureBadge: z.string().optional(),
  headline: z.string(),
  summary: z.string(),
  challenge: z.string(),
  solution: z.string(),
  outcomes: z.array(z.string()),
  deliverables: z.array(z.string()),
  liveUrlLabel: z.string(),
  image: z.string(),
  desktopImage: z.string().optional(),
  mobileImage: z.string().optional(),
  tint: z.string().optional(),
  hoverImage: z.string().optional(),
  quote: z
    .object({
      text: z.string(),
      author: z.string(),
      role: z.string(),
    })
    .optional(),
  featuredOnHome: z.boolean().optional(),
});

export const shopifyAppSchema = z.object({
  index: z.string(),
  slug: z.string(),
  route: z.string(),
  name: z.string(),
  tagline: z.string(),
  rating: z.string(),
  reviewCount: z.number(),
  pricingBadge: z.string(),
  pricingDetail: z.string(),
  tourDuration: z.string().optional(),
  summary: z.string(),
  features: z.array(z.string()),
  workflows: z.array(z.string()),
  faqs: z.array(faqItemSchema),
  appStoreUrl: z.string(),
});

export const verticalHubSchema = z.object({
  slug: z.string(),
  route: z.string(),
  title: z.string(),
  shortLabel: z.string(),
  eyebrow: z.string(),
  heroHeadline: z.string(),
  heroSubhead: z.string(),
  homeSummary: z.string(),
  domainPillars: z.array(
    z.object({
      title: z.string(),
      detail: z.string(),
    })
  ),
  featuredCaseSlugs: z.array(z.string()),
  hasTileCalculator: z.boolean().optional(),
  faqs: z.array(faqItemSchema),
});

export const marketCitySchema = z.object({
  slug: z.string(),
  route: z.string(),
  city: z.string(),
  state: z.string(),
  stateAbbr: z.string(),
  regionNote: z.string(),
  industries: z.array(z.string()),
});

export const blogPostSchema = z.object({
  slug: z.string(),
  route: z.string(),
  title: z.string(),
  date: z.string(),
  readTime: z.string(),
  author: z.string(),
  tags: z.array(z.string()),
  excerpt: z.string(),
  sections: z.array(
    z.object({
      heading: z.string(),
      body: z.string(),
    })
  ),
  featuredOnHome: z.boolean().optional(),
});

export const reviewItemSchema = z.object({
  id: z.string(),
  client: z.string(),
  author: z.string(),
  role: z.string(),
  tenureBadge: z.string(),
  source: z.string(),
  rating: z.string(),
  quote: z.string(),
  caseStudyRoute: z.string().optional(),
});

export const careerRoleSchema = z.object({
  slug: z.string(),
  route: z.string(),
  title: z.string(),
  location: z.string(),
  type: z.string(),
  department: z.string(),
  datePosted: z.string().optional(),
  summary: z.string(),
  responsibilities: z.array(z.string()),
  qualifications: z.array(z.string()),
  compensation: z.string(),
});

export type FaqItem = z.infer<typeof faqItemSchema>;
export type ServiceItem = z.infer<typeof serviceSchema>;
export type CaseStudyItem = z.infer<typeof caseStudySchema>;
export type ShopifyAppItem = z.infer<typeof shopifyAppSchema>;
export type VerticalHubItem = z.infer<typeof verticalHubSchema>;
export type MarketCityItem = z.infer<typeof marketCitySchema>;
export type BlogPostItem = z.infer<typeof blogPostSchema>;
export type ReviewItem = z.infer<typeof reviewItemSchema>;
export type CareerRoleItem = z.infer<typeof careerRoleSchema>;
