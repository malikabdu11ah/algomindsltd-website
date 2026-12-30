"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import { AnimatePresence, m } from "motion/react";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

const EASE = [0.16, 1, 0.3, 1] as const;

const BRAIN_NODES = [
  {
    id: "call",
    label: "Call",
    x: 80,
    y: 162,
    detail: "Tuesday leadership call noted paid campaign shift on hero SKU",
  },
  {
    id: "slack",
    label: "Slack thread",
    x: 205,
    y: 68,
    detail: "#growth-ops discussed landing page mismatch on Thu 11:14 AM",
  },
  {
    id: "release",
    label: "Release",
    x: 335,
    y: 184,
    detail: "Theme release #412 verified zero checkout Liquid mutations",
  },
  {
    id: "ad",
    label: "Ad change",
    x: 465,
    y: 74,
    detail: "Meta campaign budget increased 40% to broad prospecting set",
  },
  {
    id: "metric",
    label: "Store metric",
    x: 590,
    y: 160,
    detail: "PDP->Cart held steady; landing CVR dropped 18% from broad traffic",
  },
] as const;

const TRACE_SEGMENTS = BRAIN_NODES.slice(1).map((node, i) => {
  const from = BRAIN_NODES[i];
  const mid = (from.x + node.x) / 2;
  return `M${from.x} ${from.y}C${mid} ${from.y} ${mid} ${node.y} ${node.x} ${node.y}`;
});

type CheckState = "ok" | "alert" | "safe";

const SHOPPER_JOURNEY: ReadonlyArray<{
  step: string;
  url: string;
  desktop: { status: CheckState; badge: string; note: string };
  phone: { status: CheckState; badge: string; note: string };
}> = [
  {
    step: "Home",
    url: "/",
    desktop: { status: "ok", badge: "OK", note: "Hero loads in 1.1s · Links verified" },
    phone: { status: "ok", badge: "SYNCED", note: "Drawer menu opens & closes cleanly" },
  },
  {
    step: "Collection",
    url: "/collections/zellige",
    desktop: { status: "ok", badge: "OK", note: "24 tile swatches sorted cleanly" },
    phone: {
      status: "alert",
      badge: "ALERT",
      note: "Filter drawer timeout caught on touch viewport",
    },
  },
  {
    step: "Product",
    url: "/products/pale-calcite-zellige",
    desktop: { status: "ok", badge: "OK", note: "24 sq ft calculates 12 boxes" },
    phone: { status: "ok", badge: "SYNCED", note: "Buy box & sticky bar above fold" },
  },
  {
    step: "Cart",
    url: "/cart",
    desktop: { status: "ok", badge: "OK", note: "Slide drawer subtotal matches $1,152.00" },
    phone: { status: "ok", badge: "SYNCED", note: "Freight notice rendered properly" },
  },
  {
    step: "Checkout",
    url: "/checkout",
    desktop: {
      status: "safe",
      badge: "GUARDED",
      note: "Stops before payment · Zero real form posts",
    },
    phone: {
      status: "safe",
      badge: "ROLLED BACK",
      note: "Verified -> Confirmed -> Never mutates live orders",
    },
  },
];

const SELF_HEALING_STAGES = [
  { stage: "Found", time: "09:02", desc: "Synthetic shopper flags silent filter failure on collection page." },
  { stage: "Diagnosed", time: "09:04", desc: "Business Brain isolates conflicting tag query introduced in last merge." },
  { stage: "Fix written", time: "09:11", desc: "Scoped TypeScript & Liquid patch generated in isolated branch." },
  { stage: "Reviewed", time: "09:40", desc: "Dual-review automated checks + human-set merge policy satisfied." },
  { stage: "Merged", time: "09:42", desc: "Pull request merged cleanly with zero downtime." },
  { stage: "Verified", time: "09:45", desc: "Live Desktop + Mobile synthetic re-check confirms 100% pass." },
] as const;

/**
 * Interactive glowing particle brain sphere styled in Algominds Royal Blue, Cobalt & Ice White.
 */
function NeuralBrainCanvas({ activeAct, reduced }: { activeAct: 1 | 2 | 3; reduced: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const actRef = useRef(activeAct);
  actRef.current = activeAct;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const pts = Array.from({ length: 140 }, (_, idx) => {
      const phi = Math.acos(1 - (2 * (idx + 0.5)) / 140);
      const theta = Math.PI * (1 + Math.sqrt(5)) * idx;
      return {
        x: Math.cos(theta) * Math.sin(phi),
        y: Math.sin(theta) * Math.sin(phi),
        z: Math.cos(phi),
        cluster: idx % 4,
        size: 1.3 + (idx % 3) * 0.85,
      };
    });

    const clusterPalette = ["#60A5FA", "#93C5FD", "#FFFFFF", "#2563EB"];
    let angle = 0;
    let raf = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(240, rect.width) * dpr;
      canvas.height = Math.max(240, rect.height) * dpr;
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.width / dpr;
      const h = canvas.height / dpr;
      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, w, h);

      const cx = w * 0.5 + pointerRef.current.x * 16;
      const cy = h * 0.5 + pointerRef.current.y * 12;
      const radius = Math.min(w, h) * 0.37;
      const cosA = Math.cos(angle);
      const sinA = Math.sin(angle);
      const tilt = 0.32 + pointerRef.current.y * 0.14;
      const cosT = Math.cos(tilt);
      const sinT = Math.sin(tilt);

      const projected = pts.map((p) => {
        const x1 = p.x * cosA - p.z * sinA;
        const z1 = p.x * sinA + p.z * cosA;
        const y2 = p.y * cosT - z1 * sinT;
        const z2 = p.y * sinT + z1 * cosT;
        const scale = 2.4 / (2.4 - z2);
        return {
          sx: cx + x1 * radius * scale,
          sy: cy + y2 * radius * scale,
          depth: z2,
          scale,
          cluster: p.cluster,
          size: p.size,
        };
      });

      // Faint synaptic links
      ctx.lineWidth = 0.65;
      for (let i = 0; i < projected.length; i += 2) {
        const a = projected[i];
        const b = projected[(i + 7) % projected.length];
        const dist = Math.hypot(a.sx - b.sx, a.sy - b.sy);
        if (dist < radius * 0.68) {
          ctx.strokeStyle =
            actRef.current === 1
              ? "rgba(96, 165, 250, 0.28)"
              : actRef.current === 2
              ? "rgba(147, 197, 253, 0.26)"
              : "rgba(255, 255, 255, 0.22)";
          ctx.beginPath();
          ctx.moveTo(a.sx, a.sy);
          ctx.lineTo(b.sx, b.sy);
          ctx.stroke();
        }
      }

      // Neural nodes
      projected
        .sort((a, b) => a.depth - b.depth)
        .forEach((p) => {
          const alpha = Math.max(0.22, Math.min(1, 0.55 + p.depth * 0.45));
          ctx.globalAlpha = alpha;
          ctx.fillStyle =
            actRef.current === 1
              ? p.depth > 0.35
                ? "#FFFFFF"
                : "#60A5FA"
              : clusterPalette[p.cluster];
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, p.size * p.scale, 0, Math.PI * 2);
          ctx.fill();
        });

      ctx.restore();
    };

    draw();
    if (reduced) {
      return () => window.removeEventListener("resize", resize);
    }

    const tick = () => {
      angle += 0.0065;
      draw();
      raf = window.requestAnimationFrame(tick);
    };
    raf = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("resize", resize);
      window.cancelAnimationFrame(raf);
    };
  }, [reduced]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      onPointerMove={(e) => {
        if (reduced) return;
        const r = e.currentTarget.getBoundingClientRect();
        pointerRef.current = {
          x: (e.clientX - r.left) / r.width - 0.5,
          y: (e.clientY - r.top) / r.height - 0.5,
        };
      }}
      onPointerLeave={() => {
        pointerRef.current = { x: 0, y: 0 };
      }}
      className="w-full h-[280px] sm:h-[340px] lg:h-[400px] cursor-crosshair"
    />
  );
}

/**
 * Animated MiniStore shared synchronously by Desktop and Phone synthetic shoppers in Act 02.
 */
function MiniStorePreview({
  step,
  phone,
  reduced,
}: {
  step: number;
  phone?: boolean;
  reduced: boolean;
}) {
  const hasProblem = SHOPPER_JOURNEY[step][phone ? "phone" : "desktop"].status === "alert";
  const target = (
    [
      { left: "22%", top: "62%" },
      { left: phone ? "80%" : "14%", top: "24%" },
      { left: "70%", top: "74%" },
      { left: "72%", top: "76%" },
      { left: "54%", top: "68%" },
    ] as const
  )[step];

  return (
    <div
      className="relative h-36 rounded-xl bg-[#FBF8F1] text-[#1D3A37] overflow-hidden border border-white/10"
      aria-hidden="true"
    >
      <div className="h-5 px-2.5 flex items-center justify-between border-b border-[#D8E2F0]/80 bg-white/70">
        <span className="w-9 h-1.5 rounded bg-[#1D3A37]" />
        <span className="font-mono-tech text-[9px] text-[#5B7299] truncate">
          {SHOPPER_JOURNEY[step].url}
        </span>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <m.div
          key={step}
          initial={reduced ? false : { opacity: 0, x: 18 }}
          animate={{ opacity: 1, x: 0 }}
          exit={reduced ? { opacity: 0 } : { opacity: 0, x: -18 }}
          transition={{ duration: reduced ? 0 : 0.28, ease: EASE }}
          className="p-3 h-[calc(100%-20px)] flex flex-col justify-between"
        >
          {step === 0 && (
            <>
              <div className="flex-1 rounded-lg bg-[#1F4F48] p-2.5 flex flex-col justify-end gap-1.5 mb-2">
                <span className="w-3/5 h-2 rounded bg-white/90" />
                <span className="w-1/3 h-3 rounded-full bg-[#3B82F6]" />
              </div>
              <div className="grid grid-cols-3 gap-1.5 h-5">
                <span className="rounded bg-[#E3DCCB]" />
                <span className="rounded bg-[#D9C7A4]" />
                <span className="rounded bg-[#C4552D]/60" />
              </div>
            </>
          )}

          {step === 1 && (
            <>
              <div className="flex items-center justify-between mb-1.5">
                <span className="w-1/3 h-2 rounded bg-[#1D3A37]" />
                <span
                  className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${
                    hasProblem ? "bg-[#FF8F7D] text-[#071B47] ring-2 ring-[#B3261E]" : "bg-[#E3ECFA]"
                  }`}
                >
                  Filter
                </span>
              </div>
              <div className={`grid gap-1.5 flex-1 ${phone ? "grid-cols-2" : "grid-cols-4"}`}>
                {["#2F6F68", "#E3DCCB", "#C4552D", "#24365A"].map((bg, idx) => (
                  <span key={idx} className="rounded" style={{ backgroundColor: bg }} />
                ))}
              </div>
            </>
          )}

          {step === 2 && (
            <div className="grid grid-cols-2 gap-2 h-full items-center">
              <div className="h-full rounded bg-[repeating-conic-gradient(#D9C7A4_0_25%,#E9DFC9_0_50%)] bg-[length:20px_20px]" />
              <div className="space-y-1.5">
                <span className="block w-4/5 h-2 rounded bg-[#1D3A37]" />
                <div className="grid grid-cols-2 gap-1 text-[8px] font-mono-tech font-bold">
                  <span className="border border-[#C5D4EB] rounded px-1 py-0.5">24 sq ft</span>
                  <span className="border border-[#C5D4EB] rounded px-1 py-0.5">12 boxes</span>
                </div>
                <span className="block h-4 rounded bg-[#3B82F6]" />
              </div>
            </div>
          )}

          {step >= 3 && (
            <div className="space-y-2 my-auto">
              <div className="flex items-center justify-between text-[10px] font-mono-tech border-b border-[#D8E2F0]/80 pb-1">
                <span>Pale Calcite × 12</span>
                <strong>$1,152.00</strong>
              </div>
              <div
                className={`h-6 rounded grid place-items-center text-[9px] font-bold uppercase ${
                  step === 3 ? "bg-white text-[#071E54]" : "bg-[#071E54] text-white"
                }`}
              >
                {step === 3 ? "Checkout Subtotal Matched" : "Stopped Before Real Payment"}
              </div>
            </div>
          )}
        </m.div>
      </AnimatePresence>

      {/* Synthetic pointer pulse */}
      <m.span
        initial={false}
        animate={target}
        transition={{ duration: reduced ? 0 : 0.7, ease: EASE }}
        className="absolute z-10 w-3.5 h-3.5 -ml-1.5 -mt-1.5 rounded-full bg-[#3B82F6] ring-4 ring-[#3B82F6]/30"
      />
    </div>
  );
}

export function AiEnablementExperience() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [activeAct, setActiveAct] = useState<1 | 2 | 3>(1);
  const [autoplay, setAutoplay] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(false);

  const [brainStep, setBrainStep] = useState(0);
  const [shopperStep, setShopperStep] = useState(1);
  const [healStep, setHealStep] = useState(0);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const ambientAudioRef = useRef<HTMLAudioElement | null>(null);
  const actRefs = useRef<Record<1 | 2 | 3, HTMLElement | null>>({ 1: null, 2: null, 3: null });

  useEffect(() => {
    const el = ambientAudioRef.current;
    if (!el) return;
    el.volume = 0.35;
    if (soundEnabled && !prefersReducedMotion) {
      void el.play().catch(() => {
        // Ignore browser autoplay policy error before gesture
      });
    } else {
      el.pause();
    }
  }, [soundEnabled, prefersReducedMotion]);

  const playSoftTick = useCallback(
    (freq = 540) => {
      if (!soundEnabled || prefersReducedMotion) return;
      try {
        const Ctx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!Ctx) return;
        if (!audioCtxRef.current) {
          audioCtxRef.current = new Ctx();
        }
        const ctx = audioCtxRef.current;
        if (ctx.state === "suspended") {
          void ctx.resume();
        }
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        gain.gain.setValueAtTime(0.02, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.08);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.09);
      } catch {
        // Ignore browser audio policy errors
      }
    },
    [soundEnabled, prefersReducedMotion]
  );

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const actId = Number((entry.target as HTMLElement).dataset.act) as 1 | 2 | 3;
            if (actId === 1 || actId === 2 || actId === 3) {
              setActiveAct(actId);
            }
          }
        }
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    Object.values(actRefs.current).forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!autoplay || prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      if (activeAct === 1) setBrainStep((prev) => (prev + 1) % BRAIN_NODES.length);
      if (activeAct === 2) setShopperStep((prev) => (prev + 1) % SHOPPER_JOURNEY.length);
      if (activeAct === 3) setHealStep((prev) => (prev + 1) % SELF_HEALING_STAGES.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [autoplay, prefersReducedMotion, activeAct]);

  const handleSelectAct = (act: 1 | 2 | 3) => {
    setActiveAct(act);
    playSoftTick(act * 220 + 260);
    actRefs.current[act]?.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "nearest",
    });
  };

  return (
    <div className="bg-[#071E54] text-[#FFFFFF] min-h-screen relative pb-8 overflow-x-clip">
      <audio ref={ambientAudioRef} src="/images/live/pages/ca-ai-ambient.mp3" loop preload="none" />

      {/* Hero Banner with Live Particle Brain Canvas */}
      <section className="pt-12 pb-16 md:pt-20 md:pb-24 border-b border-white/12 bg-[#071E54] overflow-hidden relative">
        <div className="ca-inner grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-6">
            <p className="ca-eyebrow text-[#93C5FD]">
              AI business intelligence and consulting for eCommerce brands
            </p>
            <h1 className="ca-heading-1 text-white">AI Agent Development Company UK.</h1>
            <p className="ca-lead text-[#E2ECFF] max-w-[44ch]">
              One memory for everything your team, your store, your code and your marketing
              platforms know. An all-knowing AI for your business.
            </p>

            {/* Live signature Turn on sound invite + Chapter Switcher */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setSoundEnabled((s) => !s)}
                aria-pressed={soundEnabled}
                className="relative inline-flex items-center gap-3 min-h-[46px] px-5 rounded-full border border-white/30 bg-[#071E54]/70 backdrop-blur-md text-white text-[0.9375rem] hover:border-white/70 transition-colors cursor-pointer"
              >
                <span className="inline-flex items-center gap-[3px] h-[18px]" aria-hidden="true">
                  {[0.7, 1, 0.55, 0.85, 0.65, 0.95, 0.5].map((h, i) => (
                    <span
                      key={i}
                      className={`w-[2px] h-[18px] rounded-full bg-[#3B82F6] transition-transform duration-300 ${
                        soundEnabled && !prefersReducedMotion ? "animate-pulse" : ""
                      }`}
                      style={{ transform: `scaleY(${soundEnabled ? h : 0.3})` }}
                    />
                  ))}
                </span>
                <span>{soundEnabled ? "Sound on" : "Turn on sound"}</span>
              </button>
            </div>

            {/* Chapter Switcher Navigation */}
            <div
              className="flex flex-wrap gap-3 pt-2"
              role="tablist"
              aria-label="AI Enablement Chapters"
            >
              {[
                { id: 1 as const, code: "01", title: "The Business Brain" },
                { id: 2 as const, code: "02", title: "The AI Site Manager" },
                { id: 3 as const, code: "03", title: "Self-Healing Stores" },
              ].map((ch) => (
                <button
                  key={ch.id}
                  type="button"
                  role="tab"
                  aria-selected={activeAct === ch.id}
                  onClick={() => handleSelectAct(ch.id)}
                  className={`min-h-[48px] px-5 rounded-full border font-mono-tech text-sm transition-colors cursor-pointer flex items-center gap-2.5 ${
                    activeAct === ch.id
                      ? "bg-white text-[#071E54] border-white font-semibold"
                      : "bg-[#0C276B] text-[#F0F6FF] border-white/20 hover:border-white"
                  }`}
                >
                  <span>{ch.code}</span>
                  <span className="font-sans">{ch.title}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <NeuralBrainCanvas activeAct={activeAct} reduced={prefersReducedMotion} />
          </div>
        </div>
      </section>

      {/* Active Scrollytelling / Interactive Chapter Stage */}
      <section className="py-16 md:py-24">
        <div className="ca-inner space-y-24">
          {/* ACT 01: THE BUSINESS BRAIN */}
          <article
            data-act={1}
            ref={(el) => {
              actRefs.current[1] = el;
            }}
            aria-label="Act 01: The Business Brain"
            className={`rounded-3xl border p-6 md:p-12 transition-colors ${
              activeAct === 1
                ? "border-[#3B82F6]/60 bg-[#071E54]"
                : "border-white/12 bg-[#071E54]/70"
            }`}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-5 space-y-5 min-w-0">
                <div className="flex items-start gap-4">
                  <span className="text-5xl sm:text-6xl font-mono-tech font-bold leading-none tracking-tight text-transparent [-webkit-text-stroke:1.5px_rgba(147,197,253,0.65)] shrink-0 select-none">
                    01
                  </span>
                  <div className="min-w-0">
                    <p className="ca-eyebrow text-[#93C5FD]">Act 01 · Unified Memory</p>
                    <h2 className="ca-heading-2 text-white">The Business Brain</h2>
                  </div>
                </div>
                <p className="text-[1.0625rem] text-[#EAF1FF] leading-relaxed">
                  Your AI can&apos;t answer what it can&apos;t see. Adding more disconnected sources
                  doesn&apos;t help either. Algominds files calls, Slack threads, releases, ad shifts,
                  and store metrics together by meaning.
                </p>

                <div className="p-4 rounded-2xl bg-[#04143D]/70 border border-white/15 space-y-2">
                  <p className="ca-eyebrow text-[#93C5FD] flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#3B82F6] animate-pulse" aria-hidden="true" />
                    Query Traced
                  </p>
                  <p className="text-lg font-medium text-white">
                    &ldquo;Why did checkout conversion dip last week?&rdquo;
                  </p>
                  <p className="text-xs font-mono-tech text-[#7DE8C7]">
                    Cited synthesis: &ldquo;Ad spend followed the same product on Thursday.&rdquo;
                  </p>
                </div>
              </div>

              {/* 5-Node Interactive SVG Constellation Graph */}
              <div className="lg:col-span-7 space-y-5">
                <div className="rounded-2xl bg-[#0C276B] border border-white/12 p-5 md:p-6">
                  <svg
                    viewBox="0 0 660 250"
                    className="w-full h-auto"
                    role="img"
                    aria-label="Unified Business Brain trace graph linking call, slack thread, release, ad change and store metric"
                  >
                    {TRACE_SEGMENTS.map((segPath, idx) => (
                      <g key={segPath}>
                        <path
                          d={segPath}
                          stroke="rgba(255,255,255,0.14)"
                          strokeWidth="2"
                          fill="none"
                        />
                        {idx < brainStep && (
                          <m.path
                            d={segPath}
                            stroke="#60A5FA"
                            strokeWidth="2.5"
                            strokeDasharray="6 6"
                            fill="none"
                            className="ca-signal"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: prefersReducedMotion ? 0 : 0.45, ease: EASE }}
                          />
                        )}
                      </g>
                    ))}

                    {BRAIN_NODES.map((node, i) => {
                      const isActive = i === brainStep;
                      return (
                        <g key={node.id}>
                          <circle
                            cx={node.x}
                            cy={node.y}
                            r={isActive ? 26 : 20}
                            fill={isActive ? "#FFFFFF" : "#0C276B"}
                            stroke={isActive ? "#FFFFFF" : "#93C5FD"}
                            strokeWidth={isActive ? "2.5" : "1.5"}
                            className="cursor-pointer transition-all"
                            onClick={() => {
                              setAutoplay(false);
                              setBrainStep(i);
                              playSoftTick(480 + i * 60);
                            }}
                          />
                          <text
                            x={node.x}
                            y={node.y + 4}
                            textAnchor="middle"
                            fill={isActive ? "#000000" : "#FFFFFF"}
                            fontSize="11"
                            fontWeight="700"
                            className="pointer-events-none select-none"
                          >
                            0{i + 1}
                          </text>
                          <text
                            x={node.x}
                            y={node.y + 44}
                            textAnchor="middle"
                            fill={isActive ? "#93C5FD" : "#FFFFFF"}
                            fontSize="12"
                            fontWeight="500"
                          >
                            {node.label}
                          </text>
                        </g>
                      );
                    })}
                  </svg>

                  <div className="mt-4 pt-4 border-t border-white/12 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#EBF1FA] text-[#0A3395] border border-[#0A3395]/20 font-mono-tech text-[11px] font-semibold uppercase mr-2">
                        Filed by meaning
                      </span>
                      <span className="text-sm text-white/90">
                        {BRAIN_NODES[brainStep].detail}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setAutoplay(false);
                        setBrainStep((s) => (s + 1) % BRAIN_NODES.length);
                        playSoftTick(600);
                      }}
                      className="min-h-[44px] px-4 rounded-full border border-white/25 text-xs font-mono-tech uppercase hover:border-white shrink-0 cursor-pointer"
                    >
                      Step Trace →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </article>

          {/* ACT 02: THE AI SITE MANAGER */}
          <article
            data-act={2}
            ref={(el) => {
              actRefs.current[2] = el;
            }}
            aria-label="Act 02: The AI Site Manager"
            className={`rounded-3xl border p-6 md:p-12 transition-colors ${
              activeAct === 2
                ? "border-[#3B82F6]/60 bg-[#071E54]"
                : "border-white/12 bg-[#071E54]/70"
            }`}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5 space-y-6 min-w-0">
                <div className="flex items-start gap-4">
                  <span className="text-5xl sm:text-6xl font-mono-tech font-bold leading-none tracking-tight text-transparent [-webkit-text-stroke:1.5px_rgba(147,197,253,0.65)] shrink-0 select-none">
                    02
                  </span>
                  <div className="min-w-0">
                    <p className="ca-eyebrow text-[#93C5FD]">Act 02 · Continuous Synthetic QA</p>
                    <h2 className="ca-heading-2 text-white">The AI Site Manager</h2>
                  </div>
                </div>
                <p className="text-[1.0625rem] text-[#EAF1FF] leading-relaxed">
                  Synchronized Desktop and Phone synthetic shoppers verify real store journeys around
                  the clock—catching silent collection filter failures and shipping calculator hangs
                  before paid media burns.
                </p>

                {/* Three "Never" Safety Guardrail Badges */}
                <div className="space-y-2.5 pt-2">
                  <p className="ca-eyebrow text-[#FF8F7D]">Hard Production Guardrails</p>
                  {[
                    "Pay for an order: Never",
                    "Submit a real form: Never",
                    "Sign in to your admin: Never",
                  ].map((guardrail) => (
                    <div
                      key={guardrail}
                      className="px-4 py-3 rounded-xl bg-[#04143D]/60 border border-[#FF8F7D]/40 font-mono-tech text-sm text-white flex items-center justify-between"
                    >
                      <span>{guardrail.split(":")[0]}</span>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#FF8F7D] text-[#071B47] text-xs font-bold uppercase">
                        Never
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Dual Desktop + Phone Synthetic Shopper View with Synced MiniStore */}
              <div className="lg:col-span-7 space-y-4 min-w-0">
                <div className="flex flex-wrap sm:grid sm:grid-cols-5 gap-2">
                  {SHOPPER_JOURNEY.map((j, idx) => (
                    <button
                      key={j.step}
                      type="button"
                      onClick={() => {
                        setAutoplay(false);
                        setShopperStep(idx);
                      }}
                      className={`min-h-[44px] px-3.5 sm:px-2 rounded-xl border text-xs font-mono-tech cursor-pointer transition-colors whitespace-nowrap ${
                        shopperStep === idx
                          ? "bg-white text-[#071E54] border-white font-bold"
                          : "bg-[#04143D]/55 text-[#EAF1FF] border-white/15 hover:border-white/40"
                      }`}
                    >
                      {j.step}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-5 rounded-2xl bg-[#0C276B] border border-white/15 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tech text-xs text-[#93C5FD]">
                        DESKTOP 1440×900
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full font-mono-tech text-[10px] font-bold ${
                          SHOPPER_JOURNEY[shopperStep].desktop.status === "alert"
                            ? "bg-[#FF8F7D] text-[#071B47]"
                            : "bg-[#7DE8C7] text-[#071B47]"
                        }`}
                      >
                        {SHOPPER_JOURNEY[shopperStep].desktop.badge}
                      </span>
                    </div>
                    <MiniStorePreview step={shopperStep} reduced={prefersReducedMotion} />
                    <p className="text-xs font-mono-tech text-[#E2ECFF] leading-relaxed">
                      {SHOPPER_JOURNEY[shopperStep].desktop.note}
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-[#0C276B] border border-white/15 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tech text-xs text-[#93C5FD]">
                        PHONE 390×844
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full font-mono-tech text-[10px] font-bold ${
                          SHOPPER_JOURNEY[shopperStep].phone.status === "alert"
                            ? "bg-[#FF8F7D] text-[#071B47]"
                            : "bg-[#7DE8C7] text-[#071B47]"
                        }`}
                      >
                        {SHOPPER_JOURNEY[shopperStep].phone.badge}
                      </span>
                    </div>
                    <MiniStorePreview step={shopperStep} phone reduced={prefersReducedMotion} />
                    <p className="text-xs font-mono-tech text-[#E2ECFF] leading-relaxed">
                      {SHOPPER_JOURNEY[shopperStep].phone.note}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </article>

          {/* ACT 03: SELF-HEALING ECOMMERCE STORES */}
          <article
            data-act={3}
            ref={(el) => {
              actRefs.current[3] = el;
            }}
            aria-label="Act 03: Self-Healing eCommerce Stores"
            className={`rounded-3xl border p-6 md:p-12 transition-colors ${
              activeAct === 3
                ? "border-[#3B82F6]/60 bg-[#071E54]"
                : "border-white/12 bg-[#071E54]/70"
            }`}
          >
            <div className="space-y-8">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div className="flex items-start gap-4">
                  <span className="text-5xl sm:text-6xl font-mono-tech font-bold leading-none tracking-tight text-transparent [-webkit-text-stroke:1.5px_rgba(147,197,253,0.65)] shrink-0 select-none">
                    03
                  </span>
                  <div className="min-w-0">
                    <p className="ca-eyebrow text-[#93C5FD]">Act 03 · Controlled Remediation</p>
                    <h2 className="ca-heading-2 text-white">Self-Healing eCommerce Stores</h2>
                  </div>
                </div>
                <p className="text-sm font-mono-tech text-[#7DE8C7] max-w-md">
                  Verified Case Proof: October next-day dependency vulnerability patch applied under
                  strict dual-review merge policy.
                </p>
              </div>

              {/* 6-Stage Remediation Pipeline */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {SELF_HEALING_STAGES.map((item, idx) => {
                  const isActive = idx === healStep;
                  const isPast = idx < healStep;
                  return (
                    <button
                      key={item.stage}
                      type="button"
                      onClick={() => {
                        setAutoplay(false);
                        setHealStep(idx);
                        playSoftTick(700);
                      }}
                      className={`p-4 rounded-2xl border text-left transition-colors cursor-pointer flex flex-col justify-between min-h-[120px] ${
                        isActive
                          ? "bg-white text-[#071E54] border-white"
                          : isPast
                          ? "bg-[#0C276B] text-[#7DE8C7] border-[#7DE8C7]/40"
                          : "bg-[#04143D]/55 text-[#E2ECFF] border-white/15 hover:border-white/35"
                      }`}
                    >
                      <span className="font-mono-tech text-xs opacity-75">
                        0{idx + 1} · {item.time}
                      </span>
                      <span className="font-semibold text-base">{item.stage}</span>
                    </button>
                  );
                })}
              </div>

              <div className="p-5 rounded-2xl bg-[#0C276B] border border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="ca-eyebrow text-[#93C5FD]">
                    Stage 0{healStep + 1} · {SELF_HEALING_STAGES[healStep].stage}
                  </p>
                  <p className="text-base text-white mt-1">
                    {SELF_HEALING_STAGES[healStep].desc}
                  </p>
                </div>
                <m.span
                  key={healStep}
                  initial={prefersReducedMotion ? false : { opacity: 0.4, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="px-3.5 py-1.5 rounded-full bg-[#7DE8C7] text-[#071B47] font-mono-tech text-xs font-bold uppercase shrink-0"
                >
                  Dual-Review Enforced
                </m.span>
              </div>

              <div className="pt-4 border-t border-white/12">
                <p className="ca-heading-3 text-white">
                  Know what is happening across your business, and have it handled.
                </p>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* Sticky Autoplay & Sound Control HUD (stays inside AI stage above Strategy Call & Footer) */}
      <div className="sticky bottom-4 z-30 ca-inner flex justify-end pointer-events-none">
        <div className="pointer-events-auto flex items-center gap-2 bg-[#071E54]/95 backdrop-blur-md p-1.5 rounded-full border border-white/20 shadow-2xl">
          <button
            type="button"
            onClick={() => setAutoplay((a) => !a)}
            aria-pressed={autoplay}
            className={`min-h-[44px] px-4 rounded-full font-mono-tech text-xs uppercase cursor-pointer transition-colors flex items-center gap-2 ${
              autoplay ? "bg-white text-[#071E54] font-semibold" : "text-white hover:bg-white/10"
            }`}
          >
            <span>{autoplay ? "II Autoplay on" : "▶ Autoplay off"}</span>
          </button>

          <button
            type="button"
            onClick={() => setSoundEnabled((s) => !s)}
            aria-pressed={soundEnabled}
            className="min-h-[44px] px-4 rounded-full font-mono-tech text-xs uppercase text-white border border-white/20 hover:border-white cursor-pointer"
          >
            {soundEnabled ? "Sound on" : "Sound off"}
          </button>
        </div>
      </div>
    </div>
  );
}
