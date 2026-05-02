<!-- SEED — re-run $impeccable document once there's code to capture the actual tokens and components. -->

---
name: Portfolio Neubrutalist
description: A high-energy, high-contrast digital identity for a developer portfolio.
colors:
  primary: "#FF4D00" # High-punch Orange (Placeholder)
  accent-1: "#FFD600" # Bright Yellow (Placeholder)
  accent-2: "#00E0FF" # Cyan Punch (Placeholder)
  neutral-bg: "#FFFFFF"
  neutral-fg: "#000000"
typography:
  display:
    fontFamily: "Unbounded, sans-serif"
    fontWeight: 900
  headline:
    fontFamily: "Space Grotesk, sans-serif"
    fontWeight: 700
  body:
    fontFamily: "Inter, sans-serif"
  label:
    fontFamily: "JetBrains Mono, monospace"
---

# Design System: Portfolio Neubrutalist

## 1. Overview

**Creative North Star: "The Loud Playground"**

This system is an unapologetic celebration of structural honesty and high-energy contrast. It rejects the "docile" and "safe" conventions of modern SaaS design in favor of a "Loud and Fun" aesthetic that demands attention. The philosophy is a mix of Full Palette and Drenched strategies: surfaces are often flooded with saturated color, while elements are defined by thick black borders and sharp, unrefined geometry.

**Key Characteristics:**
- High-contrast color collisions (Full Palette/Drenched).
- Heavy black strokes (4px+) and hard shadows.
- Geometric rigidity with quirky, asymmetrical touches.
- Snappy, "pop-out" responsiveness for UI molecules.

## 2. Colors

A high-punch palette designed for maximum impact and visual "wow" factor. No pastels, no softness.

### Primary
- **Punch Orange** (#FF4D00): The main brand voice. Used for heroes and primary CTAs.

### Secondary
- **Vivid Yellow** (#FFD600): High-energy support. Used for accents and highlighting key information.

### Tertiary
- **Cyan Flash** (#00E0FF): The "wow" factor offset. Used for interactive elements and secondary highlights.

### Neutral
- **Deep Black** (#000000): The skeleton. All borders and shadows use this for structural definition.
- **Pure White** (#FFFFFF): Used sparingly to provide "breathing room" between intense color blocks.

### Named Rules
**The Hard Stroke Rule.** Every container and interactive element must have a solid black border (min 2px, ideally 4px). No exceptions.
**The No-Gradient Rule.** Gradients are strictly forbidden. Use flat, solid color floods to achieve the "Drenched" effect.

## 3. Typography

**Display Font:** Unbounded (Extra Bold/Black)
**Headings Font:** Space Grotesk
**Body Font:** Inter
**Label/Mono Font:** JetBrains Mono

**Character:** A high-contrast stack that moves from the heavy, eccentric weight of Unbounded to the technical clarity of JetBrains Mono.

### Hierarchy
- **Display** (Black/900, clamp(3rem, 10vw, 6rem), 1.0): Hero headlines and massive statements.
- **Headline** (Bold/700, 2rem, 1.2): Section titles and card headers.
- **Body** (Regular/400, 1.125rem, 1.6): Long-form content. Max line length 65ch.
- **Label** (Medium/500, 0.875rem, 1.0): Technical details, tags, and small metadata.

## 4. Elevation & Interaction

The system is flat-by-default but uses "Hard Shadows" to simulate depth. Depth is a structural response, not a lighting effect.

### Shadow Vocabulary
- **Hard Shadow** (box-shadow: 4px 4px 0px #000000): Used on cards and buttons to create a "lifted" feel.
- **Pressed State** (box-shadow: 0px 0px 0px #000000): Used on active states to simulate the element being pushed into the page.

### Named Rules
- **The Zero-Blur Rule.** Shadows must have 0px blur radius. They are solid offsets, never soft glows.
- **The Hover-Up Rule.** All interactive elements must "pop UP" on hover. This means increasing the shadow offset (e.g., from 4px to 8px) and translating the element negatively on the Y-axis (e.g., `translate-y(-4px)`). Elements should never feel like they are being pushed down unless they are being clicked (Pressed State).
- **The Sandwich Hierarchy.** The "Sandwich System" (multiple rotated background layers) is reserved EXCLUSIVELY for featured content or primary call-to-actions. If everything is featured, nothing is. Regular cards use standard 4px borders and hard shadows without background rotations.

## 5. Components

*(Seed mode: canonical primitives synthesized from tokens)*

### Buttons
- **Shape:** Sharp corners (0px radius).
- **Primary:** Background {colors.primary}, 4px solid black border, hard shadow.
- **Hover:** Snap to {colors.accent-1}, translate-x(-2px) translate-y(-2px) to exaggerate the shadow.

### Cards
- **Style:** Background {colors.neutral-bg} or {colors.accent-2}, 4px solid black border.
- **Interaction:** On hover, shift background color or increase shadow offset.

## 6. Do's and Don'ts

### Do:
- **Do** use thick, 4px black borders for everything structural.
- **Do** clash colors aggressively (e.g., Orange next to Cyan).
- **Do** use snappy, linear-out or expo-out transitions for interactive elements.
- **Do** embrace the grid with visible "brutalist" lines.

### Don't:
- **Don't** use soft shadows, blurs, or any form of glassmorphism.
- **Don't** use pastel or "safe" corporate colors.
- **Don't** use rounded corners (unless they are 100% circles for icons).
- **Don't** be afraid to be "Loud". If a screen feels "clean" and "quiet", it has failed.
