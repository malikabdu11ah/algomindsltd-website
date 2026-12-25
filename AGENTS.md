# Conspire Agency Web Rebuild — Workspace Rules & Conventions

## Project Identity & Objective
Build a pixel-disciplined, high-converting, WCAG 2.1 AA web application faithfully replicating and elevating https://www.conspireagency.com/ (Los Angeles Shopify Plus Premier Partner since 2011).

## Tech Stack & Directory Conventions
- Framework: Next.js 15+ (App Router), React 19, TypeScript (strict mode).
- Styling: Tailwind CSS v4 with semantic CSS custom properties defined in `src/app/globals.css` and synchronized with `DESIGN.md`.
- Animation: `motion/react` + GPU-composited CSS transforms. Animate `transform` and `opacity` only; never animate layout properties (`width`, `height`, `top`, `left`).
- Forms & Validation: `react-hook-form` + `zod`.
- Content Layer: Strictly typed data modules in `src/content/` (`services.ts`, `case-studies.ts`, `apps.ts`, `verticals.ts`, `markets.ts`, `blog.ts`, `reviews.ts`, `careers.ts`, `site.ts`).
- Components: `src/components/layout/`, `src/components/sections/`, `src/components/interactive/`, `src/components/ui/`.

## Canonical Commands
- Dev server: `npm run dev` (bound to `127.0.0.1:3000`)
- Type check: `npx tsc --noEmit`
- Lint: `npm run lint`
- Unit tests: `npm test`
- Production build: `npm run build`

## Non-Negotiable Engineering Invariants
1. Source of Truth: Always read `DESIGN.md` before styling any component. Never invent arbitrary hex codes or extra font families.
2. Verified Brand Palette: Primary accent `#FF4912`, soft tint `#FFB7A1`, ink `#000000`, accessible small-text orange `#C43205`, editorial light canvas `#FFFFFF` / `#F7F7F5`, dark AI canvas `#0A0A0A`.
3. WCAG 2.1 AA Contrast: NEVER render small white text (<24px) on `#FF4912` (3.38:1 fails AA). Use `#000000` ink on `#FF4912` buttons (6.21:1) and `#FFB7A1` badges (12.54:1). Use `#C43205` for small orange links on `#FFFFFF` (5.52:1). NEVER put white text on `#FFB7A1`.
4. Zero Placeholder Copy: Never use "Lorem ipsum" or "Coming soon". Use authentic Conspire Agency copy, pricing tiers, case study details, and app specifications.
5. No Broken Links or Dead Controls: Every header link, mega-menu item, search result, calculator control, booking slot, FAQ item, and footer route must resolve to a real route or working interactive state.
6. Verification Proof: Never report a milestone complete without passing `npx tsc --noEmit`, `npm test`, and `npm run build`, and visually inspecting Mobile (390px), Laptop (1366px), and Desktop (1920px).
