import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { buildBreadcrumbJsonLd, buildJobPostingJsonLd, buildPageMetadata } from "@/lib/seo";
import { getSeoForRoute } from "@/lib/seo-meta";
import { CAREER_ROLES } from "@/content/careers";
import { LivePageIntro } from "@/components/sections/LiveSubpageBlocks";
import { PillButton } from "@/components/ui/PillButton";

export const metadata: Metadata = buildPageMetadata({
  ...getSeoForRoute("/blogs/careers"),
  path: "/blogs/careers",
});

export default function CareersPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildBreadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Careers", path: "/blogs/careers" },
            ])
          ),
        }}
      />
      {CAREER_ROLES.map((role) => (
        <script
          key={role.slug}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(buildJobPostingJsonLd(role)),
          }}
        />
      ))}
      <LivePageIntro
        eyebrow="Our careers"
        title="Join our team and help ambitious brands become household names"
        display
        isH1
      />

      <section className="bg-white text-[#071B47] pb-20 md:pb-28 pt-6 md:pt-12">
        <div className="ca-inner">
          <h2 className="ca-eyebrow text-[#0A3395] mb-12 md:mb-16">Open positions</h2>

          <div className="divide-y divide-[#D8E2F0] border-t border-b border-[#D8E2F0]">
            {CAREER_ROLES.map((role) => (
              <article
                key={role.slug}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 py-10 md:py-12 items-start"
              >
                <div className="lg:col-span-6">
                  <Link
                    href={role.route}
                    className="group inline-block focus-visible:outline-2"
                  >
                    <h3 className="text-[clamp(1.75rem,2.6vw,2.5rem)] leading-[1.08] tracking-[-0.03em] text-[#071B47] group-hover:text-[#405780] transition-colors m-0">
                      {role.title}
                    </h3>
                  </Link>
                </div>

                <div className="lg:col-span-6 flex flex-col items-start gap-5">
                  <div className="flex flex-wrap gap-2">
                    {[
                      role.location,
                      role.type,
                      role.department,
                      "UK & Pakistan / Remote",
                    ].map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center px-3.5 py-1 rounded-full border border-[#D8E2F0] text-[0.8125rem] tracking-[-0.015em] text-[#1E335C]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <p className="text-[1.0625rem] leading-[1.55] tracking-[-0.015em] text-[#2C426B] m-0 max-w-[54ch]">
                    {role.summary}
                  </p>

                  <PillButton href={role.route} variant="dark" size="sm">
                    View Position<span className="sr-only">: {role.title}</span>
                  </PillButton>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
