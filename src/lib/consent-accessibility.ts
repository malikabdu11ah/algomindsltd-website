export interface AccessibilitySettings {
  textScale: 100 | 112 | 125;
  highContrast: boolean;
  reducedMotion: boolean;
  highlightLinks: boolean;
}

export const DEFAULT_A11Y_SETTINGS: AccessibilitySettings = {
  textScale: 100,
  highContrast: false,
  reducedMotion: false,
  highlightLinks: false,
};

export interface ConsentPreferences {
  essential: true;
  analytics: boolean;
  marketing: boolean;
  gpcDetected: boolean;
  decidedAt: string | null;
}

export const A11Y_STORAGE_KEY = "conspire_a11y_prefs_v1";
export const CONSENT_STORAGE_KEY = "conspire_cookie_consent_v1";
export const RECENTLY_VIEWED_KEY = "conspire_recently_viewed_v1";

export function detectGpcSignal(): boolean {
  if (typeof navigator === "undefined") return false;
  return Boolean((navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl);
}
