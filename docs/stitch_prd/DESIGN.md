---
name: Farm Words Liquid Glass
colors:
  surface: '#f8f9fa'
  surface-dim: '#d9dadb'
  surface-bright: '#f8f9fa'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f4f5'
  surface-container: '#edeeef'
  surface-container-high: '#e7e8e9'
  surface-container-highest: '#e1e3e4'
  on-surface: '#191c1d'
  on-surface-variant: '#41493a'
  inverse-surface: '#2e3132'
  inverse-on-surface: '#f0f1f2'
  outline: '#717a68'
  outline-variant: '#c1cab5'
  surface-tint: '#2e6c00'
  primary: '#2e6c00'
  on-primary: '#ffffff'
  primary-container: '#7ec850'
  on-primary-container: '#215100'
  inverse-primary: '#8eda5f'
  secondary: '#0c6780'
  on-secondary: '#ffffff'
  secondary-container: '#9ae1ff'
  on-secondary-container: '#09657f'
  tertiary: '#b02d21'
  on-tertiary: '#ffffff'
  tertiary-container: '#ff9a8b'
  on-tertiary-container: '#8e130c'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#a9f778'
  primary-fixed-dim: '#8eda5f'
  on-primary-fixed: '#092100'
  on-primary-fixed-variant: '#215100'
  secondary-fixed: '#baeaff'
  secondary-fixed-dim: '#89d0ed'
  on-secondary-fixed: '#001f29'
  on-secondary-fixed-variant: '#004d62'
  tertiary-fixed: '#ffdad5'
  tertiary-fixed-dim: '#ffb4a9'
  on-tertiary-fixed: '#410000'
  on-tertiary-fixed-variant: '#8e130c'
  background: '#f8f9fa'
  on-background: '#191c1d'
  surface-variant: '#e1e3e4'
  sunlight-yellow: '#F4D03F'
  glass-surface: rgba(255, 255, 255, 0.25)
  glass-border: rgba(255, 255, 255, 0.50)
  scrim: rgba(0, 0, 0, 0.30)
  success-glow: '#A8E063'
typography:
  display-lg:
    fontFamily: beVietnamPro
    fontSize: 56px
    fontWeight: '800'
    lineHeight: 64px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: beVietnamPro
    fontSize: 48px
    fontWeight: '800'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: beVietnamPro
    fontSize: 36px
    fontWeight: '700'
    lineHeight: 44px
  headline-sm:
    fontFamily: beVietnamPro
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 36px
  body-lg:
    fontFamily: beVietnamPro
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  label-capsule:
    fontFamily: beVietnamPro
    fontSize: 20px
    fontWeight: '700'
    lineHeight: 24px
    letterSpacing: 0.05em
rounded:
  sm: 0.5rem
  DEFAULT: 1rem
  md: 1.5rem
  lg: 2rem
  xl: 3rem
  full: 9999px
spacing:
  unit: 8px
  xs: 4px
  sm: 12px
  md: 24px
  lg: 40px
  xl: 64px
  container-margin: 32px
  gutter: 16px
---

## Brand & Style

The design system is centered on a high-fidelity evolution of glassmorphism, specifically tailored for a premium children's educational experience. It merges the tactile, friendly nature of a "Farm" theme with the sophisticated "iOS 26 Liquid Glass" aesthetic—characterized by extreme translucency, light refraction, and soft, luminous depths.

The brand personality is **nurturing, magical, and premium**. It avoids the flat, "plastic" look of traditional kids' apps in favor of a sensory-rich environment that feels like a living digital toy. 

**Design Style: Liquid Glassmorphism**
- **Materiality:** Every UI surface is treated as a piece of polished, thick liquid glass. 
- **Depth:** High-contrast layering is achieved through 24px backdrop blurs and 1px white "specular" highlight edges that catch light as if from above.
- **Vibe:** Floating, bouncy, and airy. Elements should feel weightless but interactive, responding with "squishy" animations and soft glows.

## Colors

The palette balances vibrant, high-saturation "Nature" tones with the ethereal transparency of the Liquid Glass style.

- **Primary (Meadow Green):** Used for growth, success states, and the primary "Play" actions.
- **Secondary (Sky Blue):** Primarily for background environments and calm navigation elements.
- **Tertiary (Barn Red):** Reserved for high-impact focal points like the barn itself or important alerts.
- **Sunlight Yellow:** Used exclusively for rewards (stars), highlights, and celebratory feedback.
- **The Glass Surface:** A base of 25% white with a heavy blur. It is critical that this color is never opaque; it must always allow the underlying farm illustrations to bleed through, creating the "Liquid" effect.

## Typography

The typography system utilizes **beVietnamPro** (as a high-quality alternative to SF Pro Rounded) to maintain a friendly, approachable, and highly legible feel.

- **Legibility for Early Readers:** All text must be bold or semi-bold to ensure it stands out against semi-transparent glass backgrounds.
- **Luminous Text Shadow:** To maintain contrast on glass, all white text should have a soft, low-opacity drop shadow (e.g., `rgba(0,0,0,0.15)` with 4px blur) to prevent it from washing out.
- **Case Usage:** Title case is preferred for buttons and headlines to appear more "inviting" and less authoritative.

## Layout & Spacing

This design system uses a **Fluid Safe-Area** layout model. Because it is a game environment, the background is a full-bleed illustration, while the UI "floats" in a layer above it.

- **Safe Zones:** All critical UI (buttons, progress bars) must maintain a `32px` (container-margin) distance from the screen edges to accommodate modern device notches and "fat finger" interactions.
- **The "Floating" Rhythm:** Components should not feel anchored to the edges. Use large `lg` or `xl` spacing units to create a sense of airiness.
- **Hit Targets:** For a child's interface, ensure all interactive elements have a minimum touch target of `88px x 88px`, even if the visual element is smaller.

## Elevation & Depth

Hierarchy is defined by **Optical Thickness** rather than standard black shadows.

1.  **Level 0 (The World):** The vibrant, illustrated farm scene.
2.  **Level 1 (The Glass):** Main UI panels. High backdrop-filter (24px) + `rgba(255,255,255,0.25)`. Includes a 1px solid white border at 50% opacity to simulate the edge of a glass pane.
3.  **Level 2 (The Interactive):** Buttons and cards. These use a slightly higher opacity (`0.35`) and add a soft "Luminous Glow" (a drop shadow using the primary green or yellow color with a large blur and low opacity) instead of a black shadow.
4.  **Level 3 (The Feedback):** Active states. When a user taps, the element should "sink" (scale down to 0.96) and the glass should appear to thicken (opacity increases).

## Shapes

The shape language is **Fluid and Organic**. There are no sharp corners in the farm.

- **Base Radius:** All main panels and buttons use a minimum of `28px` radius. 
- **Pill Shapes:** Smaller buttons (like "Play" or "Volume") should be full capsules (circular ends).
- **Nested Corners:** When a card is inside a panel, the corner radius of the inner card should be slightly smaller than the outer panel to maintain visual concentricity.

## Components

### Glass Buttons
- **Style:** Capsule-shaped with 1px white highlight stroke.
- **Interaction:** Floating animation (Y-axis oscillation). On press, use a `0.96` scale transform and a haptic-like increase in backdrop-blur intensity.
- **Label:** Centered, Bold, White with a soft shadow.

### Quiz Cards
- **Style:** Square with `rounded-xl` corners. 
- **Surface:** Thicker glass than the background panel to create a "layered" look.
- **State:** On "Correct," the border transitions from white to `sunlight-yellow` with a glowing outer shadow.

### Progress Indicator
- **Style:** A horizontal glass track. 
- **Dots:** Small glass circles that "fill" with a Sunlight Yellow glow as the child progresses. Completed dots should pulse gently.

### Modals / Overlays
- **Backdrop:** Use a `scrim` color combined with a `16px` blur to push the farm scene into the far distance, focusing the child's attention entirely on the educational task.
- **Entrance:** Scale-in with a "spring" (overshoot) effect to match the bouncy brand personality.

### Icons
- **Style:** Soft-edged, mono-line or flat-vector style. Icons are never black; they should be white or a darker shade of the Primary Green.