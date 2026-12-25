"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { usePathname } from "next/navigation";
import { LazyMotion, domAnimation } from "motion/react";
import {
  A11Y_STORAGE_KEY,
  CONSENT_STORAGE_KEY,
  DEFAULT_A11Y_SETTINGS,
  RECENTLY_VIEWED_KEY,
  detectGpcSignal,
  type AccessibilitySettings,
  type ConsentPreferences,
} from "@/lib/consent-accessibility";
import { getSearchIndex } from "@/content";

export interface RecentlyViewedEntry {
  href: string;
  title: string;
  kind: string;
}

interface SiteContextValue {
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  a11yOpen: boolean;
  setA11yOpen: (open: boolean) => void;
  a11y: AccessibilitySettings;
  updateA11y: (patch: Partial<AccessibilitySettings>) => void;
  resetA11y: () => void;
  consent: ConsentPreferences;
  bannerOpen: boolean;
  setBannerOpen: (open: boolean) => void;
  acceptAllCookies: () => void;
  declineCookies: () => void;
  openCookieSettings: () => void;
  recentlyViewed: RecentlyViewedEntry[];
}

const SiteContext = createContext<SiteContextValue | null>(null);

const SEARCH_INDEX = getSearchIndex();

export function SiteProviders({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [searchOpen, setSearchOpen] = useState(false);
  const [a11yOpen, setA11yOpen] = useState(false);
  const [a11y, setA11y] = useState<AccessibilitySettings>(DEFAULT_A11Y_SETTINGS);
  const [bannerOpen, setBannerOpen] = useState(false);
  const [consent, setConsent] = useState<ConsentPreferences>({
    essential: true,
    analytics: false,
    marketing: false,
    gpcDetected: false,
    decidedAt: null,
  });
  const [recentlyViewed, setRecentlyViewed] = useState<RecentlyViewedEntry[]>([]);

  useEffect(() => {
    try {
      const savedA11y = window.localStorage.getItem(A11Y_STORAGE_KEY);
      if (savedA11y) {
        const parsed = JSON.parse(savedA11y) as Partial<AccessibilitySettings>;
        setA11y({ ...DEFAULT_A11Y_SETTINGS, ...parsed });
      }
    } catch {
      // Ignore storage error
    }

    const gpc = detectGpcSignal();
    try {
      const savedConsent = window.localStorage.getItem(CONSENT_STORAGE_KEY);
      if (savedConsent) {
        const parsed = JSON.parse(savedConsent) as ConsentPreferences;
        setConsent({
          ...parsed,
          gpcDetected: gpc,
          analytics: gpc ? false : parsed.analytics,
          marketing: gpc ? false : parsed.marketing,
        });
        setBannerOpen(false);
      } else {
        setConsent({
          essential: true,
          analytics: false,
          marketing: false,
          gpcDetected: gpc,
          decidedAt: gpc ? new Date().toISOString() : null,
        });
        setBannerOpen(!gpc);
      }
    } catch {
      setBannerOpen(!gpc);
    }

    try {
      const savedRecent = window.localStorage.getItem(RECENTLY_VIEWED_KEY);
      if (savedRecent) {
        setRecentlyViewed(JSON.parse(savedRecent) as RecentlyViewedEntry[]);
      }
    } catch {
      // Ignore storage error
    }
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("a11y-scale-112", a11y.textScale === 112);
    root.classList.toggle("a11y-scale-125", a11y.textScale === 125);
    root.classList.toggle("a11y-high-contrast", a11y.highContrast);
    root.classList.toggle("a11y-reduced-motion", a11y.reducedMotion);
    root.classList.toggle("a11y-highlight-links", a11y.highlightLinks);
    try {
      window.localStorage.setItem(A11Y_STORAGE_KEY, JSON.stringify(a11y));
    } catch {
      // Ignore storage error
    }
  }, [a11y]);

  useEffect(() => {
    if (!pathname || pathname === "/") return;
    const match = SEARCH_INDEX.find((item) => item.href === pathname);
    if (!match) return;
    setRecentlyViewed((prev) => {
      const filtered = prev.filter((p) => p.href !== match.href);
      const next = [{ href: match.href, title: match.title, kind: match.kind }, ...filtered].slice(
        0,
        5
      );
      try {
        window.localStorage.setItem(RECENTLY_VIEWED_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage error
      }
      return next;
    });
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const updateA11y = useCallback((patch: Partial<AccessibilitySettings>) => {
    setA11y((prev) => ({ ...prev, ...patch }));
  }, []);

  const resetA11y = useCallback(() => {
    setA11y(DEFAULT_A11Y_SETTINGS);
  }, []);

  const persistConsent = useCallback((next: ConsentPreferences) => {
    setConsent(next);
    setBannerOpen(false);
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage error
    }
  }, []);

  const acceptAllCookies = useCallback(() => {
    const gpc = detectGpcSignal();
    persistConsent({
      essential: true,
      analytics: !gpc,
      marketing: !gpc,
      gpcDetected: gpc,
      decidedAt: new Date().toISOString(),
    });
  }, [persistConsent]);

  const declineCookies = useCallback(() => {
    persistConsent({
      essential: true,
      analytics: false,
      marketing: false,
      gpcDetected: detectGpcSignal(),
      decidedAt: new Date().toISOString(),
    });
  }, [persistConsent]);

  const openCookieSettings = useCallback(() => {
    setBannerOpen(true);
  }, []);

  return (
    <LazyMotion features={domAnimation} strict>
      <SiteContext.Provider
        value={{
          searchOpen,
          setSearchOpen,
          a11yOpen,
          setA11yOpen,
          a11y,
          updateA11y,
          resetA11y,
          consent,
          bannerOpen,
          setBannerOpen,
          acceptAllCookies,
          declineCookies,
          openCookieSettings,
          recentlyViewed,
        }}
      >
        {children}
      </SiteContext.Provider>
    </LazyMotion>
  );
}

export function useSite(): SiteContextValue {
  const ctx = useContext(SiteContext);
  if (!ctx) {
    throw new Error("useSite must be used inside SiteProviders");
  }
  return ctx;
}
