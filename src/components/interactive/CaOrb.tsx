"use client";

import React, { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

const DOT_COUNT = 230;
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));
const BASE_POINTS: Array<{ x: number; y: number; z: number }> = (() => {
  const pts: Array<{ x: number; y: number; z: number }> = [];
  for (let i = 0; i < DOT_COUNT; i++) {
    const y = 1 - (i / (DOT_COUNT - 1)) * 2;
    const radius = Math.sqrt(Math.max(0, 1 - y * y));
    const phi = GOLDEN_ANGLE * i;
    pts.push({
      x: Math.cos(phi) * radius,
      y,
      z: Math.sin(phi) * radius,
    });
  }
  return pts;
})();

/**
 * Exact replica of live `algomindsltd.com` `<ca-orb>` Fibonacci sphere canvas:
 * cyan-white glowing dots over a radial `#2b3fae -> #0c0f3d -> #8f6bff` sphere + purple aura.
 */
export function CaOrb({ active, size = 38 }: { active: boolean; size?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = usePrefersReducedMotion();
  const targetRateRef = useRef(0.35);
  targetRateRef.current = active ? 1.6 : 0.35;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;

    let raf = 0;
    let t = 0;
    let rate = 0.35;
    let last = performance.now();

    const draw = (timeSec: number) => {
      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, size, size);

      const cx = size / 2;
      const cy = size / 2;
      const R = size * 0.44;

      const aura = ctx.createRadialGradient(cx, cy, R * 0.65, cx, cy, R * 1.4);
      aura.addColorStop(0, "rgba(59,130,246, 0.55)");
      aura.addColorStop(1, "rgba(10, 51, 149, 0)");
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.4, 0, Math.PI * 2);
      ctx.fill();

      const bodyGrad = ctx.createRadialGradient(
        cx - R * 0.35,
        cy - R * 0.35,
        R * 0.08,
        cx,
        cy,
        R * 1.05
      );
      bodyGrad.addColorStop(0, "#60A5FA");
      bodyGrad.addColorStop(0.5, "#0A3395");
      bodyGrad.addColorStop(1, "#071E54");
      ctx.fillStyle = bodyGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fill();

      const sinA = Math.sin(timeSec);
      const cosA = Math.cos(timeSec);
      const tilt = 0.34;
      const sinT = Math.sin(tilt);
      const cosT = Math.cos(tilt);

      const projected: Array<{ px: number; py: number; z: number; alpha: number; r: number }> = [];
      for (const p of BASE_POINTS) {
        const rx = p.x * cosA - p.z * sinA;
        const rz = p.x * sinA + p.z * cosA;
        const ry = p.y * cosT - rz * sinT;
        const tz = p.y * sinT + rz * cosT;

        if (tz < -0.15) continue;
        const depth = (tz + 1) / 2;
        projected.push({
          px: cx + rx * R * 0.92,
          py: cy + ry * R * 0.92,
          z: tz,
          alpha: Math.min(1, Math.max(0.18, depth * 0.95)),
          r: (0.55 + depth * 0.72) * (size / 38),
        });
      }

      projected.sort((a, b) => a.z - b.z);
      for (const d of projected) {
        ctx.fillStyle =
          d.z > 0.35
            ? `rgba(214, 240, 255, ${d.alpha.toFixed(3)})`
            : `rgba(174, 185, 255, ${(d.alpha * 0.7).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(d.px, d.py, d.r, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    };

    draw(0);
    if (reduced) return;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      rate += (targetRateRef.current - rate) * Math.min(1, dt * 6);
      t += dt * rate;
      draw(t);
      raf = window.requestAnimationFrame(tick);
    };
    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, [reduced, size]);

  return (
    <canvas
      ref={canvasRef}
      width={size}
      height={size}
      style={{ width: `${size}px`, height: `${size}px` }}
      aria-hidden="true"
      className="shrink-0 block"
    />
  );
}
