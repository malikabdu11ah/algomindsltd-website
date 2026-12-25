"use client";

import React from "react";
import { m } from "motion/react";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

const EASE = [0.16, 1, 0.3, 1] as const;
const TAGS = { div: m.div, article: m.article, li: m.li } as const;

interface RevealProps {
  children: React.ReactNode;
  as?: keyof typeof TAGS;
  className?: string;
  delay?: number;
}

/**
 * Viewport rise-in reveal matching live algomindsltd.com motion timing.
 */
export function Reveal({ children, as = "div", className, delay = 0 }: RevealProps) {
  const reduced = usePrefersReducedMotion();
  const Tag = TAGS[as];
  return (
    <Tag
      data-reveal
      className={className}
      initial={reduced ? false : { opacity: 0, y: 24 }}
      animate={reduced ? { opacity: 1, y: 0 } : undefined}
      whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={reduced ? { duration: 0 } : { duration: 0.78, delay, ease: EASE }}
    >
      {children}
    </Tag>
  );
}
