---
name: Warm Nile Bazaar
colors:
  surface: '#fff8f5'
  surface-dim: '#f1d4c5'
  surface-bright: '#fff8f5'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#fff1ea'
  surface-container: '#ffeadf'
  surface-container-high: '#ffe3d4'
  surface-container-highest: '#faddcd'
  on-surface: '#27180f'
  on-surface-variant: '#574235'
  inverse-surface: '#3e2d23'
  inverse-on-surface: '#ffede5'
  outline: '#8b7263'
  outline-variant: '#dec1af'
  surface-tint: '#964900'
  primary: '#964900'
  on-primary: '#ffffff'
  primary-container: '#f57c00'
  on-primary-container: '#572800'
  inverse-primary: '#ffb786'
  secondary: '#a83900'
  on-secondary: '#ffffff'
  secondary-container: '#fc6018'
  on-secondary-container: '#531800'
  tertiary: '#1b6d24'
  on-tertiary: '#ffffff'
  tertiary-container: '#5faf5d'
  on-tertiary-container: '#003f0b'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdcc6'
  primary-fixed-dim: '#ffb786'
  on-primary-fixed: '#311300'
  on-primary-fixed-variant: '#723600'
  secondary-fixed: '#ffdbcf'
  secondary-fixed-dim: '#ffb59a'
  on-secondary-fixed: '#380d00'
  on-secondary-fixed-variant: '#802a00'
  tertiary-fixed: '#a3f69c'
  tertiary-fixed-dim: '#88d982'
  on-tertiary-fixed: '#002204'
  on-tertiary-fixed-variant: '#005312'
  background: '#fff8f5'
  on-background: '#27180f'
  surface-variant: '#faddcd'
typography:
  display-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 44px
    fontWeight: '800'
    lineHeight: 54px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '800'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-xl:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-xl-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 26px
    fontWeight: '700'
    lineHeight: 34px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
  headline-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  title-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '600'
    lineHeight: 24px
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 26px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 22px
  body-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 18px
  label-lg:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
  label-sm:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '700'
    lineHeight: 14px
    letterSpacing: 0.02em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1rem
  gutter-desktop: 1.5rem
  margin: 1rem
  margin-tablet: 2rem
  margin-desktop: 3rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2rem
---

## Brand & Style

The design system embodies the warmth, richness, and vibrancy of Egyptian commercial culture translated into a sleek, high-performing fashion marketplace. It balances traditional merchant hospitality with modern digital clarity, creating an immersive shopping experience that feels unmistakably authentic, sunlit, and trustworthy.

### Target Audience & Emotional Intent
- **Audience:** Contemporary Egyptian shoppers seeking curated local couture, everyday fashion, artisan textiles, and authentic regional brands.
- **Atmosphere:** Sun-drenched, hospitable, polished, and bustling with activity. It avoids cold corporate sterility and eliminates dark, moody minimalism entirely.
- **Design Philosophy:** Tactile warmth meets retail density. Every layout relies on high-information density, luminous sunlit hues (warm cream, raw sand, terracotta, and amber), gentle layered surfaces, and bidirectional fluid support built from the ground up for Arabic (RTL) alongside English metrics.

## Colors

The palette is strictly luminous, sunlit, and light-mode only. It draws directly from Egyptian limestone, terracotta pottery, desert sands, and Nile valley sunrises. Dark themes or black backdrops are strictly prohibited.

### Palette Architecture
- **Primary Accent (`#F57C00`):** Energetic Egyptian orange, paired in linear gradients with `#FF9A3D` (135deg) for primary conversion drivers and hero actions.
- **Secondary Accent (`#E65100`):** Rich amber gold and burned sienna undertone used for active indicators, pressed states, and price accents.
- **Tertiary Accent (`#2E7D32`):** Nile delta emerald green, reserved strictly for trust badges, "Free Shipping" tags, stock guarantees, and verified merchant indicators.
- **Text & Contrast:** 
  - Primary text: `#3B2A20` (deep Nile mud brown) ensuring optimal legibility while remaining softer and warmer than harsh carbon black.
  - Secondary text: `#6D5D53` and `#795548` for product metadata, SKUs, and breadcrumbs.
- **Backgrounds & Tonal Canvas:**
  - Base canvas: `#FFF6EA` (warm cream)
  - Card & content surface: `#FFFFFF` (pure white for crisp separation)
  - Elevated sections & filters: `#F3E7D8` (sand)
  - Highlight callouts: `#FFF1E0` (soft orange sun tint)
  - Footer & mega-menus: `#F3EDE4` (rich desert linen)
- **Borders & Dividers:** Subtle 1px warm borders in `#EEDBC5` or `#F3E7D8` define structure without visual clutter.

## Typography

The typography system pairs geometric warmth with precise tabular capability. 

### Font Stack & Bilingual Rules
- **Arabic Context:** While English fallback tokens utilize Plus Jakarta Sans and Inter, production implementation maps directly to **Cairo** for all Arabic headlines, product descriptions, and navigational elements due to its open counters, balanced horizontal rhythm, and warm modern Arabic geometry.
- **Latin & Metrics:** **Inter** handles all tabular numerals, EGP currency denominators, dimension metrics, and international tracking codes.
- **RTL Baseline Alignment:** Cairo possesses taller ascenders and lower descenders than Latin standard fonts. Line-height tokens include generous vertical padding (`1.4` to `1.6` multiplier) to prevent text clipping across diacritics and calligraphic swashes.

## Layout & Spacing

The layout is built around a structured, dense, responsive 12-column grid designed for rich retail merchandising.

### Form Factors & Adaptation
- **Mobile (< 768px):** 4-column layout, 16px page margins, 12px column gutters. Product listings utilize a 2-column compact grid allowing maximum above-the-fold catalog browsing.
- **Tablet (768px – 1024px):** 8-column layout, 24px margins, 16px gutters. Category navigation switches into a sticky horizontal scroll pill rail.
- **Desktop (> 1024px):** 12-column layout capped at 1320px max content width. 48px canvas margins, 24px gutters. Supports persistent side-rail filtering (3 columns) and fluid product showcases (9 columns).

### RTL Geometry
Spacing properties must strictly map to logical properties:
- Use `margin-inline-start` and `margin-inline-end` rather than left/right.
- Paddings for icons inside input fields, dropdown carets, and buttons automatically swap positions in Arabic mode.

## Elevation & Depth

Visual hierarchy does not rely on sterile gray dropshadows. Depth is articulated through warm ambient glows and tonal surface layering inspired by Egyptian light.

### Elevation Tiers
- **Tier 0 (Base Canvas):** Flat `#FFF6EA` (Warm Cream).
- **Tier 1 (Surface Cards & Grids):** Flat `#FFFFFF` outlined with a crisp 1px border in `#EEDBC5`.
- **Tier 2 (Hovered Cards & Dropdowns):** `#FFFFFF` paired with an ambient sun-tinted shadow: `0 8px 24px -4px rgba(109, 93, 83, 0.08), 0 2px 6px -1px rgba(245, 124, 0, 0.04)`.
- **Tier 3 (Floating Bars, Drawers & Modals):** `#FFFFFF` with `0 16px 36px -6px rgba(59, 42, 32, 0.14)`.
- **Tier 4 (Sticky Checkout Bar / Quick Buy):** Full blur `backdrop-filter: blur(12px)` over `rgba(255, 246, 234, 0.92)` with an upper 1px border in `#EEDBC5`.

## Shapes

The interface blends structural retail precision with inviting, friendly ergonomics.

### Curvature Tokens
- **Standard UI Elements (`12px` / `rounded-lg`):** Product cards, input containers, banners, promotional tiles, bottom sheets, and modal frames.
- **Micro Elements (`6px` to `8px`):** Checkboxes, size selector swatches, tooltips, and stepper counters.
- **Full Pill (`9999px`):** Primary Call-to-Action buttons (e.g., "أضف إلى السلة" / "Add to Cart"), promotional badges ("شحن مجاني" / "Free Shipping"), and category filter chips.

## Components

### Buttons
- **Primary CTA:** Pill-shaped, gradient fill from `#F57C00` to `#FF9A3D` at 135deg, text in `#FFFFFF`, font weight 700. Pressed state dims to `#E65100`. Features subtle ambient drop shadow: `0 4px 14px rgba(245, 124, 0, 0.28)`.
- **Secondary Action:** Pill-shaped, transparent background, 1.5px solid `#F57C00`, text in `#E65100`. Hover brings a wash of `#FFF1E0`.
- **Tertiary / Ghost:** Borderless, deep Egyptian brown `#3B2A20`, hover state fills with `#F3E7D8`.

### Chips & Filter Tags
- **Default:** Full pill shape, background `#FFFFFF`, 1px border in `#EEDBC5`, text in `#6D5D53`.
- **Selected:** Background `#FFF1E0`, 1.5px border in `#F57C00`, text in `#E65100` with an amber checkmark indicator on the logical inner side.

### Product Cards
- **Structure:** Surface `#FFFFFF`, border 1px `#EEDBC5`, standard radius 12px.
- **Image Aspect:** 3:4 portrait ratio with subtle overflow containment and soft sand backdrop `#F3E7D8` for lazy-loaded assets.
- **Content Flow:** 
  1. Upper corner: Free shipping badge (Emerald `#2E7D32` pill with white text) and heart icon button (circular, white wash with `#3B2A20` glyph).
  2. Brand / Atelier name: Label-sm in `#6D5D53`.
  3. Product title: Title-md in `#3B2A20`, clamped to 2 lines.
  4. Pricing row: Current price in bold `#E65100`, original price struck-through in `#6D5D53`, currency formatted cleanly with Inter numerals and Arabic acronyms (ج.م).

### Input Fields & Controls
- **Text Inputs:** Height 48px, background `#FFFFFF`, border 1px `#EEDBC5`, radius 12px, text `#3B2A20`, placeholder `#6D5D53` at 60% opacity. Focus state shifts border to 1.5px `#F57C00` with 0 0 0 3px `#FFF1E0`.
- **Checkboxes & Radios:** 20px boxes, active state filled with `#F57C00` and crisp white checkmark; inactive state has 1.5px border in `#EEDBC5` on `#FFFFFF` ground.

### Badges & Micro-Banners
- **Free Shipping ("شحن مجاني"):** Emerald `#2E7D32` background, pure white text, 9999px pill, 4px horizontal padding, 2px vertical.
- **Discount Tags ("خصم ٢٠٪"):** Sunburst tint `#FFF1E0`, text `#E65100`, 9999px pill.
- **Artisan / Handcrafted ("صناعة يدوية"):** Sand `#F3E7D8` pill, text `#3B2A20`.