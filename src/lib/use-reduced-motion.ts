"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

/**
 * Combines the OS reduced-motion preference with the Accessibility Drawer toggle (`html.a11y-reduced-motion`).
 */
export function usePrefersReducedMotion(): boolean {
  const osReduced = useReducedMotion();
  const [drawerReduced, setDrawerReduced] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const sync = () => setDrawerReduced(root.classList.contains("a11y-reduced-motion"));
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(root, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  return Boolean(osReduced) || drawerReduced;
}
