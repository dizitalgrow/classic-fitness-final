# Classic Fitness — Design System

## 1. Visual Identity

Classic Fitness is an **image-free, animation-driven minimalist dark fitness brand** in HSR Layout, Bengaluru. Every visual section is powered by interactive SVG, CSS, and Motion systems rather than stock photography.

**Core Principles:**
1. **Dark-Dominant Foundation:** Pure Dark (`#101310`) and Deep Charcoal (`#1B211B`) establish calm athletic authority; Pure White (`#FFFFFF`) provides crisp typographic contrast and selected high-contrast editorial bands; Electric Lime (`#B8F34A`) is reserved selectively for CTAs, active indicators, key numbers, and motion cues.
2. **Strict Image-Free Storytelling:** Zero photographs, zero stock images, zero decorative gradients or glow effects.
3. **Truthful & Accessible:** Simulated floor telemetry and progression curves are explicitly labeled **Illustrative**, all business facts and fees match verified records, and `prefers-reduced-motion` is respected globally.

---

## 2. Core Color Palette

| Color | HEX | Token | Usage |
|---|---|---|---|
| **Pure Dark** | `#101310` | `--surface-dark` | Main backgrounds, navigation, footer, primary ink on white |
| **Pure White** | `#FFFFFF` | `--surface-light` | Main text on dark and selected contrasting light sections |
| **Electric Lime** | `#B8F34A` | `--accent` | CTAs, active states, key numbers, and motion highlights |
| **Deep Charcoal** | `#1B211B` | `--surface-dark-elevated` | Cards, instrument stages, and secondary dark surfaces |
| **Muted Silver** | `#A6ADA3` | `--steel` | Secondary text on dark and hairline borders |

---

## 3. Typography & Motion

- **Display (`--font-display`):** `Syne` (600, 700, 800) — bold, wide studio display typography.
- **Body (`--font-body`):** `Plus Jakarta Sans` (400–700) with `tabular-nums` for fees, timers, and schedules.
- **Line-Height Scale (Centralized Tokens in `app/globals.css`):**
  - `--lh-hero`: `1.18` (Large hero headings)
  - `--lh-display`: `1.24` (Section & kinetic headings)
  - `--lh-subheading`: `1.36` (Subheadings & card titles)
  - `--lh-body`: `1.8` (Body paragraphs)
  - `--lh-small`: `1.62` (Small descriptions, footnotes & footer links)
  - `--lh-ui`: `1.4` (Navigation, pills & buttons)
- **Motion:** Centralized curves in `components/motion/tokens.ts`, `<MotionConfig reducedMotion="user">`, and `@media (prefers-reduced-motion: reduce)` fallbacks.
