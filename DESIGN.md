---
name: Monochrome Artisanal
colors:
  surface: '#f9f9f9'
  surface-dim: '#dadada'
  surface-bright: '#f9f9f9'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f3f3'
  surface-container: '#eeeeee'
  surface-container-high: '#e8e8e8'
  surface-container-highest: '#e2e2e2'
  on-surface: '#1b1b1b'
  on-surface-variant: '#4c4546'
  inverse-surface: '#303030'
  inverse-on-surface: '#f1f1f1'
  outline: '#7e7576'
  outline-variant: '#cfc4c5'
  surface-tint: '#5e5e5e'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#1b1b1b'
  on-primary-container: '#848484'
  inverse-primary: '#c6c6c6'
  secondary: '#5e5e5e'
  on-secondary: '#ffffff'
  secondary-container: '#e3e2e2'
  on-secondary-container: '#646464'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#1b1b1b'
  on-tertiary-container: '#848484'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e2e2e2'
  primary-fixed-dim: '#c6c6c6'
  on-primary-fixed: '#1b1b1b'
  on-primary-fixed-variant: '#474747'
  secondary-fixed: '#e3e2e2'
  secondary-fixed-dim: '#c7c6c6'
  on-secondary-fixed: '#1b1c1c'
  on-secondary-fixed-variant: '#464747'
  tertiary-fixed: '#e2e2e2'
  tertiary-fixed-dim: '#c6c6c6'
  on-tertiary-fixed: '#1b1b1b'
  on-tertiary-fixed-variant: '#474747'
  background: '#f9f9f9'
  on-background: '#1b1b1b'
  surface-variant: '#e2e2e2'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 64px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 40px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Playfair Display
    fontSize: 28px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.8'
    letterSpacing: 0.01em
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.1em
spacing:
  unit: 8px
  container-max: 1280px
  gutter: 24px
  margin-mobile: 20px
  margin-desktop: 64px
  stack-lg: 80px
  stack-md: 40px
---

## Brand & Style
The design system is rooted in high-end minimalism, designed to evoke the precision and elegance of artisanal baking. The target audience is discerning home bakers and professional pastry chefs who value clarity and aesthetic rigor. 

The visual style is **Minimalist** with a focus on **editorial-grade whitespace**. It utilizes a strict monochrome palette to ensure that high-quality food photography remains the focal point. Layouts should feel like a premium coffee-table book: expansive, quiet, and intentional. Every element must serve a purpose, with no decorative "noise."

## Colors
The palette is strictly achromatic. 
- **Primary:** Pure Black (#000000) is used for the most critical actions, borders, and primary headings.
- **Background:** Pure White (#FFFFFF) provides the "gallery" feel and maximum contrast.
- **Accents:** Gray scales are used functionally. #F5F5F5 is for large background sections or hover states; #E0E0E0 is for structural dividers; #757575 is reserved for secondary metadata and body text to reduce visual weight compared to headlines.

## Typography
The system uses a high-contrast typographic pairing. **Playfair Display** provides an authoritative, elegant serif for headlines, echoing traditional recipe books. **Inter** provides a highly functional, neutral sans-serif for body copy and UI elements to ensure modern legibility. 

Generous line heights (up to 1.8 for body text) are critical to maintaining the minimalist feel. Use all-caps with increased letter-spacing for small labels and tags to create a sense of premium "branding."

## Layout & Spacing
The layout follows a **fixed-width grid** for desktop (12 columns) and a fluid layout for mobile (4 columns). 

The spacing rhythm is aggressive; use `stack-lg` (80px) between major sections to prevent the UI from feeling crowded. Content should be centered with wide margins (`margin-desktop`) to focus the user's eye on the center of the screen. In recipe details or galleries, asymmetrical layouts are encouraged to create a more editorial, artisanal feel.

## Elevation & Depth
This design system avoids shadows entirely to maintain a "flat-modern" and "sharp" aesthetic. Depth is communicated through:
- **Tonal Layering:** Using the #F5F5F5 gray to distinguish background containers from the main #FFFFFF surface.
- **Structural Lines:** 1px solid black (#000000) or light gray (#E0E0E0) borders are used to define zones. 
- **Photography:** Depth is provided by high-quality imagery rather than UI effects. Components should feel "printed" on the page rather than floating above it.

## Shapes
The shape language is strictly **Sharp (0px)**. All buttons, input fields, images, and card containers must have square corners. This reinforces the "architectural" and "precise" nature of artisanal baking. No radii should be applied to any UI element.

## Components
- **Buttons:** 
  - *Primary:* Solid #000000 background with #FFFFFF text. Sharp edges. No shadow.
  - *Secondary:* 1px #000000 border, transparent background, #000000 text.
  - *Interaction:* On hover, primary buttons shift to #757575; secondary buttons fill with #F5F5F5.
- **Input Fields:** 1px #E0E0E0 bottom-border only (minimalist style) or full 1px box. Focus state is a 1px #000000 border.
- **Cards:** No border or shadow by default; use 1px #E0E0E0 borders for structured lists. Images within cards should be desaturated or monochrome.
- **Chips/Tags:** Small, all-caps Inter text with a light #F5F5F5 background and no border.
- **Lists:** Use ample vertical padding (24px+) between list items with a 1px horizontal separator.
- **Login/Pay Flows:** These high-priority flows should use "Full Screen Overlays" with a pure white background to eliminate all distractions. The CTA should be a large, full-width black button at the bottom of the form.