---
name: visual-qa
description: >-
  Runs deterministic multi-viewport visual, console, network, and interactive
  QA against the local Next.js server across Mobile (390px), Laptop (1366px),
  and Desktop (1920px) viewports using /browser. Use after building pages or
  before finalizing any UI milestone. Don't use for pure TypeScript unit tests
  or Zod schema validation (run npm test instead).
---

# Multi-Viewport Visual QA Protocol

## Prerequisites
1. Confirm the local production server is listening on http://127.0.0.1:3000. If not running, start it in the background and verify HTTP 200 before testing.

## Viewport Matrix Checks
Inspect `/`, `/pages/pricing`, `/pages/ai`, `/pages/contact`, `/pages/tile-paint-calculator`, `/blogs/work/shopify-websites-for-tile-paint-brands`, and `/blogs/work/zia-tile` at:
1. Mobile (`390x844`): Verify `document.documentElement.scrollWidth <= window.innerWidth`, open/close mobile drawer, verify `>=44px` tap targets, save screenshot artifact.
2. Laptop (`1366x768`): Verify single-line header navigation with zero wrapping, above-the-fold hero + Store URL Reviewer visibility, working Mega-Menus, save screenshot artifact.
3. Desktop (`1920x1080`): Verify centered 1440px container balance and capture full-page screenshot artifact.

## Interactive Smoke Tests
- Homepage: Submit `example-brand.com` in Store URL input -> verify confirmation or `/pages/contact?store=` navigation.
- `/pages/ai`: Toggle Autoplay, step through Acts `01`, `02`, `03`, verify SVG neural graph renders cleanly.
- `/pages/tile-paint-calculator`: Enter `24` sq ft + `15%` overage -> verify `12 boxes`, `27.6 sq ft`, `$1,152.00`, and working Add to Project Wishlist modal.
- `/pages/contact`: Trigger validation errors on empty submit, then verify valid submission confirmation.

## Exit Gate
Report PASS only with zero `console.error` logs, zero HTTP 4xx/5xx asset failures, zero horizontal overflow across all three viewports, and saved screenshot artifacts.
