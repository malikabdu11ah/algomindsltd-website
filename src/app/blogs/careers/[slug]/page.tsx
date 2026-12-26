import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CAREER_ROLES, getCareerRoleBySlug } from "@/content/careers";
import { buildBreadcrumbJsonLd, buildJobPostingJsonLd, buildPageMetadata } from "@/lib/seo";
import { getSeoForRoute } from "@/lib/seo-meta";
import { LiveEditorialBodyBlock } from "@/components/sections/LiveEditorialTemplates";
import { PillButton } from "@/components/ui/PillButton";

export async function generateStaticParams() {
  return CAREER_ROLES.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const role = getCareerRoleBySlug(slug);
  if (!role) {
    return buildPageMetadata({
      title: "Careers | AlgoMinds",
      description: "Explore senior Shopify Plus design and engineering careers at AlgoMinds.",
      path: "/blogs/careers",
    });
  }
  return buildPageMetadata({
    ...getSeoForRoute(role.route, {
      title: `${role.title} | AlgoMinds`,
      description: role.summary,
    }),
    path: role.route,
  });
}

export default async function CareerRoleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const role = getCareerRoleBySlug(slug);
  if (!role) notFound();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildJobPostingJsonLd(role)),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildBreadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Careers", path: "/blogs/careers" },
              { name: role.title, path: role.route },
            ])
          ),
        }}
      />
      <header className="bg-white text-[#071B47] py-14 md:py-24 border-b border-[#D8E2F0]/80">
        <div className="ca-inner">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 space-y-2">
              <Link
                href="/blogs/careers"
                className="text-xs font-mono-tech uppercase tracking-[0.06em] text-[#475E88] hover:text-[#071B47]"
              >
                ← Back to Open Positions
              </Link>
              <p className="font-mono-tech text-xs text-[#0A3395]/75 m-0">{role.department}</p>
            </div>

            <div className="lg:col-span-8 space-y-6">
              <h1 className="text-[clamp(2.25rem,4.4vw,4rem)] leading-[1.03] tracking-[-0.03em] text-[#071B47] m-0">
                {role.title}
              </h1>
              <p className="text-[1.125rem] leading-[1.5] text-[#2C426B] max-w-[54ch] m-0">
                {role.summary}
              </p>
              <div className="flex flex-wrap gap-2">
                {[role.location, role.type, role.department, "UK & Pakistan"].map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center px-3.5 py-1 rounded-full border border-[#D8E2F0] text-[0.8125rem] tracking-[-0.015em] text-[#1E335C]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <p className="font-mono-tech text-sm text-[#405780] m-0">{role.compensation}</p>
            </div>
          </div>
        </div>
      </header>

      <LiveEditorialBodyBlock
        sections={[
          {
            id: "responsibilities",
            heading: "What you will own",
            paragraphs: [
              `Work directly inside our Shopify Plus squads across Sevenoaks (UK) and Sector F-7 Markaz, Islamabad.`,
            ],
            bullets: role.responsibilities,
          },
          {
            id: "qualifications",
            heading: "Qualifications",
            paragraphs: [],
            bullets: role.qualifications,
          },
          {
            id: "apply",
            heading: "How to apply",
            paragraphs: [
              `Send your portfolio, GitHub, or stores shipped directly to careers@algomindsltd.com (CC hello@algomindsltd.com) or introduce yourself via our intake form.`,
            ],
            bullets: [
              "Direct review by engineering and design leads",
              "Zero recruiter phone screens or boilerplate take-home puzzles",
            ],
          },
        ]}
        backHref="/blogs/careers"
        backLabel="All Open Positions"
        showOfficeCard
      />

      <section className="bg-[#071E54] text-white py-16 md:py-20">
        <div className="ca-inner flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <p className="ca-eyebrow text-[#93C5FD] mb-2">Apply Directly</p>
            <p className="text-xl font-medium m-0">
              Email careers@algomindsltd.com or start an intro conversation now.
            </p>
          </div>
          <PillButton href="/pages/contact" variant="light" size="sm">
            Apply Now
          </PillButton>
        </div>
      </section>
    </>
  );
}
