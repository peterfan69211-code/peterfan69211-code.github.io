---
name: Atmospheric Precision
colors:
  surface: '#f9f9ff'
  surface-dim: '#d3daea'
  surface-bright: '#f9f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f0f3ff'
  surface-container: '#e7eefe'
  surface-container-high: '#e2e8f8'
  surface-container-highest: '#dce2f3'
  on-surface: '#151c27'
  on-surface-variant: '#404751'
  inverse-surface: '#2a313d'
  inverse-on-surface: '#ebf1ff'
  outline: '#707882'
  outline-variant: '#c0c7d2'
  surface-tint: '#00629e'
  primary: '#00629e'
  on-primary: '#ffffff'
  primary-container: '#60b4ff'
  on-primary-container: '#004570'
  inverse-primary: '#99cbff'
  secondary: '#5d5c74'
  on-secondary: '#ffffff'
  secondary-container: '#e2e0fc'
  on-secondary-container: '#63627a'
  tertiary: '#5d5e60'
  on-tertiary: '#ffffff'
  tertiary-container: '#adaeb0'
  on-tertiary-container: '#404244'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#cfe5ff'
  primary-fixed-dim: '#99cbff'
  on-primary-fixed: '#001d34'
  on-primary-fixed-variant: '#004a78'
  secondary-fixed: '#e2e0fc'
  secondary-fixed-dim: '#c6c4df'
  on-secondary-fixed: '#1a1a2e'
  on-secondary-fixed-variant: '#45455b'
  tertiary-fixed: '#e2e2e4'
  tertiary-fixed-dim: '#c6c6c8'
  on-tertiary-fixed: '#1a1c1d'
  on-tertiary-fixed-variant: '#454749'
  background: '#f9f9ff'
  on-background: '#151c27'
  surface-variant: '#dce2f3'
typography:
  display-lg:
    fontFamily: Space Grotesk
    fontSize: 72px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: 0.1em
  display-lg-mobile:
    fontFamily: Space Grotesk
    fontSize: 40px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: 0.08em
  headline-md:
    fontFamily: Space Grotesk
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.3'
    letterSpacing: 0.05em
  body-lg:
    fontFamily: Geist
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: -0.01em
  body-md:
    fontFamily: Geist
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-mono:
    fontFamily: JetBrains Mono
    fontSize: 13px
    fontWeight: '500'
    lineHeight: '1.0'
    letterSpacing: 0.02em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1280px
  gutter: 24px
  margin-mobile: 20px
  section-gap: 160px
---

## Brand & Style

The design system is engineered for a high-end developer portfolio that balances technical rigor with an approachable, airy aesthetic. The brand personality is **precise, visionary, and calm**. It avoids the aggressive "hacker" tropes of dark-mode portfolios, instead opting for a "light-mode futuristic" aesthetic that feels like a high-end laboratory or a clean-room interface.

The style is a hybrid of **Minimalism** and **Glassmorphism**, utilizing extreme whitespace and thin structural lines to define boundaries rather than heavy shadows. The emotional response should be one of clarity and quiet confidence, positioning the developer as an architect of clean, scalable systems.

## Colors

The palette is anchored by an off-white foundation that reduces eye strain while maintaining a pristine feel. 

- **Foundation:** `#F5F5F7` serves as the primary canvas.
- **Accents:** `#60B4FF` (Soft Sky-Blue) is used sparingly for interactive elements and "active" states. It should be accompanied by subtle `box-shadow` glows rather than hard borders.
- **Typography:** Primary information uses `#1A1A2E` (Dark Charcoal) for maximum legibility. Secondary data and metadata use `#6B7280` (Medium Gray).
- **Glass:** Transparent whites (`rgba(255, 255, 255, 0.4)`) are used for elevated surfaces to create the frosted effect over the background.

## Typography

This design system employs a high-contrast typographic hierarchy. 

**Headlines** use **Space Grotesk** in All-Caps. The wide letter-spacing is non-negotiable for the "futuristic" feel. This font provides the geometric structure necessary for a developer's brand.

**Body Text** utilizes **Geist**, a typeface optimized for technical reading and clarity. Its low-contrast, minimal apertures complement the geometric headlines without competing for attention.

**Technical Labels** and code snippets use **JetBrains Mono**. This should be used for tags, dates, and small metadata categories to reinforce the developer-centric nature of the product.

## Layout & Spacing

The layout follows a **Fixed Grid** model on desktop, centered within the viewport. 

- **The 12-Column Framework:** Content should be aligned to a 12-column grid with 24px gutters. Use "Off-center" placements (e.g., content spanning columns 3-10) to create a more sophisticated, editorial feel.
- **Section Gaps:** Use aggressive vertical spacing (`160px`+) between major portfolio sections to allow the design to "breathe."
- **Thin Rules:** Use 1px borders (`#1A1A2E` at 10% opacity) to separate header/footer or to define grid boundaries, mimicking technical blueprints.
- **Mobile Adaptivity:** On mobile, move to a single column with 20px margins. Reduce display type size but maintain the wide letter-spacing.

## Elevation & Depth

Depth is achieved through **Glassmorphism** and **Tonal Layering** rather than traditional shadows.

1.  **Level 0 (Base):** The `#F5F5F7` background.
2.  **Level 1 (Cards/Navigation):** Semi-transparent white surfaces (`rgba(255, 255, 255, 0.6)`) with a `backdrop-filter: blur(12px)`.
3.  **Level 2 (Active/Hover):** A very soft, 32px spread shadow using the primary accent color at 10% opacity (`rgba(96, 180, 255, 0.1)`) to create a "glow" effect.

Avoid dark shadows entirely. Boundaries should feel like light interacting with glass and air.

## Shapes

The design system uses a **Soft** shape language. While the typography is geometric and sharp, the containers use a `0.25rem` (4px) radius to prevent the UI from feeling too hostile or "Brutalist." 

- **Interactive Elements:** Buttons and inputs should use a consistent 4px radius.
- **Decorative Elements:** Use perfectly circular "glow" orbs in the background, but keep structural containers rectangular with the small 4px corner.

## Components

### Buttons
- **Primary:** Outline style. 1px border of `#1A1A2E`. On hover, the background fills with a subtle `#60B4FF` glow and text remains `#1A1A2E`.
- **Ghost:** No border. All-caps `label-mono` typography.

### Cards (Project Cards)
- Background: Frosted glass (`blur(12px)`).
- Border: 1px solid `rgba(26, 26, 46, 0.05)`.
- Content: Large project title in Space Grotesk, followed by a list of technical tags in JetBrains Mono.
- Placeholder: Instead of photos, use SVG geometric patterns or "Wireframe" line art in the primary accent color.

### Input Fields
- Underline-only style or very light 1px border. 
- Focus state: The bottom border transitions to `#60B4FF` with a subtle external glow.

### Chips/Tags
- Small, uppercase, monospaced text. 
- Background: `#F5F5F7` (slightly darker than base) or a very thin outline. No heavy fills.

### Navigation
- Sticky glass bar at the top. 
- Links are all-caps with a 1px underline that appears on hover/active states.