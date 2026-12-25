import { z } from "zod";
import { reviewItemSchema, type ReviewItem } from "./types";

const RAW_REVIEWS: ReviewItem[] = [
  {
    id: "rev-bodybio",
    client: "BodyBio",
    author: "Leadership Team",
    role: "Cellular Health & Practitioner Brand",
    tenureBadge: "+7 years working together",
    source: "Direct Client Endorsement",
    rating: "5.0 ★",
    quote:
      "We literally would not be where we are today if it weren't for Algominds. I cannot recommend them enough.",
    caseStudyRoute: "/blogs/work/bodybio",
  },
  {
    id: "rev-portola",
    client: "Architectural Paint & Design Partner",
    author: "Creative & Brand Team",
    role: "Home Renovation & Design",
    tenureBadge: "Multi-year partnership",
    source: "Shopify Partner Directory",
    rating: "5.0 ★",
    quote:
      "We knew the vibe we wanted but not how to express it in web terms. the Algominds leadership team figured it all out.",
    caseStudyRoute: "/blogs/work/portola-paints",
  },
  {
    id: "rev-ziatile",
    client: "Zia Tile",
    author: "Operations & Trade Team",
    role: "Handcrafted Zellige & Cement Tile",
    tenureBadge: "+6 years partnered",
    source: "Direct Client Endorsement",
    rating: "5.0 ★",
    quote:
      "Algominds owns everything from our daily storefront velocity to the custom trade onboarding portal, coverage calculator, and LTL freight logic that run our business.",
    caseStudyRoute: "/blogs/work/zia-tile",
  },
  {
    id: "rev-clutch-verified",
    client: "Verified Clutch Enterprise Audit",
    author: "eCommerce Director",
    role: "Clutch Verified Review Summary",
    tenureBadge: "Cost 5.0 · Refer 5.0",
    source: "Clutch.co Verified (4.8 Schedule / 5.0 Cost)",
    rating: "4.9 ★",
    quote:
      "Unlike 100-person agencies that hand you off to junior coordinators after signature, senior Algominds leads stay hands-on inside our weekly priorities and deliver complex custom software on schedule.",
  },
  {
    id: "rev-cml",
    client: "Cousins Maine Lobster",
    author: "Digital & Franchise Growth",
    role: "National Food Truck & CPG Brand",
    tenureBadge: "+6 years partnered",
    source: "Shopify Partner Directory",
    rating: "5.0 ★",
    quote:
      "Merging 60 regional food truck schedules with nationwide cold-chain CPG eCommerce gave our franchisees and nationwide fans one fast, unified home on Shopify Plus.",
    caseStudyRoute: "/blogs/work/cousins-maine-lobster",
  },
  {
    id: "rev-tillamook",
    client: "Tillamook Country Smoker",
    author: "eCommerce & Growth Team",
    role: "Pacific Northwest CPG Brand",
    tenureBadge: "+7 years partnered",
    source: "Shopify Partner Directory",
    rating: "5.0 ★",
    quote:
      "Our 2025 rebuild and Bonde build-a-box bundle system transformed average order value and recurring craft jerky retention without slowing mobile checkout.",
    caseStudyRoute: "/blogs/work/tillamook-country-smoker-jerky",
  },
];

export const REVIEWS: ReviewItem[] = z.array(reviewItemSchema).parse(RAW_REVIEWS);
