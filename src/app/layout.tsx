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
import { getSeoForRoute } from "@/lib/seo-meta";

const homeSeo = getSeoForRoute("/");

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#06349A",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  ...buildPageMetadata({
    title: homeSeo.title,
    description: homeSeo.description,
    path: "/",
    ogImage: homeSeo.ogImage,
  }),
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48" },
      { url: "/icon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/icon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/icon-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512x512.png", sizes: "512x512", type: "image/png" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    shortcut: [{ url: "/favicon.ico" }],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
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
