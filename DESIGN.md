# DESIGN.md — Pulsegrid

> Single source of truth for the Pulsegrid SaaS / Startup niche showcase (`06_SaaS_Startup`).
> Built as a customizable template by **Creative Realm Designs**.

## 1. Discovery Context
- **Artifact**: B2B SaaS marketing & product landing page (`06_SaaS_Startup`).
- **Brand**: **Pulsegrid** — Real-Time Revenue Operations & Workflow Intelligence Platform.
- **Audience**: RevOps directors, VP of Sales, GTM engineers, and finance leads at Series A–D B2B software teams.
- **Primary Action**: Start a free workspace or request a guided walkthrough.
- **Positioning**: Technical, surgical, high-velocity, unvarnished operational clarity.
- **Brand Adjectives**: Surgical, Immediate, Calibrated, Transparent, Unflinching.
- **Aesthetic Essence**: *Precision graphite telemetry.*

## 2. Aesthetic Commitment & Signature Move
- **Direction**: Dark precision carbon surface anchored on deep graphite (`#0B0D10`), stepped lightness surfaces (`#12161B` → `#181D24`), 1px structural hairlines (`#252B34`), off-white ink (`#F3F5F7`), and a single sharp **electric cyan** accent (`#22D3EE`).
- **Zero-Slop Guardrails**:
  - No purple, indigo, or violet gradients.
  - No decorative glassmorphism, radial spotlight blobs, or floating orbs.
  - No side-tab accent borders on cards.
  - No stacked hairline border + diffuse drop shadow on the same element.
  - No gradient text on headings or KPI figures.
- **Signature Move**: An **interactive Live Revenue Operations Console** embedded directly inside the hero band, letting visitors switch between *Pipeline*, *Workflows*, and *Forecast* views with live-feeling `tabular-nums` KPIs, stage velocity bars, and an event stream table.

## 3. Color System (OKLCH + Hex Equivalents)

| Role | Token | Hex | OKLCH | Notes |
| --- | --- | --- | --- | --- |
| Canvas | `--color-bg` | `#0B0D10` | `oklch(0.155 0.008 250)` | Deep graphite, never pure `#000` |
| Surface | `--color-surface` | `#12161B` | `oklch(0.195 0.010 250)` | Primary card / console panel |
| Surface Elevated | `--color-surface-elevated` | `#181D24` | `oklch(0.228 0.012 250)` | Hover rows, active tabs, nested UI |
| Border | `--color-border` | `#252B34` | `oklch(0.285 0.014 250)` | Crisp 1px structural hairline |
| Border Strong | `--color-border-strong` | `#363F4C` | `oklch(0.365 0.016 250)` | Active controls & focus borders |
| Foreground (Ink) | `--color-fg` | `#F3F5F7` | `oklch(0.968 0.004 240)` | Crisp off-white, never pure `#FFF` |
| Muted Text | `--color-muted` | `#95A0AF` | `oklch(0.702 0.018 250)` | ~7.3:1 contrast on `#0B0D10` |
| Subtle Metadata | `--color-subtle` | `#748091` | `oklch(0.592 0.018 250)` | ~4.6:1 contrast on `#0B0D10` (AA) |
| Accent (Primary) | `--color-accent` | `#22D3EE` | `oklch(0.815 0.140 205)` | Single sharp electric cyan voltage |
| Accent Hover | `--color-accent-hover` | `#38DCF4` | `oklch(0.848 0.132 205)` | Primary button hover state |
| Accent Ink | `--color-accent-fg` | `#071317` | `oklch(0.178 0.025 215)` | ~11.5:1 contrast on `#22D3EE` |
| Success | `--color-success` | `#34D399` | `oklch(0.773 0.153 163)` | Live status / positive delta |
| Warning | `--color-warning` | `#FBBF24` | `oklch(0.837 0.164 84)` | SLA warning / review needed |
| Error | `--color-error` | `#FB7185` | `oklch(0.712 0.194 13)` | Risk / escalation state |

Distribution target: ~65% graphite neutrals, ~25% elevated surface/hairlines, ~10% electric cyan & semantic indicators.

## 4. Typography System
- **Display & Body**: `Plus Jakarta Sans` (`next/font/google`, weights `400`, `500`, `600`, `700`).
- **Data / Metrics / Logs / Code**: `JetBrains Mono` (`next/font/google`, weights `400`, `500`, `600`).
- **Numeric Precision**: `font-variant-numeric: tabular-nums` enforced on all KPIs, prices, latency metrics, percentages, and table numeric columns.

| Step | Size | Line Height | Tracking | Weight |
| --- | --- | --- | --- | --- |
| `display-xl` | `clamp(2.5rem, 5vw, 4rem)` | `1.05` | `-0.035em` | `700` |
| `display-lg` | `clamp(2rem, 3.4vw, 2.875rem)` | `1.12` | `-0.03em` | `700` |
| `display-md` | `clamp(1.375rem, 2.2vw, 1.875rem)` | `1.22` | `-0.02em` | `600` |
| `title-md` | `1.125rem` | `1.35` | `-0.01em` | `600` |
| `body` | `1rem` | `1.6` | `0` | `400` |
| `data-sm` | `0.8125rem` | `1.45` | `0` | `400–500` |

## 5. Spacing, Radius & Elevation Rules
- **Base unit**: `4px` (`0.25rem`).
- **Section rhythm**: `80px–112px` vertical padding between major bands on desktop, `56px–72px` on mobile. Tight `8px–16px` inside component groups.
- **Border Radius** (2 structural values + pill):
  - Controls / inputs / badges: `6px`
  - Panels / cards / bento modules: `10px`
  - Toggle switches / fixed demo badge: `9999px`
- **Elevation**: Surface lightness stepping + crisp `1px solid` hairline borders only. No diffuse drop shadows on bordered cards.

## 6. Craft Layer & Accessibility
- **WCAG 2.2 AA**:
  - Body ink `#F3F5F7` on `#0B0D10` (~17.8:1).
  - Muted ink `#95A0AF` on `#12161B` (~6.6:1).
  - Accent button `#071317` on `#22D3EE` (~11.5:1).
  - Visible `2px solid #22D3EE` `:focus-visible` outline with `2px` offset.
  - Interactive controls minimum `36px–44px` height (exceeding 24px target minimum).
  - Semantic HTML landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`), ARIA `aria-expanded` / `aria-controls` on accordion & mobile menu, `role="tablist"` / `aria-selected` on interactive console & billing toggle.
  - Color is never the sole indicator of status (paired with text labels & crisp icons).
- **Motion**:
  - Transitions strictly `150ms–240ms` ease-out on `transform`, `opacity`, `background-color`, `border-color`.
  - Respects `@media (prefers-reduced-motion: reduce)` globally.
- **Iconography**: Clean inline 1.5px stroke Lucide-style SVGs on a 20×20 / 24×24 grid.

## 7. Attribution
- Footer credit: `Concept & Build by Creative Realm Designs · Customizable Template`
- Fixed bottom-right pill: `Customizable Demo · Creative Realm Designs`

## 8. Slop Audit
- [x] No Inter/Roboto/Arial primary face (`Plus Jakarta Sans` + `JetBrains Mono`)
- [x] No purple/indigo/violet AI-slop palette (Graphite + Electric Cyan)
- [x] No gradient text or decorative glow blobs
- [x] No generic 3-equal-card feature section (4 asymmetric bento modules with real UI fragments)
- [x] `tabular-nums` on all prices, KPIs, and table numbers
- [x] Zero boilerplate strings in rendered UI (`LICENSE` preserved)
- [x] Full keyboard/focus/reduced-motion accessibility
- [x] Clean Next.js production build with zero external env keys required

## Changelog
- `2026-12-24`: Initial bespoke design system and Pulsegrid landing page implementation.
