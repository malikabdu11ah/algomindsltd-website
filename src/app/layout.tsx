import type { Metadata, Viewport } from "next";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "./globals.css";
import { SiteProviders } from "@/components/providers/SiteProviders";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SearchOverlay } from "@/components/layout/SearchOverlay";
import { AccessibilityDrawer } from "@/components/layout/AccessibilityDrawer";
import { CookieBanner } from "@/components/layout/CookieBanner";
import { SITE_CONFIG } from "@/content/site";
import { buildOrganizationJsonLd, buildPageMetadata } from "@/lib/seo";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0A3395",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  ...buildPageMetadata({
    title: "Shopify Website Design & Development Agency | Algominds",
    description:
      "Algominds Ltd — Shopify Plus design, custom engineering, CRO, AI enablement, and enterprise eCommerce support from Sevenoaks (UK) and Islamabad (Pakistan).",
    path: "/",
  }),
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/images/brand/algominds-official-logo.png", type: "image/png" },
    ],
    apple: "/images/brand/algominds-official-logo.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="preload"
          href="/fonts/pp-mori-regular.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/pp-mori-medium.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/ashcroft-medium.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-[#F8FBFF] text-[#071B47] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(buildOrganizationJsonLd()),
          }}
        />
        <SiteProviders>
          <SiteHeader />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <SiteFooter />
          <SearchOverlay />
          <AccessibilityDrawer />
          <CookieBanner />
        </SiteProviders>
      </body>
    </html>
  );
}
