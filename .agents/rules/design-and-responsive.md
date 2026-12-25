---
trigger: glob
globs: "src/components/**/*.tsx, src/app/**/*.tsx, src/app/**/*.css"
description: "Design token, responsive viewport (390px/1366px/1920px), typography, and WCAG motion constraints for UI code."
---

# UI, Responsive & Motion Rules

1. Use CSS variables from `src/app/globals.css` (mirrored from `DESIGN.md`); never hardcode unapproved colors.
2. Responsive Viewports:
   - Mobile (`<768px`, QA at `390x844`): 4-col grid, 16px horizontal padding, zero horizontal overflow (`overflow-x: clip`), minimum 44x44px tap targets on all interactive elements.
   - Laptop (`1024px–1440px`, QA at `1366x768`): 12-col grid, 48px padding, 1280px max container width, hero headline + Store URL Reviewer fully visible above the fold.
   - Desktop (`>=1536px`, QA at `1920x1080`): 12-col grid, 64px padding, 1440px max container width, generous editorial whitespace.
3. Typography & Forms:
   - Apply `tabular-nums` on all currency figures, metrics, percentages, calculator readouts, and calendar times.
   - Every form input must have an explicit visible `<label>` (never placeholder-only fields).
4. Motion & Accessibility:
   - Wrap all Motion / scroll animations in `useReducedMotion()` or `@media (prefers-reduced-motion: reduce)` fallbacks.
   - Buttons must state exact actions ("Review my store", "Book 30-min call", "Order sample · $8.00"), never generic "Submit".
   - All modals, drawers, and mega-menus must support Escape to close, focus trapping, and `aria-expanded` / `aria-controls` attributes.
