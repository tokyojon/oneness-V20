# Design System Specification: The Ethereal Sanctuary

## 1. Overview & Creative North Star
The Creative North Star for this design system is **"The Ethereal Sanctuary."** 

This system rejects the frantic, high-density patterns of traditional social media in favor of a "Zen" editorial experience. We are not building a utility; we are crafting a digital environment that breathes. To move beyond a "template" look, this system utilizes **Intentional Asymmetry** and **Tonal Depth**. By placing elements off-center and utilizing generous whitespace (the "Ma" or negative space), we create a sense of organic growth rather than industrial rigidity. The layout should feel like a high-end physical gallery—curated, quiet, and profoundly premium.

---

## 2. Color & Tonal Architecture
The palette is rooted in nature—sand, stone, and mist. We avoid "pure" blacks or whites to prevent eye strain and maintain a soft, tactile atmosphere.

### The "No-Line" Rule
Standard UI relies on 1px borders to separate content. **This design system prohibits 1px solid borders.** Boundaries must be defined through background color shifts or tonal transitions.
*   **Primary Sectioning:** Use `surface_container_low` (#f4f3f1) sections sitting on a `surface` (#faf9f6) background.
*   **Depth through Nesting:** Create hierarchy by "stacking" the surface tiers. A `surface_container_highest` (#e3e2e0) card should live within a `surface_container_low` section to create a natural, soft lift.

### The Glass & Gradient Rule
To achieve a "Zen" feel, use **Glassmorphism** for floating elements (like Navigation Bars or Modals).
*   **Token Application:** Use `surface` (#faf9f6) at 70% opacity with a `24px` backdrop-blur. 
*   **Signature Textures:** For Hero sections and primary CTAs, use a subtle linear gradient from `primary` (#705b3e) to `primary_container` (#d4b996) at a 135-degree angle. This provides a "glow" that feels spiritual rather than digital.

---

## 3. Typography: The Editorial Voice
We utilize a high-contrast scale to mirror the hierarchy of a premium magazine.

*   **Display & Headlines:** `Plus Jakarta Sans`. Use `display-lg` (3.5rem) for main spiritual prompts or landing headers. The letter-spacing should be set to `-0.02em` to feel tight and custom.
*   **Body & Labels:** `Inter`. Use `body-lg` (1rem) for social posts to ensure effortless readability.
*   **The Narrative Hierarchy:** Headlines should always have 1.5x the line-height of their font size to allow the "air" of the system to flow between words. Use `on_surface_variant` (#4d463c) for secondary text to maintain a low-contrast, calming effect.

---

## 4. Elevation & Depth: Tonal Layering
We do not "drop shadows" in this system; we "emit light."

*   **The Layering Principle:** Avoid shadows for static cards. Instead, use a `surface_container_lowest` (#ffffff) card on a `surface_container` (#efeeeb) background. This creates a "soft lift" that feels architectural.
*   **Ambient Shadows:** When an element must float (e.g., a "New Post" button), use a shadow with a `48px` blur and `4%` opacity of the `on_surface` color. It should feel like a soft glow rather than a dark edge.
*   **The Ghost Border Fallback:** If a container requires definition against a complex background, use the `outline_variant` (#d0c5b8) at `20%` opacity. This creates a "Ghost Border" that is felt rather than seen.

---

## 5. Component Logic

### Buttons
*   **Primary:** Rounded corners at `xl` (3rem/999px). Background: `primary` (#705b3e) with `on_primary` (#ffffff) text.
*   **Secondary (Glass):** Semi-transparent `surface_variant` with a 10% `outline_variant` ghost border. 
*   **Interactions:** On hover, buttons should subtly expand (1.02 scale) with a `400ms` ease-in-out transition.

### Cards & Feed Items
*   **Constraint:** Zero dividers. 
*   **Separation:** Content blocks are separated by `32px` or `48px` of vertical whitespace.
*   **Visual Style:** Use `32px` (lg) rounded corners for all cards. If the card contains imagery, the image should have a subtle `primary_container` overlay at 5% to unify it with the brand colors.

### Input Fields
*   **Style:** Minimalist. Use `surface_container_low` with no border. On focus, the background shifts to `surface_container_lowest` and a soft `2px` glow of `primary_fixed` (#fbdeb9) appears.
*   **Roundedness:** `md` (1.5rem) to ensure they feel soft and approachable.

### Floating Navigation (The "Sanctuary Bar")
*   **Visuals:** A glassmorphic pill centered at the bottom of the screen.
*   **Tokens:** `surface` at 60% opacity, `20px` backdrop-blur, `xl` roundedness.

---

## 6. Do’s and Don’ts

### Do:
*   **Embrace the Void:** Use more whitespace than you think is necessary. Space is a luxury.
*   **Layer Tonally:** Always check if a background color shift can replace a border.
*   **Use Soft Motion:** Every interaction (hover, click, page transition) should feel like it is moving through water—smooth, intentional, and slightly slowed down.

### Don't:
*   **Don't use 100% Black:** Never use #000000. Use `on_surface` (#1a1c1a) for the deepest contrast.
*   **Don't use Sharp Corners:** Nothing in this system should be sharper than a `12px` radius. 
*   **Don't Over-Animate:** Avoid "bouncy" or "snappy" easing. Use `cubic-bezier(0.4, 0, 0.2, 1)` for a premium, weighted feel.
*   **Don't Grid-Lock:** Feel free to shift images 5-10% off the standard grid to create an editorial, "human-made" feel.