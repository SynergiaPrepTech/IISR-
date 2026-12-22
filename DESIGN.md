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
typography:
  display:
    fontFamily: Source Serif 4, serif
    fontSize: clamp(4rem,5.65vw,5.25rem)
    fontWeight: 480
    lineHeight: 1.03
    letterSpacing: -.035em
  headline:
    fontFamily: Source Serif 4, serif
    fontSize: clamp(2rem,3.25vw,3.25rem)
    fontWeight: 550
    lineHeight: 1.1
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
  action: 3px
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
    backgroundColor: '{colors.text-primary}'
    textColor: '{colors.surface}'
    padding: 13px 22px
    rounded: '{rounded.action}'
  navigation:
    backgroundColor: '{colors.surface}'
    textColor: '{colors.text-primary}'
    padding: 14px 0
  panel-link:
    backgroundColor: '{colors.surface}'
    textColor: '{colors.text-primary}'
    padding: 12px
---

# Design System: IISRR

## Overview

**Creative North Star: "Illustrated field report"**

The institute seal and ruled masthead introduce a photograph from the field. Keep people in view as the crop changes. A dark wash gives the headline space beside the action.

Carry the rhythm of a journal into the page. Use a warm cream contents strip for quick reference and fine lines between entries.

**Key Characteristics**

- Documentary photography with a short caption
- Gold italic emphasis on charcoal
- Serif headings above sans-serif copy

## Colors

Institute gold fills the utility bar and primary photo action. Lighter gold emphasizes italic text over charcoal. Use charcoal for headings, the publication band and footer. Burgundy marks focus, dates and solid actions. Set body copy in secondary gray on white or ivory.

## Typography

Set display, section headlines and entry titles in Source Serif 4. The opening italic drops to weight 440. DM Sans carries reading copy, captions (0.875rem) and actions (0.9375rem at 650). Scale each role independently.

## Layout

Center the page at 88% width up to 1380px. Widen to 92% at 1120px and switch to a navigation drawer at 940px. At 700px use 89% width, place the photograph above the title and arrange the four contents links in two columns. Mobile display type uses `clamp(2.4rem,10.45vw,3.75rem)`.

## Elevation & Depth

**The Dropdown Rule.** Float desktop menus over the page with `0 18px 28px rgb(34 34 34 / 14%)`. Remove the shadow when the menu expands inside the drawer.

The journal cover uses a thin gray page edge and a diffuse charcoal shadow.

## Shapes

Keep photographic edges square. Give filled and outlined actions a slight curve and reserve circles for the seal and photo controls.

## Components

- Masthead links gain a gold underline on hover, current page or menu expansion. Dropdown links turn ivory on hover or focus.
- Use solid burgundy on white with charcoal on hover. Pair institute gold with a white outline over photography. The outlined link shows the dark surface beneath it. Both photographic actions turn white on hover.
- Slide link arrows 4px on hover. Disable transitions and entrance animations for reduced motion.

## Do's and Don'ts

### Do

- **Do** keep action targets at least 44px high.
- **Do** preserve the 3px focus outline and white separation.

### Don't

- **Don't** use light gold for small text on paper.
- **Don't** stretch reading paragraphs past 64ch.
