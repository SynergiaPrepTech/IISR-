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
    fontSize: clamp(2.15rem,4.4vw,4.6rem)
    fontWeight: 400
    lineHeight: 1.02
    letterSpacing: -.028em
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
  action: 3px
spacing:
  actionGap: 12px
  headingGap: 24px
components:
  solid:
    backgroundColor: '{colors.institute-primary}'
    textColor: '{colors.text-primary}'
    padding: 13px 22px
    rounded: '{rounded.action}'
  gold:
    backgroundColor: '{colors.institute-primary}'
    textColor: '{colors.text-primary}'
    padding: 13px 22px
    rounded: '{rounded.action}'
  outline:
    backgroundColor: transparent
    textColor: '{colors.text-primary}'
    padding: 13px 22px
    rounded: '{rounded.action}'
  navigation:
    backgroundColor: '{colors.institute-primary}'
    textColor: '{colors.text-primary}'
    padding: 0 0
  panel-link:
    backgroundColor: '{colors.surface}'
    textColor: '{colors.text-primary}'
    padding: 12px
---

# Design System: IISRR

## Overview

**Creative North Star: "The institute's photographic record"**

Original IISRR photographs open the page and carry it. Words sit beneath people, never across them. White and cream reading surfaces, fine gold rules and square-edged pictures keep the tone of a printed journal.

## Colors

IISRR uses its original heritage gold, golden orange, burgundy, cream, white and charcoal institutional palette. Future UI improvements must preserve this colour identity unless an explicit rebranding request is provided.

Use the frontmatter values through the existing Tailwind v4 variables in `src/styles/theme.css`. Each colour key takes the `--color-` prefix. Preserve the official seal in full colour. Never substitute navy, teal, lime, purple, indigo or generic blue for institutional colours.

- Gold leads, as on the official site. Announcement bar: golden orange. Masthead: heritage gold with a darker gold base rule. Both use charcoal text and charcoal active underlines.
- Sections alternate white, ivory, soft cream and warm cream. Below the masthead, solid gold fills only the collaboration invitation, with charcoal text.
- Hero and footer: charcoal with white text and gold details.
- Primary actions are gold with charcoal text, turning golden orange on hover. On the gold collaboration band the action is charcoal. Links and dates are charcoal with gold arrows and underlines. Never set small text in gold on a light surface. Burgundy stays in the palette but is not used on the homepage.
- Target WCAG 2.2 AA with 4.5 to 1 contrast for body text and 3 to 1 for large text and control boundaries.

## Typography

Source Serif 4 sets slide and section headlines, entry titles and event dates. DM Sans carries reading copy, captions (0.875rem) and actions (0.9375rem at 650). Font files and `src/components/shared/styles.ts` are the source of truth.

## Layout

Center the page at 88% width up to 1380px, and 89% below 700px. Sections use 56 to 116px of vertical space. The about and training photographs run off opposite edges of the page. Navigation becomes a drawer below 1240px.

The announcement bar and masthead are built to `--bar` and `--masthead`. The hero takes the rest of `100svh` as a minimum, so it grows on short screens instead of clipping.

## Elevation & Depth

Only dropdowns, the scrolled masthead and the journal cover cast shadows.

## Shapes

Photographs have square corners. Actions and controls use a 3px radius.

People cards on the Think Tank and governing body pages are the exception. The portrait fills a card with 16px corners. The name, short post and gold details button sit on a charcoal fade along the bottom, below the face.

## Components

- **Hero carousel.** The archive photographs are 1120px wide. Show each near its natural crop, capped at 1680px (80% of the screen when wider), over a blurred copy of itself. The photograph leads. Allow it one short headline, one line of context and one link, all in its lower edge. Name a Nobel laureate first, then others. Slides last 6s with a 1s crossfade. One CSS animation draws the progress line and times autoplay, so the two cannot drift. Autoplay stops while the pointer is over the slide's link (never the whole hero, which fills the screen), and for keyboard focus, a hidden tab, an off-screen hero, reduced motion and the pause control.
- **Menus.** More than six links form two columns.
- **Events.** Large serif dates lead each row. Separate upcoming from previous events and say so when none are upcoming.

## Motion

Use `cubic-bezier(0.22, 1, 0.36, 1)`. Interactions take 200 to 300ms, section entrances 700ms and image reveals 950ms, once each. Content is visible without JavaScript.

- **Opening.** An open journal is written and turned above the institute's name and its four areas of work, then lifts away after about two seconds. It plays once per browser tab, is timed in CSS and never blocks input. The same journal marks the page's loading state.
- **Scrolling.** Sections rise into place, lists and photographs arrive one after another, and photographs uncover and drift slightly. The hero recedes as it leaves. A charcoal line under the masthead shows reading progress.

Disable all of it for reduced motion.

## Do's and Don'ts

### Do

- **Do** keep action targets at least 44px high.
- **Do** preserve the 3px focus outline and white separation.
- **Do** set a focal position for each slide on both wide and narrow screens.

### Don't

- **Don't** place text over faces or enlarge the archive photographs beyond their cap.
- **Don't** stretch reading paragraphs past 64ch.
