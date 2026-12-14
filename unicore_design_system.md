---
name: "UniCore Design System"
description: "Enterprise academic ERP design system for UniCore with dual light/dark themes, crisp tabular typography, and restrained institutional authority."
---

# UniCore Design System

## Overview

UniCore is an AI-powered enterprise university management platform built for university leadership, administrative staff, faculty, students, and alumni. The visual language is **Corporate / Modern** with **Minimalist** discipline: crisp white and slate surfaces, thin structural borders, and high-contrast **Primary Navy** (`#142B4A`) and **Primary Blue** (`#2563EB`) accents that convey institutional trust and operational clarity.

The interface avoids decorative gradients, glassmorphism, and heavy drop shadows. Instead, hierarchy is driven by deliberate typographic scale, `1px` hairline borders, generous breathing room, and compact, scannable data tables. An **AI Accent** (`#7C3AED`) is reserved strictly for predictive analytics, automated scheduling, and retention intelligence cues.

## Colors

UniCore supports both **Light** (default) and **Dark** themes. Brand, status, and tonal tokens sit at the top level, while surface, text, border, and container roles adapt cleanly across `light:` and `dark:` groups.

- **Primary Navy (`#142B4A`) & Secondary Navy (`#1D3557`):** Institutional anchor used for sidebar branding, executive headers, and high-authority navigation.
- **Primary Blue (`#2563EB`) & Light Blue (`#60A5FA`):** Interactive primary actions, active navigation states, focus rings, and chart series.
- **AI Accent (`#7C3AED`):** Reserved for AI-powered insights, retention risk predictions, and smart recommendations.
- **Semantic Status:** Success (`#16A34A`), Warning (`#D97706`), and Danger (`#DC2626`) paired with soft tonal containers for accessible status badges.

```yaml
colors:
  primary-navy: "#142B4A"
  secondary-navy: "#1D3557"
  primary-blue: "#2563EB"
  light-blue: "#60A5FA"
  ai-accent: "#7C3AED"
  success: "#16A34A"
  warning: "#D97706"
  danger: "#DC2626"
  light:
    primary: "#2563EB"
    on-primary: "#FFFFFF"
    primary-container: "#EEF0FF"
    on-primary-container: "#002A78"
    secondary: "#142B4A"
    on-secondary: "#FFFFFF"
    secondary-container: "#EBF1FF"
    on-secondary-container: "#142B4A"
    background: "#F8FAFC"
    surface: "#FFFFFF"
    surface-elevated: "#F8FAFC"
    on-surface: "#0F172A"
    on-surface-secondary: "#64748B"
    border: "#E2E8F0"
    ai-container: "#F7EDFF"
    on-ai-container: "#3F008E"
    success-container: "#DCFCE7"
    on-success-container: "#003914"
    warning-container: "#FFEDE3"
    on-warning-container: "#4D2600"
    danger-container: "#FFEDEA"
    on-danger-container: "#690005"
  dark:
    primary: "#60A5FA"
    on-primary: "#00174B"
    primary-container: "#002A78"
    on-primary-container: "#DBE1FF"
    secondary: "#1D3557"
    on-secondary: "#F1F5F9"
    secondary-container: "#1E293B"
    on-secondary-container: "#D5E3FF"
    background: "#0B1220"
    surface: "#111C2E"
    surface-elevated: "#1E293B"
    on-surface: "#F1F5F9"
    on-surface-secondary: "#94A3B8"
    border: "#334155"
    ai-container: "#25005A"
    on-ai-container: "#EADDFF"
    success-container: "#003914"
    on-success-container: "#7FFC97"
    warning-container: "#4D2600"
    on-warning-container: "#FFDCC3"
    danger-container: "#690005"
    on-danger-container: "#FFDAD6"
```

## Typography

**Inter** is used exclusively throughout UniCore for both display headings and dense operational tables. Tabular numerals (`font-variant-numeric: tabular-nums`) are applied to all metrics, student counts, GPAs, budgets, and table columns so numbers align vertically across rows.

Icons: Lucide

```yaml
typography:
  headline-lg:
    fontFamily: "Inter"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.5px
  headline-lg-mobile:
    fontFamily: "Inter"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Inter"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.25px
  headline-sm:
    fontFamily: "Inter"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.15px
  title-lg:
    fontFamily: "Inter"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: -0.1px
  title-md:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  title-sm:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Inter"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  body-md:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Inter"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.3px
  table-header:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.2px
  table-cell:
    fontFamily: "Inter"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0px
```

## Layout & Spacing

UniCore uses a **desktop-first responsive application shell** built on a 4px/8px spacing scale:

- **Collapsible Sidebar:** `260px` expanded on desktop (`>= 1024px`) and `76px` collapsed (icon-only rail with tooltips). On mobile and tablet (`< 1024px`), it transitions into an off-canvas navigation drawer.
- **Top Navigation Bar:** Fixed `68px` height containing global search, academic term selector, AI assistant trigger, theme toggle (Light/Dark), notifications, and user profile menu.
- **Page Header & Breadcrumbs:** Every view starts with a structured breadcrumb trail, clear page title (`headline-md`), concise subtitle, and right-aligned primary/secondary actions.
- **Content Grid:** 12-column fluid grid inside the main workspace with `24px` page margins on desktop (`16px` on mobile) and `20px–24px` gutters between cards.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 40px
  page-margin: 24px
  sidebar-expanded: 260px
  sidebar-collapsed: 76px
  topbar-height: 68px
```

## Elevation & Depth

Hierarchy is achieved through **surface contrast and thin `1px` borders** (`#E2E8F0` in light mode, `#334155` in dark mode) rather than heavy shadows:

- **Base Canvas:** `#F8FAFC` (light) / `#0B1220` (dark).
- **Primary Cards & Tables:** `#FFFFFF` (light) / `#111C2E` (dark) with a `1px` border and a subtle `0 1px 2px rgba(15, 23, 42, 0.04)` hairline shadow in light mode.
- **Elevated Popovers, Dropdowns & Drawers:** `#FFFFFF` (light) / `#1E293B` (dark) with a `1px` border and restrained `0 8px 24px -4px rgba(15, 23, 42, 0.08)` shadow.
- **No Glassmorphism or Gradients:** All surfaces remain opaque and crisp to preserve readability in data-dense academic tables.

## Shapes

Corners are consistent and restrained across all enterprise controls:

- **Cards, Panels & Modals:** `10px–12px` (`md` / `lg`)
- **Buttons, Inputs & Selects:** `8px` (`DEFAULT`)
- **Status Badges & Table Chips:** `6px` (`sm`)
- **Avatars & Status Indicators:** `9999px` (`full`)

```yaml
rounded:
  sm: 6px
  DEFAULT: 8px
  md: 10px
  lg: 12px
  xl: 16px
  full: 9999px
```

## Motion & Micro-interaction

Motion is crisp, minimal, and functional. Interactive states (button hover, row highlight, focus ring) respond in `100ms`, while sidebar collapse/expand and drawer transitions complete in `200ms`. No decorative, looping, or attention-grabbing animations are permitted, and all transitions respect `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 100ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of Voice:** Authoritative, clear, and institutional—concise academic and operational language without marketing fluff or casual slang.
- **Capitalisation:** Sentence case for page headings, section titles, form labels, and table headers; title case only for proper university entities (e.g., *School of Engineering*, *Fall 2026*).
- **Button & Action Labels:** Specific verb-noun pairs naming the outcome (e.g., *Export Report*, *Review Applications*, *Generate AI Forecast*) rather than generic *Submit* or *OK*.
- **Numbers & Dates:** Tabular numerals for all counts, percentages, GPAs (`3.84`), and currency (`$4.2M`). Dates follow `MMM D, YYYY` (e.g., *Dec 10, 2026*).
- **Empty & Error States:** Explain what is missing and offer one clear next action (e.g., *"No enrollment records match this filter. Clear filters to view all departments."*).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Table** → `@components/table.html` — `table-standard`, `table-interactive`, `table-selectable`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
