---
name: "WhoAmI — Architectural Digital Studio"
description: "Warm minimalist, glass-layered editorial design system for WhoAmI, balancing technological precision with architectural warmth."
---

## Overview

WhoAmI is an international software development and digital technology studio (40% technological, 35% creative, 25% corporate). The design system pairs **Warm Minimalism** with **Architectural Glassmorphism**—evoking an established, intelligent, and tactile digital environment rather than a conventional agency site.

Warm sand and beige form the exterior canvas, framing large translucent soft-ivory architectural panels, deep graphite typography, and selective accents of muted violet and electric blue. Generous negative space, editorial serif headlines, and crisp technical metadata establish authority, clarity, and craft.

## Colors

The palette anchors on a warm sand exterior (`surface-container-highest` / `warm-sand`) and soft ivory primary surfaces (`surface` / `surface-container-lowest`), contrasted with deep graphite (`primary` / `on-surface`) for editorial authority. Muted violet (`secondary`) and electric blue (`electric-blue` / `tertiary-50`) appear sparingly as selective technological accents.

- **Primary:** Deep graphite and charcoal for primary actions, headlines, and high-contrast structural anchors.
- **Secondary (Muted Violet):** Selective creative-tech accent for interactive highlights, active states, and subtle depth cues.
- **Electric Blue (Tertiary Accent):** Precision technological accent for live status indicators, data visualizations, and code highlights.
- **Warm Sand & Soft Ivory:** Tactile neutral grounds that replace sterile white and dark-mode clichés with editorial warmth.

```yaml
colors:
  warm-sand: "#E9E1D5"
  muted-violet: "#6451A4"
  electric-blue: "#346EF6"
  subtle-silver: "#C9C5CB"
  success: "#1B7A4A"
  warning: "#B45309"
  light:
    primary: "#06050A"
    on-primary: "#FFFFFF"
    primary-container: "#1F1E24"
    on-primary-container: "#E5E1E9"
    secondary: "#6451A4"
    on-secondary: "#FFFFFF"
    secondary-container: "#E7DEFF"
    on-secondary-container: "#352073"
    tertiary: "#003EA8"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#DBE1FF"
    on-tertiary-container: "#00174B"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#F5EDE1"
    on-background: "#1E1B14"
    surface: "#FFF8F1"
    surface-dim: "#E1D9CD"
    surface-bright: "#FFF8F1"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#FBF2E6"
    surface-container: "#F5EDE1"
    surface-container-high: "#EFE7DB"
    surface-container-highest: "#E9E1D5"
    on-surface: "#1E1B14"
    surface-variant: "#E5E1E7"
    on-surface-variant: "#48464B"
    outline: "#78767B"
    outline-variant: "#C9C5CB"
    inverse-surface: "#1F1E24"
    inverse-on-surface: "#F8F0E3"
    inverse-primary: "#C9C5CD"
    shadow: "#000000"
    scrim: "#000000"
  dark:
    primary: "#C9C5CD"
    on-primary: "#1C1B21"
    primary-container: "#313036"
    on-primary-container: "#E5E1E9"
    secondary: "#CDBDFF"
    on-secondary: "#352073"
    secondary-container: "#4C388B"
    on-secondary-container: "#E7DEFF"
    tertiary: "#B4C5FF"
    on-tertiary: "#002A78"
    tertiary-container: "#003EA8"
    on-tertiary-container: "#DBE1FF"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#16130C"
    on-background: "#E9E1D5"
    surface: "#1C1B21"
    surface-dim: "#16130C"
    surface-bright: "#3D3930"
    surface-container-lowest: "#110E07"
    surface-container-low: "#1E1B14"
    surface-container: "#231F18"
    surface-container-high: "#2D2A22"
    surface-container-highest: "#38342C"
    on-surface: "#E9E1D5"
    surface-variant: "#48464B"
    on-surface-variant: "#C9C5CB"
    outline: "#929095"
    outline-variant: "#48464B"
    inverse-surface: "#E9E1D5"
    inverse-on-surface: "#1E1B14"
    inverse-primary: "#5F5D64"
    shadow: "#000000"
    scrim: "#000000"
```

## Typography

A three-role editorial and technical typography system. **Gelasio** brings literary, architectural gravitas to large display and section headlines; **Lato** provides crisp, humanist legibility for UI copy and long-form reading; **Source Code Pro** anchors code fragments, system metrics, and technical index labels.

```yaml
typography:
  display-lg:
    fontFamily: "Gelasio"
    fontSize: 64px
    fontWeight: 600
    lineHeight: 70px
    letterSpacing: -1.5px
  display-lg-mobile:
    fontFamily: "Gelasio"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 38px
    letterSpacing: -0.75px
  display-md:
    fontFamily: "Gelasio"
    fontSize: 48px
    fontWeight: 600
    lineHeight: 54px
    letterSpacing: -1px
  display-md-mobile:
    fontFamily: "Gelasio"
    fontSize: 30px
    fontWeight: 600
    lineHeight: 36px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Gelasio"
    fontSize: 36px
    fontWeight: 500
    lineHeight: 44px
    letterSpacing: -0.5px
  headline-lg-mobile:
    fontFamily: "Gelasio"
    fontSize: 26px
    fontWeight: 500
    lineHeight: 32px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Gelasio"
    fontSize: 28px
    fontWeight: 500
    lineHeight: 34px
    letterSpacing: -0.25px
  title-lg:
    fontFamily: "Lato"
    fontSize: 22px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: -0.1px
  title-md:
    fontFamily: "Lato"
    fontSize: 18px
    fontWeight: 700
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Lato"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Lato"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Lato"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Lato"
    fontSize: 14px
    fontWeight: 700
    lineHeight: 20px
    letterSpacing: 0.2px
  label-md:
    fontFamily: "Lato"
    fontSize: 12px
    fontWeight: 700
    lineHeight: 16px
    letterSpacing: 0.4px
  label-sm:
    fontFamily: "Lato"
    fontSize: 11px
    fontWeight: 700
    lineHeight: 16px
    letterSpacing: 0.5px
  mono-md:
    fontFamily: "Source Code Pro"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
  mono-sm:
    fontFamily: "Source Code Pro"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.3px
```

## Layout & Spacing

The layout uses an **Architectural Container Grid** on desktop (`max-w-[1360px]` centered inside a warm-sand exterior frame with generous outer margins) and a **Fluid Single-Column Grid** on mobile. Sections alternate between asymmetric 12-column editorial splits and spacious architectural panels, preserving 30–40% negative space. A strict 4px/8px rhythm governs all spacing.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  gutter-2xl: 48px
  section: 80px
  section-lg: 112px
  page-margin: 32px
```

## Elevation & Depth

Depth is achieved through **Tonal Layering** and **Refined Glassmorphism** rather than heavy drop shadows:
- The exterior canvas sits on `surface-container-highest` (warm sand).
- Primary architectural panels float above in `surface` or `surface-container-lowest` with `backdrop-blur-md` and delicate `1px` `outline-variant/60` borders.
- Floating UI previews and navigation pills use soft, diffused ambient shadows tinted with deep charcoal (`shadow-lg` at very low opacity) and subtle top-edge specular highlights.
- Never stack more than two nested card levels.

## Shapes

Rounded architectural panels define the physical feel of the interface. Outer containers and showcase frames use generous `xl` (`24px`) and `2xl` (`32px`) radii; interactive cards use `lg` (`16px`); buttons and floating navigation pills use `full` (`9999px`) for tactile, magnetic polish; code/data modules use `md` (`12px`).

```yaml
rounded:
  sm: 6px
  DEFAULT: 12px
  md: 12px
  lg: 16px
  xl: 24px
  2xl: 32px
  full: 9999px
```

## Motion & Micro-interaction

Motion is fluid, architectural, and intentional. Micro-interactions (button hovers, magnetic lifts, link underlines) respond within `180ms` with a crisp ease-out curve. Larger architectural panel reveals and floating 3D parallax transitions settle over `450ms` with a decelerating cubic-bezier curve. All animations respect `prefers-reduced-motion` and animate only `transform`, `opacity`, and `color`.

```yaml
motion:
  state-change:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-enter:
    duration: 450ms
    delay: 0ms
    timingFunction: cubic-bezier(0.16, 1, 0.3, 1)
  surface-exit:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Language:** Spanish (primary) across all navigation, headings, body copy, and interactive controls.
- **Tone of voice:** Intelligent, confident, architectural, and direct. Speaks like an established international technology studio—never breathless agency hype or buzzwords ("revolucionario", "disruptivo").
- **Capitalisation:** Sentence case for headlines, navigation, and buttons ("Transformamos ideas en experiencias digitales.", "Hablemos de tu proyecto").
- **Action labels:** Specific verb phrases ("Explorar proyectos", "Hablemos de tu proyecto", "Ver caso de estudio")—never generic "Enviar" or "Más info".
- **Integrity:** Never invent client metrics, fake testimonials, or unverified performance claims.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
