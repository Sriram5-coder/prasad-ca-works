# Design Brief

## Direction

Prasad CA Works Premium CA Firm — A trustworthy, authoritative professional services platform that commands immediate confidence through deep charcoal sophistication, clean white clarity, and teal accent precision. Premium Big 4 aesthetic without arrogance.

## Tone

Professional refined with premium executive aesthetic — charcoal conveys authority and stability, teal accents signal modern precision and trust, white breathing room ensures clarity, Lora serifs establish heritage and professionalism.

## Differentiation

Charcoal-white contrast with teal accent accents (borders, CTAs, highlights) creates a distinctive premium identity. High contrast, always-visible typography, and intentional spatial hierarchy make the interface immediately scannable and trustworthy.

## Color Palette

| Token      | OKLCH           | Role                                    |
| ---------- | --------------- | --------------------------------------- |
| background | 1.0 0.0 0       | Pure white, primary canvas              |
| foreground | 0.23 0.05 264   | Charcoal, readable primary text         |
| card       | 1.0 0.0 0       | Pure white, elevated surfaces           |
| primary    | 0.23 0.05 264   | Charcoal, brand primary for nav/footer  |
| accent     | 0.53 0.10 182   | Teal, CTAs, highlights, accents         |
| muted      | 0.92 0.01 264   | Light neutral, section backgrounds      |
| secondary  | 0.95 0.01 264   | Lighter neutral, alternate section bg   |

## Typography

- Display: Lora (serif) — H1–H4 headings, premium brand emphasis, 700 weight
- Body: DM Sans (sans-serif) — paragraphs, form labels, UI copy, 500 body weight
- Scale: Hero `text-5xl md:text-7xl font-bold`, H2 `text-4xl md:text-5xl font-bold`, Body `text-base leading-relaxed`

## Elevation & Depth

Subtle shadow hierarchy: `shadow-subtle` (2px cards), `shadow-elevated` (8px panels), `shadow-hover` (12px on interaction). All use 6–12% opacity for professional softness. No harsh shadows.

## Structural Zones

| Zone    | Background | Border                        | Notes                              |
| ------- | ----------- | ----------------------------- | ---------------------------------- |
| Header  | charcoal    | none                          | Charcoal navbar, white text, fixed |
| Hero    | white       | none                          | White bg with centered text        |
| Content | white       | none                          | White cards on white background    |
| Section | muted grey  | teal accent (4px left on cards) | Alternating grey sections          |
| Footer  | charcoal    | subtle top (no accent needed) | Charcoal footer, white text        |

## Spacing & Rhythm

8px base unit: sections 40–80px gap, cards 24px padding, components 12–16px internal spacing. White sections create clarity; light grey alternating sections add rhythm and visual rest.

## Component Patterns

- Buttons: Teal bg, white text, charcoal focus ring, 6px radius, smooth 0.3s transition
- Cards: White bg, subtle shadow, teal left border (4px), 8px radius, hover-lift effect
- Badges: Charcoal bg, white text, 4px radius, or teal outline variant
- Forms: Light grey input bg, teal focus ring, 6px radius, charcoal text

## Motion

- Entrance: Fade-in 0.3s on scroll or page load
- Hover: Lift 2px + shadow elevation, 0.3s smooth
- Decorative: Subtle pulse on CTA buttons, teal accent transitions

## Constraints

- No full-page gradients; use solid colors with layered depth
- Maintain 0.85+ contrast difference (charcoal on white = 0.77 diff, AA+)
- Maximum 1 shade of charcoal, 1 teal, 2 greys — no color bloat
- Rounded corners max 8px (cards), 6px (buttons), 4px (inputs)
- All text always visible — no hover-to-show, no opacity tricks

## Signature Detail

Teal left border (4px) on service cards paired with charcoal backgrounds and white content creates a distinctive, premium visual identity. Hover-lift transitions with subtle shadows reinforce the interactive, professional interaction pattern. High contrast ensures readability across all devices.
