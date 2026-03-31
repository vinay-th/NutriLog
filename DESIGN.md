# Design System Strategy: The Mindful Editorial

## 1. Overview & Creative North Star: "The Digital Sanctuary"
The design system for this wellness SaaS is anchored by a Creative North Star we call **"The Digital Sanctuary."** It is an intentional departure from the cluttered, high-velocity dashboards typical of data-driven software. Instead, it draws inspiration from high-end lifestyle journals and meditation spaces.

To move beyond a "standard" UI, we utilize **Intentional Asymmetry**. We break the rigid 12-column grid by using generous, "unbalanced" white space and large-scale editorial type. This creates a rhythmic flow that guides the eye naturally rather than forcing it through a grid of equal-sized boxes. The goal is a layout that breathes, emphasizing quality of data over quantity.

---

## 2. Colors: Tonal Depth & The "No-Line" Rule
The palette is a sophisticated blend of organic earth tones. We avoid pure blacks and sterile whites to maintain a "quietly luxurious" feel.

### The "No-Line" Rule
Standard SaaS design relies on borders to separate content. **In this system, 1px solid borders are prohibited for sectioning.** Boundaries must be defined through background color shifts. Use `surface-container-low` (#f4f3f0) for large background sections and `surface` (#faf9f6) for the main canvas. This creates a "soft-edge" layout that feels architectural rather than boxed-in.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers, like stacked sheets of fine vellum paper.
- **Base Layer:** `surface` (#faf9f6)
- **Content Zones:** `surface-container-low` (#f4f3f0)
- **Active Cards:** `surface-container-lowest` (#ffffff) to create a subtle "pop" of brightness.

### The "Glass & Gradient" Rule
To add "visual soul," primary CTAs and hero analytics should utilize a subtle **Organic Gradient**. Instead of a flat `primary` (#3d6846), transition from `primary` to `primary-container` (#7ca982) at a 135-degree angle. For floating navigation or over-image modals, use **Glassmorphism**: apply `surface` at 80% opacity with a `20px` backdrop-blur to allow the sage and gold accents to bleed through the background.

---

## 3. Typography: Editorial Authority
We use a dual-type system to balance utility with prestige.

*   **Display & Headlines (Plus Jakarta Sans):** These are our "Voice." Used in `display-lg` to `headline-sm`, this typeface provides a modern, geometric elegance. We use tighter letter-spacing (-0.02em) for large headings to create an authoritative, editorial feel.
*   **Body & Labels (Inter):** This is our "Engine." Inter provides maximum legibility for health metrics and data logs. We utilize `body-md` (0.875rem) as the workhorse for all dashboard content, ensuring the UI feels precise and professional.

**Hierarchy Note:** Always pair a `display-sm` headline with a `label-md` uppercase sub-header in `secondary` (Gold) to create a high-contrast, premium "Magazine" look.

---

## 4. Elevation & Depth: Tonal Layering
Traditional drop shadows are too "digital." We convey hierarchy through ambient light and tonal shifts.

*   **The Layering Principle:** Place a `surface-container-lowest` card on top of a `surface-container-low` background. The 1% shift in brightness provides all the separation needed for a clean, sophisticated UI.
*   **Ambient Shadows:** If a card must "float" (e.g., a modal or a primary health insight), use an extra-diffused shadow: `0px 12px 32px rgba(26, 28, 26, 0.04)`. Note the use of `on-surface` (#1a1c1a) as the shadow tint rather than pure black.
*   **The "Ghost Border" Fallback:** If accessibility requires a stroke, use a "Ghost Border." Apply `outline-variant` (#c1c9bf) at **15% opacity**. Never use 100% opaque borders for decorative containment.

---

## 5. Components
All components feature a **1.5rem (24px)** or **1rem (16px)** corner radius to maintain the "Soft Minimalism" aesthetic.

*   **Buttons:**
    *   *Primary:* Gradient fill (Sage to Sage-Light), no border, white text.
    *   *Secondary:* `surface-container-highest` fill with `primary` text.
    *   *Tertiary:* Ghost style, `on-surface` text with an underline that appears only on hover.
*   **Input Fields:** Use `surface-container-lowest` (#ffffff) with a 1px "Ghost Border." Labels should be in `label-md` using `tertiary` (#5e5e5f) for a muted, sophisticated feel.
*   **Cards & Lists:** **Forbid dividers.** Use `3.5rem` (Spacing 10) of vertical white space to separate list items. If separation is visually required, use a subtle background shift on hover rather than a line.
*   **Health Progress Rings:** Use the `secondary` (Gold) for "Achievement" states and `primary` (Sage) for "In Progress" states. Keep strokes thin (2px) to match the iconography.
*   **Floating Navigation:** A bottom-anchored or side-docked "Dock" using Glassmorphism, blurred over the dashboard content.

---

## 6. Do’s and Don’ts

### Do:
*   **Embrace "Wasted" Space:** Use the `24px` (8.5rem) spacing unit to push content away from the edges. High-end design requires "breathing room."
*   **Use Thin Icons:** Use Phosphor or Lucide in "Thin" or "Light" weight (1px or 1.5px stroke).
*   **Tone-on-Tone Text:** Use `on-surface-variant` (#414941) for secondary descriptions to keep the visual hierarchy "quiet."

### Don’t:
*   **Don't Use Pure Gray:** Never use `#808080`. Always use our `tertiary` or `outline` tokens which have a slight green/warm tint to stay within the "Organic" theme.
*   **Don't Use Hard Shadows:** Any shadow with an opacity over 10% is too heavy for this system.
*   **Don't Center Everything:** High-end editorial design often uses left-aligned typography with asymmetric imagery or data visualizations. Avoid the "centered landing page" template look.