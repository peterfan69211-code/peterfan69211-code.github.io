# Stitch Prototype Prompt — Personal Website

## Project Overview

A personal developer portfolio website for showcasing projects and providing
contact information. The target audience is recruiters, collaborators, and
peers in the tech community. The design should evoke a **futuristic minimal**
aesthetic — clean, precise, and forward-looking — similar to Vercel or Linear,
but warmer and lighter in tone.

---

## Design System

### Color Palette
- **Primary background**: Off-white / light gray (#F5F5F7), light tones dominant
- **Accent color**: Light blue (#60B4FF or similar soft sky-blue)
- **Text primary**: Dark charcoal (#1A1A2E)
- **Text secondary**: Medium gray (#6B7280)
- **Text effect**: Dark gray with subtle blue shadow and gradient overlay on
  headings
- **Border / divider**: Very light gray (#E5E7EB)
- **Highlight**: Thin light-blue glowing line or border on hover states

### Typography
- **Hero heading**: Large, bold, geometric sans-serif (e.g., Space Grotesk or
  Inter), ALL CAPS, wide letter-spacing
- **Body**: Clean sans-serif, 16–18px, comfortable line height
- **Navigation**: Small caps or light-weight sans-serif

### Visual Style Keywords
`Futuristic Minimal` · `Light Mode` · `Geometric` · `Tech Portfolio` ·
`Space-inspired` · `Precision layout` · `Thin lines` · `Blue accent glow`

### Interaction Notes (for reference, annotate in prototype)
- Page transitions: fade in / fade out
- No scroll-triggered animations
- Mouse cursor effect: subtle dark gray dot trail
- Page loading: wave-shaped progress bar at top of viewport

---

## Page 1 — Home (`/`)

**Goal**: First impression. Communicate identity and invite action.

**Layout**:
- Full viewport height hero section, vertically and horizontally centered
- Navigation bar: fixed, top-right corner, horizontal list
  - Nav items: `Home` · `About` · `Contact` · `Works`
  - Style: small, lightweight text links with a subtle active underline
  - Background: transparent or frosted glass, no heavy background
- **Hero headline** (center of page):
  ```
  LET'S CODING
  IN THE FUTURE
  ```
  Two lines, ALL CAPS, large bold geometric font (≥72px), dark charcoal with
  a subtle blue gradient or shadow on letters
- Below headline: a single CTA button — `Contact Me`
  - Style: outlined or ghost button, light blue border, rounded corners,
    smooth hover fill

**No images or illustrations on this page.**

---

## Page 2 — About (`/about`)

**Goal**: Personal introduction, background, and skills.

**Layout**: Free design — use a two-column or centered single-column layout.
Suggested sections:
- Short bio paragraph
- Skills / tech stack tags or icon list
- Timeline or card-based experience section

**No profile photo or human image.** Use placeholder initials avatar or
abstract geometric shape as avatar substitute.

---

## Page 3 — Contact (`/contact`)

**Goal**: Provide ways to reach out.

**Layout**:
- Centered card or section
- **Avatar placeholder**: circular shape, no real photo — use a geometric
  pattern or initials monogram block
- Contact method list (icon + label + value/link):
  - WeChat (icon + "WeChat ID: xxxxx")
  - GitHub (icon + "github.com/username")
  - Xiaohongshu / RedNote (icon + "@ username")
- Minimal, airy spacing between items

---

## Page 4 — Works (`/works`)

**Goal**: Showcase selected projects.

**Layout**: Free design — suggest a bento grid or card grid.
- Project cards with: title, short description, tech stack tags
- Subtle hover effect (lift shadow or border glow in light blue)
- **No project screenshots or images in cards** — use solid color blocks or
  gradient placeholders only

---

## Generation Instructions for Stitch

1. Generate all 4 pages as separate screens in the same project to maintain
   design-system consistency.
2. Start with **Page 1 (Home)** to establish the visual language, then
   propagate the design tokens to remaining pages.
3. Apply the same fixed top-right navigation on all pages.
4. Keep the overall feel: **light background, futuristic typographic hero,
   light blue accents, no heavy imagery**.
5. Do NOT include any real human photos, stock photos, or illustration assets —
   use geometric shapes or solid color blocks as placeholders where visuals
   are needed.
