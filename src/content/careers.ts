import { z } from "zod";
import { careerRoleSchema, type CareerRoleItem } from "./types";

const RAW_CAREERS: CareerRoleItem[] = [
  {
    slug: "client-cro-strategist-project-manager",
    route: "/blogs/careers/client-cro-strategist-project-manager",
    title: "Client Strategist & CRO Project Manager",
    location: "Sevenoaks (UK) or Islamabad (Hybrid)",
    type: "Full-time · Senior",
    department: "Client Strategy & CRO",
    datePosted: "2026-12-20",
    summary:
      "Own day-to-day strategy, CRO test hypotheses, roadmap prioritization, and client communication across a focused roster of high-growth Shopify Plus brands scaling from $5M to $100M+.",
    responsibilities: [
      "Lead weekly sprint planning, executive readouts, and Slack communication alongside founders and VP eCommerce leaders.",
      "Audit checkout funnels, buy boxes, and session data to author A/B test specifications shipped weekly by engineering.",
      "Translate complex B2B wholesale, ERP, and subscription workflows into crisp, build-ready user stories.",
      "Maintain Algominds's same-day urgent response discipline and direct, jargon-free operator voice.",
    ],
    qualifications: [
      "3+ years managing Shopify Plus accounts or leading internal eCommerce growth at a $5M+ DTC/B2B brand.",
      "Deep fluency in conversion analytics, GA4 telemetry, Shopify Admin, B2B catalogs, and subscription UX.",
      "Strong written clarity and comfort diagnosing business bottlenecks directly on Google Meet.",
    ],
    compensation: "$95,000 – $125,000 base + performance bonus + health/dental/401(k)",
  },
  {
    slug: "senior-shopify-plus-engineer",
    route: "/blogs/careers/senior-shopify-plus-engineer",
    title: "Senior Full-Stack Shopify Plus Engineer",
    location: "Sevenoaks (UK) or Islamabad (Hybrid)",
    type: "Full-time · Senior",
    department: "Engineering & Applications",
    datePosted: "2026-12-17",
    summary:
      "Architect fast Online Store 2.0 / Horizon modular themes, Checkout UI Extensions, Shopify Functions, and TypeScript middleware connecting NetSuite, Dynamics 365, and bespoke calculators.",
    responsibilities: [
      "Build production Shopify themes (Liquid, TypeScript, Web Components, Tailwind/CSS tokens) hitting top Core Web Vitals.",
      "Ship public and custom Shopify apps powered by Next.js/Remix, Polaris, Neon Postgres, Upstash, and Trigger.dev.",
      "Run weekly Friday live engineering demos for clients and review pull requests for accessibility (WCAG 2.1 AA).",
    ],
    qualifications: [
      "4+ years building custom Shopify Plus themes, Shopify Functions, or embedded Polaris apps in production.",
      "Mastery of TypeScript, React, SQL/Postgres, and REST/GraphQL Shopify Storefront & Admin APIs.",
      "Obsession with clean semantics, keyboard accessibility, and zero layout thrashing.",
    ],
    compensation: "$135,000 – $170,000 base + health/dental/401(k) + annual gear budget",
  },
  {
    slug: "senior-ecommerce-brand-ui-designer",
    route: "/blogs/careers/senior-ecommerce-brand-ui-designer",
    title: "Senior eCommerce Brand & UI/UX Designer",
    location: "Islamabad (F-7 Markaz Studio Hybrid)",
    type: "Full-time · Senior",
    department: "Design & Art Direction",
    datePosted: "2026-12-14",
    summary:
      "Craft showroom-grade editorial eCommerce design systems in Figma that pair brand storytelling with razor-sharp buying journeys for home renovation, supplement, and automotive leaders.",
    responsibilities: [
      "Design complete modular Shopify design systems—from desktop editorial grids to thumb-first 390px mobile drawers.",
      "Collaborate directly with senior engineers so typography scales, token naming, and motion micro-interactions ship pixel-true.",
      "Design custom domain calculators, B2B onboarding interfaces, and A/B test variations rooted in buyer psychology.",
    ],
    qualifications: [
      "4+ years designing high-converting D2C or B2B eCommerce flagships (Figma expert).",
      "Portfolio demonstrating editorial typography mastery and measurable CRO design thinking.",
      "Commitment to WCAG 2.1 AA contrast and accessible interactive UI patterns.",
    ],
    compensation: "$115,000 – $145,000 base + health/dental/401(k)",
  },
  {
    slug: "shopify-website-designer",
    route: "/blogs/careers/shopify-website-designer",
    title: "Shopify Website Designer & Support Engineer",
    location: "Sevenoaks (UK) or Islamabad (Hybrid)",
    type: "Full-time · Senior",
    department: "Design & Implementation",
    datePosted: "2026-12-11",
    summary:
      "Algominds partners with established Shopify Plus brands across supplements, home renovation, and enterprise B2B to design and ship high-converting custom websites and modular CRO enhancements.",
    responsibilities: [
      "Architect crisp Figma editorial product pages, modular landing builders, and custom conversion buy boxes.",
      "Translate brand identity systems directly into clean Shopify Online Store 2.0 / Horizon Liquid & CSS sections.",
      "Partner seamlessly in Slack Connect with clients across UK, US, and global time zones.",
    ],
    qualifications: [
      "3+ years designing and implementing live Shopify Plus storefronts.",
      "Strong command of editorial grid geometry, typography hierarchy, and Core Web Vitals optimization.",
      "Direct communication discipline with zero account-manager telephone game.",
    ],
    compensation: "Competitive senior package · send portfolio to careers@algomindsltd.com",
  },
];

export const CAREER_ROLES: CareerRoleItem[] = z.array(careerRoleSchema).parse(RAW_CAREERS);

export function getCareerRoleBySlug(slug: string): CareerRoleItem | undefined {
  return CAREER_ROLES.find((r) => r.slug === slug);
}
