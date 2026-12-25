# Design System Specification — Conspire Agency (`conspireagency.com`)

Every token below is categorized cleanly from Phase 0 live DOM/stylesheet reconnaissance (`[LIVE-EXTRACTED]`) or WCAG-verified engineering specifications (`[RECONSTRUCTED]`). `src/app/globals.css` and all UI components MUST synchronize directly with this document.

---

## 1. Typography System

- **Display & Body Primary Stack**:
  - Live site `[LIVE-EXTRACTED]`: `'PP Mori'` (weights `400` Regular, `500` Medium), `'Helvetica Neue', Arial, sans-serif`
  - Open Google Fonts / Variable Production Fallback `[RECONSTRUCTED]`: `Plus Jakarta Sans` (weights `400, 500, 600, 700` via `next/font/google`) — geometric neo-grotesk matching PP Mori's tight tracking and clean proportions.
- **Navigation / Accent Serif-Sans Stack**:
  - Live site `[LIVE-EXTRACTED]`: `'Ashcroft'` (weight `500` Medium) uppercase on `.ca-header__link`
  - Open Google Fonts Fallback `[RECONSTRUCTED]`: `Newsreader` or `Instrument Serif` (`500` / `400`) blended cleanly with tight uppercase tracking for navigation and editorial accents, plus `Plus Jakarta Sans` crisp fallback.
- **Technical Monospace Stack** (`[RECONSTRUCTED]`):
  - `JetBrains Mono` (weights `400, 500`) via `next/font/google` — used for numeric ledger indices (`01`–`10`), tenure badges, URL prefixes, calculator formulas, currency breakdowns, and AI pipeline state stages, always paired with `font-variant-numeric: tabular-nums`.

### Fluid Scale (`1rem = 16px`, `[LIVE-EXTRACTED]` + `[RECONSTRUCTED]` fallbacks)

| Token / Role | Scale Rule | 390px (Mobile) | 1366px (Laptop) | 1920px (Desktop) | Line-Height / Tracking |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `--ca-fs-86` (Hero H1) `[LIVE-EXTRACTED]` | `clamp(2.75rem, 6vw, 5.375rem)` | `44px` (`2.75rem`) | `~82px` | `86px` (`5.375rem`) | `0.95` / `-0.03em` / `400` |
| `--ca-fs-48` (H2 Section) `[LIVE-EXTRACTED]` | `clamp(2rem, 3.4vw, 3rem)` | `32px–36px` | `~46.4px` | `48px` (`3rem`) | `1.1` / `-0.03em` / `400` |
| `--ca-fs-36` (H3 Feature) `[LIVE-EXTRACTED]` | `clamp(1.625rem, 2.5vw, 2.25rem)` | `26px–36px` | `~34px` | `36px` (`2.25rem`) | `1.1` / `-0.03em` / `400` |
| `--ca-fs-32` (Editorial Lead) `[LIVE-EXTRACTED]` | `clamp(1.375rem, 2.25vw, 2rem)` | `22px` | `~30.7px` | `32px` (`2rem`) | `1.3` / `-0.03em` / `400` |
| `--ca-fs-18` (RTE Prose) `[LIVE-EXTRACTED]` | `1.125rem` | `18px` | `18px` | `18px` | `1.5` / `-0.02em` / `400` |
| Body Base `[LIVE-EXTRACTED]` | `1rem` | `16px` | `16px` | `16px` | `1.5` / `-0.02em` / `400` |
| Header Nav Links `[LIVE-EXTRACTED]` | `1.25rem` desktop / `1.5rem` mobile drawer | `24px` | `20px` | `20px` | `1.0` / `-0.02em` / `500` uppercase |
| Primary Pill CTA Buttons `[LIVE-EXTRACTED]` | `1.125rem` | `18px` | `18px` | `18px` | `1.0` / `-0.02em` / `400–500` |
| Eyebrow Labels (`--font-h6`) `[LIVE-EXTRACTED]` | `0.8125rem` (`13px`) uppercase | `12px–13px` | `13px` | `13px` | `1.35` / `+0.04em` / `500` |

---

## 2. Color Tokens & WCAG 2.1 AA Matrix

| Token Name | CSS Variable | Value | Origin | Permitted Usage |
| :--- | :--- | :--- | :--- | :--- |
| Primary White Surface | `--color-bg-primary` | `#FFFFFF` | `[LIVE-EXTRACTED]` | Main light editorial canvas |
| Alternating Stone Surface | `--color-bg-muted` | `#F2F2F2` | `[LIVE-EXTRACTED]` | Feature highlights, Fractional pricing band, Apps section, Booking section backdrop |
| Subtle Card Well | `--color-bg-well` | `#F7F7F5` | `[RECONSTRUCTED]` | Buy-box fields, spec cards, hover surfaces |
| Obsidian Dark Canvas | `--color-bg-dark` | `#0D110D` | `[LIVE-EXTRACTED]` | Scrolled header `[data-stuck]`, `/pages/contact`, Pricing build band, Vertical/App heroes, Testimonials band, Footer |
| Deepest AI Backdrop | `--color-bg-ai` | `#0A0A0A` | `[RECONSTRUCTED]` | `/pages/ai` outer stage canvas paired with `#0D110D` `[LIVE-EXTRACTED]` |
| Primary Dark Ink | `--color-ink` | `#000000` | `[LIVE-EXTRACTED]` | Headlines, CTAs, text on white/stone/peach/vermilion surfaces |
| Light Section Text | `--color-ink-light` | `#F2F2F2` | `[LIVE-EXTRACTED]` | Text on `#0D110D` / `#0A0A0A` surfaces |
| Soft Body Ink | `--color-ink-soft` | `rgba(0, 0, 0, 0.80)` | `[LIVE-EXTRACTED]` | Hero body lead & paragraph copy (`--ca-soft`) |
| Muted Eyebrow / Meta Ink | `--color-ink-muted` | `rgba(0, 0, 0, 0.60)` | `[LIVE-EXTRACTED]` | Eyebrows, captions, legal captions (`--ca-muted`, >5.7:1 AA on white) |
| Signal Vermilion Accent | `--brand-accent` | `#FF4912` | `[LIVE-EXTRACTED Brandfetch / Spec]` | Primary Store URL Reviewer CTA fill paired strictly with `#000000` ink (`6.21:1` AA) |
| Live Neon Vermilion Spectrum | `--brand-accent-live` | `#FF4D00` | `[LIVE-EXTRACTED]` | `/pages/pricing` build bar spectrum (`255 77 0`), `/pages/ai` active progress dashes |
| Soft Peach Highlight | `--brand-tint` | `#FFB7A1` | `[LIVE-EXTRACTED Brandfetch / Spec]` | Dark-mode highlights & badges paired strictly with `#000000` ink (`12.54:1` AAA) |
| Accessible Inline Link Orange | `--brand-link` | `#C43205` | `[RECONSTRUCTED]` | Small (<24px) orange text links & eyebrows on `#FFFFFF` / `#F2F2F2` (`5.52:1` AA Pass) |
| AI Verified Mint | `--ca-ai-ok` | `#A8F0B6` | `[LIVE-EXTRACTED]` | Verified states on `#0D110D` / `#0A0A0A` dark sections |
| AI Alert Coral | `--ca-ai-alert` | `#FF8F7D` | `[LIVE-EXTRACTED]` | Warning / failure states on `#0D110D` dark sections |
| Hairline Borders | `--ca-hairline` / `--ca-hairline-strong` | `rgba(0,0,0,0.14)` / `rgba(0,0,0,0.20)` | `[LIVE-EXTRACTED]` | 1px editorial dividers, table borders, pill tags |

**Strict Contrast Invariants**:
1. NEVER render small (<24px) white text on `#FF4912` or `#FF4D00`. Always pair `#FF4912` buttons with `#000000` text (`6.21:1`).
2. NEVER put white text on `#FFB7A1`. Always pair `#FFB7A1` with `#000000` text (`12.54:1`).
3. On dark surfaces (`#0D110D` / `#0A0A0A`), primary buttons invert to `#F2F2F2` fill with `#0D110D` ink (or `#FF4912` fill with `#000000` ink).

---

## 3. Layout Grid, Header & Responsive Rules

- **Container Measure** `[LIVE-EXTRACTED]`:
  - Max content width: `1440px` (`--narrow-page-width: 90rem`), container inner wrapper `max-width: 1520px` (with `40px` desktop horizontal margin) above `750px`, and `16px` mobile horizontal padding below `750px`.
  - Laptop optimization (`1366x768`): Conspire hero H1 + subhead + inline `https://yourbrand.com` Store URL Reviewer fit completely above the 768px fold; single-line header nav never wraps.
- **Header Dimensions & Chrome** `[LIVE-EXTRACTED]` + `[RECONSTRUCTED]`:
  - `< 750px` (QA at `390x844`): `64px` fixed sticky header height, `24px` height Conspire wordmark, `>=44x44px` Search button + 2-bar `Menu` toggle button (rotates into `X` on open), plus right-sliding `min(85vw, 360px)` Mobile Drawer and fixed bottom-right floating `Book a call` pill.
  - `>= 750px` (QA at `1366x768` & `1920x1080`): `117px` initial height (`padding-block: 20px`) smoothly transitioning on scroll to compact `#0D110D` sticky dark header (`76px` compact scroll state). Left group: `SERVICES ▾`, `OUR WORK ▾`, `AI ENABLEMENT`, `PRICING`, Search `Cmd+K` trigger, `Book a call ↗` / `Let's Talk ↗`; Right: `CONSPIRE` wordmark (`77px` -> `42px` on scroll). Left-edge pinned black notched `SHOPIFY PREMIER PARTNER` ribbon badge below header.
- **Button Architecture (`ca-btn--roll`)** `[LIVE-EXTRACTED]`:
  - Rounded full pill (`rounded-full`), `min-height: 42px` (or `>=44px` touch target on mobile), `padding: 5px 5px 5px 16px`, gap `14px`–`16px`.
  - Contains label text + `32px` circular arrow chip containing crisp `20px` `45deg` diagonal NE arrow icon (`cubic-bezier(0.65, 0, 0.35, 1)` hover roll animation).

---

## 4. Motion Choreography & Reduced Motion

- **Marquee Storefront Collage**: Smooth continuous dual-track CSS `translate3d` marquee (`35s` linear infinite) displaying Zia Tile, Cousins Maine Lobster, Nature's Answer, Portola Paints, and Method Race Wheels previews; pauses cleanly on `:hover` or `:focus-within`.
- **Featured Work Switcher**: Desktop pinned/scroll-synced row stack highlighting active work row and crossfading tall device preview inside an `8:7` framed container; clean card stack on mobile (`390px`).
- **Work Directory Keyword Hover Reveal**: Pointer-responsive floating preview thumbnail on desktop hover/focus; inline visible thumbnails on touch/mobile screens.
- **`/pages/ai` 3-Act Scrollytelling Engine**: Pinned dark-canvas chapter numbers (`01`, `02`, `03` outline display numerals), Autoplay on/off toggle, optional muted-by-default Web Audio UI feedback toggle (`Sound off/on`), and manual chapter stepper buttons (`01`, `02`, `03`) for instant accessibility & Playwright/browser verification.
- **`prefers-reduced-motion: reduce` + Accessibility Drawer Toggle**: Every animation respects `useReducedMotion()` and `.a11y-reduced-motion`, replacing continuous motion with clean instant transitions while preserving visible `2px solid #FF4912` `:focus-visible` rings.
