import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: "/blogs/shopify-experts",
        destination: "/blogs/shopify",
        statusCode: 301,
      },
      {
        source: "/blogs/shopify/shopify-shell",
        destination: "/blogs/shopify/shopify-shell-enterprise-storefront-architecture",
        statusCode: 301,
      },
      {
        source: "/blogs/shopify/shopify-canvas",
        destination: "/blogs/shopify/shopify-canvas-modular-campaign-pages",
        statusCode: 301,
      },
      {
        source: "/blogs/shopify/hire-someone-to-run-your-shopify-store",
        destination: "/blogs/shopify/hiring-someone-to-run-your-shopify-store",
        statusCode: 301,
      },
      {
        source: "/blogs/work/conspire-agency-website",
        destination: "/blogs/work",
        statusCode: 301,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
      {
        source: "/fonts/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        source: "/llms.txt",
        headers: [
          { key: "Content-Type", value: "text/plain; charset=utf-8" },
          { key: "Cache-Control", value: "public, max-age=3600, stale-while-revalidate=86400" },
        ],
      },
      {
        source: "/llms-full.txt",
        headers: [
          { key: "Content-Type", value: "text/plain; charset=utf-8" },
          { key: "Cache-Control", value: "public, max-age=3600, stale-while-revalidate=86400" },
        ],
      },
    ];
  },
};

export default nextConfig;
