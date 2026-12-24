---
name: IISRR
description: Public institute and journal homepage
colors:
  institute-primary: '#d7a452'
  primary-light: '#dcaf67'
  primary-dark: '#d2993d'
  accent-orange: '#eea72c'
  accent-dark: '#d5931e'
  burgundy: '#bd0039'
  warm-cream: '#fff8ed'
  soft-cream: '#fcf2e0'
  ivory: '#fbf7f0'
  surface: '#ffffff'
  text-primary: '#222222'
  text-secondary: '#333333'
  text-muted: '#444444'
  rule: '#dddddd'
  rule-muted: '#d5d5d5'
typography:
  display:
    fontFamily: Source Serif 4, serif
    fontSize: min(9.2vw,144px)
    fontWeight: 350
    lineHeight: 0.95
    letterSpacing: -.035em
  headline:
    fontFamily: Source Serif 4, serif
    fontSize: clamp(2.15rem,4.4vw,4.6rem)
    fontWeight: 400
    lineHeight: 1.02
    letterSpacing: -.028em
  title:
    fontFamily: Source Serif 4, serif
    fontSize: clamp(1.45rem,2vw,2rem)
    fontWeight: 550
    lineHeight: 1.22
    letterSpacing: -.028em
  body:
    fontFamily: DM Sans, sans-serif
    fontSize: clamp(1rem,1.2vw,1.125rem)
    fontWeight: 400
    lineHeight: 1.65
rounded:
  action: 100px
spacing:
  actionGap: 12px
  headingGap: 24px
components:
  solid:
    backgroundColor: '{colors.burgundy}'
    textColor: '{colors.surface}'
    padding: 13px 22px
    rounded: '{rounded.action}'
  gold:
    backgroundColor: '{colors.institute-primary}'
    textColor: '{colors.text-primary}'
    padding: 13px 22px
    rounded: '{rounded.action}'
  outline:
    backgroundColor: '{colors.warm-cream}'
    textColor: '{colors.burgundy}'
    padding: 13px 22px
    rounded: '{rounded.action}'
  navigation:
    backgroundColor: '{colors.accent-orange}'
    textColor: '{colors.text-primary}'
    padding: 0 0
  panel-link:
    backgroundColor: '{colors.surface}'
    textColor: '{colors.text-primary}'
    padding: 12px
---

# Design System: IISRR

## Overview

**Creative North Star: "Illustrated field report"**

The institute seal and ruled masthead introduce a photograph from the field. Keep people in view as the crop changes. Set the headline around the central photograph. Use a subdued hall photograph over charcoal behind the cream and gold type. Keep the caption below the central image.

Carry the rhythm of a journal into the page. Use a warm cream contents strip for quick reference and fine lines between entries.

**Key Characteristics**

- Documentary photography with a short caption
- Light gold italic emphasis on charcoal
- Serif headings above sans-serif copy

## Colors

IISRR uses its original heritage gold, golden orange, burgundy, cream, white and charcoal institutional palette. Future UI improvements must preserve this colour identity unless an explicit rebranding request is provided.

Use the frontmatter values through the existing Tailwind v4 variables in `src/styles/theme.css`. Each colour key takes the `--color-` prefix. Link and focus aliases resolve to burgundy. Preserve the official seal in full colour. Never substitute navy, teal, lime, purple, indigo or generic blue for institutional colours.

The [official site](https://www.iisrr.in/) supplies the following references in its zeenews-rebuilt theme.

- `images/header_bg.png` runs from light to deep gold through heritage gold. The same midpoint appears in `images/footer_bg.png`. Use solid heritage gold and charcoal type for both surfaces.
- `images/menu_bg.png` contains golden orange and dark orange. Use charcoal labels over orange with a charcoal underline for active, expanded and hovered items. Keep the drawer warm cream with a gold edge.
- The most frequent pixel in the uploaded `2014/08/body_bg.png` is warm cream. Mix warm cream and soft cream with golden orange for the homepage reading surfaces. Alternate gold-page and gold-band, with light gold for quick access and utility links. Use gold-link (burgundy mixed with 20% charcoal) for small links on gold to retain AA contrast. Keep the original burgundy for filled buttons.
- `style.css` supplies burgundy, the reading neutrals, ivory, soft cream and light rules. It also uses #D6D6D6 on dropdowns. Reserve the project’s #D5D5D5 muted rule for decorative separation.
- Target WCAG 2.2 AA with 4.5 to 1 contrast for body text and 3 to 1 for large text and control boundaries. Keep labels charcoal on gold and orange, including hover. Preserve keyboard access, Escape, focus restoration and reduced motion.

## Typography

Set display, section headlines and entry titles in Source Serif 4. The opening italic drops to weight 380. DM Sans carries reading copy, captions (0.875rem) and actions (0.9375rem at 650). Scale each role independently.

## Layout

Center the page at 88% width up to 1380px. Widen to 92% at 1120px and switch to a navigation drawer at 940px. At 700px use 89% width, place the photograph between the two headline lines and arrange the four contents links in two columns. Mobile display type uses `12vw`.

## Elevation & Depth

**The Dropdown Rule.** Float desktop menus over the page with `0 18px 28px rgb(34 34 34 / 14%)`. Remove the shadow when the menu expands inside the drawer.

The journal cover uses a thin gray page edge and a diffuse charcoal shadow.

## Shapes

Use 16px corner radii for documentary photographs. Give filled and outlined actions fully rounded ends and reserve circles for the seal and photo controls.

## Components

- Masthead links gain a charcoal underline on hover, current page or menu expansion. Dropdown links turn ivory on hover or focus.
- Pair solid burgundy with white type. Use charcoal on gold for the hero research action and cream for its outlined journal link. On hover the gold turns orange and the outline fills cream with charcoal text.
- Slide link arrows 4px on hover. Disable transitions and entrance animations for reduced motion.

## Do's and Don'ts

### Do

- **Do** keep action targets at least 44px high.
- **Do** preserve the 3px focus outline and white separation.

### Don't

- **Don't** use light gold for small text on paper.
- **Don't** stretch reading paragraphs past 64ch.
