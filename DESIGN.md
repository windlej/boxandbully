---
name: Box and Bully Estates
description: "Home-raised Boxers & Olde English Bulldogges"
colors:
  umber: "#582F0E"
  saddle: "#7F4F24"
  golden: "#936639"
  tan: "#A68A64"
  taupe: "#B6AD90"
  sage-light: "#C2C5AA"
  sage: "#A4AC86"
  olive: "#656D4A"
  dark-olive: "#414833"
  forest: "#333D29"
  paper: "#FBF8F1"
  paper-soft: "#F3EFE3"
  sage-wash: "#E7E8DA"
  cream: "#F4EFE2"
typography:
  display:
    fontFamily: "Rubik, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "clamp(2.25rem, 1.4rem + 3.8vw, 4rem)"
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "-0.015em"
  headline:
    fontFamily: "Rubik, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "clamp(1.75rem, 1.25rem + 2vw, 2.75rem)"
    fontWeight: 600
    lineHeight: 1.15
  title:
    fontFamily: "Rubik, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "clamp(1.25rem, 1.1rem + 0.6vw, 1.5rem)"
    fontWeight: 600
    lineHeight: 1.15
  body:
    fontFamily: "Rubik, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Rubik, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 600
    lineHeight: 1.6
    letterSpacing: "0.08em"
rounded:
  focus: "4px"
  md: "10px"
  lg: "12px"
  pill: "999px"
spacing:
  section: "clamp(3.5rem, 8vw, 6.5rem)"
  gutter: "clamp(1.25rem, 4vw, 2.5rem)"
  gap-sm: "0.75rem"
  gap-md: "1.25rem"
  gap-lg: "2rem"
  tap: "48px"
components:
  button-primary:
    backgroundColor: "{colors.umber}"
    textColor: "{colors.cream}"
    rounded: "{rounded.md}"
    padding: "0.75rem 1.5rem"
    height: "{spacing.tap}"
  button-primary-hover:
    backgroundColor: "{colors.saddle}"
  button-secondary:
    backgroundColor: "{colors.olive}"
    textColor: "{colors.cream}"
    rounded: "{rounded.md}"
    padding: "0.75rem 1.5rem"
    height: "{spacing.tap}"
  button-secondary-hover:
    backgroundColor: "{colors.dark-olive}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.umber}"
    rounded: "{rounded.md}"
    padding: "0.75rem 1.5rem"
    height: "{spacing.tap}"
  button-small:
    padding: "0.5rem 1rem"
    height: "44px"
  card:
    backgroundColor: "{colors.paper-soft}"
    textColor: "{colors.dark-olive}"
    rounded: "{rounded.lg}"
    padding: "1.25rem 1.25rem 1.5rem"
  tag-available:
    backgroundColor: "{colors.sage}"
    textColor: "{colors.forest}"
    rounded: "{rounded.pill}"
    padding: "0.25rem 0.75rem"
    height: "2rem"
  tag-reserved:
    backgroundColor: "{colors.taupe}"
    textColor: "{colors.forest}"
    rounded: "{rounded.pill}"
    padding: "0.25rem 0.75rem"
    height: "2rem"
  tag-went-home:
    backgroundColor: "{colors.sage-wash}"
    textColor: "{colors.olive}"
    rounded: "{rounded.pill}"
    padding: "0.25rem 0.75rem"
    height: "2rem"
  input:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.forest}"
    rounded: "{rounded.md}"
    padding: "0.7rem 0.9rem"
    height: "{spacing.tap}"
---

# Design System: Box and Bully Estates

## Overview

**Creative North Star: "The Kitchen-Table Kennel"**

The site should feel like being welcomed into a warm, well-kept home by someone who knows her dogs and answers questions plainly. Surfaces are paper, not screens: warm off-white grounds, leather-and-timber ink, sage from the fields around Medical Lake. Density is comfortable and readable rather than airy or editorial; every page gives real photographs and plain prose room to breathe, then offers one clear, low-pressure next step.

The aesthetic is built on restraint with warmth. Planes separate through tonal shifts and hairline borders, never shadows or glass. Type is a single friendly sans whose hierarchy comes from weight and size, not a second display face. Photography is documentary and in-home: real dogs, real litters, real places — framed consistently at 4:5 so the grid stays calm.

Confirmed rejections: luxury-breeder gloss, marketplace urgency devices, clinical veterinary coldness, generic pet-store branding, and the cool gray / purple-gradient vocabulary of AI-generated SaaS. The design should never feel like it is selling; it should feel like it is showing.

**Key Characteristics:**
- Warm paper ground, woodland ink, sage accents
- Flat tonal layering: background shifts and 1px borders instead of shadows
- One friendly sans (Rubik) with weight-driven hierarchy
- Real photography in consistent 4:5 frames
- Generous 48px targets and 42rem prose measures
- Quiet motion: 150ms color transitions only, reduced-motion respected

## Colors

A woodland walk rendered in paper, leather, and sage. There are no cool grays, no pure white, and no pure black.

### Primary
- **Deep Umber** (#582F0E): H1 and H2 headings, primary button fill, step numbers, callout spine, wordmark. The authority color; it should feel earned rather than loud.
- **Saddle Brown** (#7F4F24): links, link hover, and primary-button hover. One step softer than umber.

### Secondary
- **Golden Straw** (#936639): focus rings, outline-button borders, trust-signal and callout left rules, FAQ markers, decorative accents. Interactive and decorative — never small body text.
- **Morning Sage** (#C2C5AA): current nav-item fill, sage section bands, photo placeholders.
- **Field Sage** (#A4AC86): available-status tags and soft highlights.
- **Olive Leaf** (#656D4A): secondary-button fill, eyebrows, muted body text, went-home tags.
- **Deep Olive** (#414833): default body text and secondary-button hover.
- **Pine Forest** (#333D29): strongest text, footer ground, reserved and available tag text.

### Neutral
- **Warm Paper** (#FBF8F1): page ground and field backgrounds.
- **Oat Paper** (#F3EFE3): soft section bands, cards, the challenge panel, outline-button hover fill.
- **Sage Wash** (#E7E8DA): went-home and quiet health tags, low-emphasis alternate fills.
- **Weathered Tan** (#A68A64): card and field borders, decorative icons. Never small text.
- **Pale Taupe** (#B6AD90): dividers, reserved tags, footer headings.
- **Cream on Dark** (#F4EFE2): text on umber and pine surfaces.

### Named Rules
**The Warm Paper Rule.** Large surfaces are never pure white or pure black. The page ground is Warm Paper; the darkest surface is Pine Forest.

**The Tan Is Decorative Rule.** Weathered Tan and Pale Taupe never carry small text on Warm Paper. They are for borders, dividers, and decorative icons only.

## Typography

**Display Font:** Rubik (with system-ui, -apple-system, Segoe UI, Roboto, sans-serif)
**Body Font:** Rubik (same stack)
**Label/Mono Font:** none — the label voice is Rubik 600, uppercase with tracking.

**Character:** One friendly workhorse. Rubik's slightly rounded terminals carry warmth without cuteness; hierarchy comes from weight, size, and spacing rather than a second family.

### Hierarchy
- **Display** (800, clamp(2.25rem, 1.4rem + 3.8vw, 4rem), 1.15, -0.015em): H1 and the wordmark; one per page.
- **Headline** (600, clamp(1.75rem, 1.25rem + 2vw, 2.75rem), 1.15): H2 section titles.
- **Title** (600, clamp(1.25rem, 1.1rem + 0.6vw, 1.5rem), 1.15): H3 card and step titles, compact section headings.
- **Body** (400, 1.0625rem on phones / 1.125rem at 900px+, 1.6): prose; keep measures at 42rem (roughly 65–75 characters).
- **Label** (600, 0.9375rem, 0.08em, uppercase): eyebrows; 0.06em in the footer. Card meta stays sentence case at 0.9375rem/500.

Headings use `text-wrap: balance`. Links are underlined at 1px with a 0.2em offset; they are never color-only.

### Named Rules
**The One Voice Rule.** One typeface across the whole site. If emphasis is needed, change weight and size — never introduce a display face.

## Layout

Mobile-first and single-column by default. The container is `min(100% - 2 × gutter, 1180px)`, with a gutter of `clamp(1.25rem, 4vw, 2.5rem)` and section padding of `clamp(3.5rem, 8vw, 6.5rem)`. Grids open up at 640px (two columns), 768px (footer), 900px (split and hero), and 1000px (three-column card grids, four-up trust signals). The hero becomes text-left / photo-right at 900px, and its photo ratio shifts from 4:5 to 5:6.

Prose is capped at 42rem; section headers at 40rem; the FAQ and deposit callout at 46rem. Density is comfortable, not airy: cards sit on a 1.25–2rem gap scale, and rhythm comes from alternating section grounds rather than rules or extra whitespace.

The header stays a single horizontal band. On phones the nav is a horizontally scrollable row with no JavaScript and no visible scrollbar; at 900px it centers and stops scrolling.

### Named Rules
**The 1180 Rule.** Content never exceeds 1180px; prose never exceeds 42rem. Wide layouts get more columns, not longer lines.

**The Alternating Ground Rule.** Section bands alternate between Warm Paper, Oat Paper, Sage Wash, and Morning Sage. Never stack two identical grounds without a heading or layout change to mark the seam.

## Elevation & Depth

This system is flat by default. There is not a single `box-shadow` in the stylesheet. Depth is conveyed by tonal layering (Warm Paper → Oat Paper → Sage Wash → Morning Sage), 1px Weathered Tan borders, and 4px Golden Straw or Deep Umber left rules on trust signals and callouts. Hover changes border and text color; it never lifts or scales.

That flatness is deliberate: it reads as a home and a printed page, not a dashboard or a marketing funnel. Adding a shadow would import a visual language the rest of the system does not use.

### Named Rules
**The Flat-By-Default Rule.** Surfaces are flat at rest and on hover. Never add shadows, glows, blurs, or glass effects; separate planes with background and border instead.

## Shapes

Corners are soft but modest. Controls (buttons, fields, nav items, FAQ rows, callouts) use 10px; containers (cards, hero photo, challenge panel) use 12px; status tags and the step-number circles are fully rounded (999px and 50%). The global focus outline is rounded to 4px. Nothing is sharp-cornered, and nothing approaches a 20px+ blob.

Borders do the structural work: 1px Weathered Tan on cards and fields, 1px Pale Taupe on the header, 2px borders on buttons (transparent unless outlined), and a 2px dashed Golden Straw border only for missing-photo placeholders. Cards and photos clip their contents with `overflow: hidden`; there is no other clipping or masking.

### Named Rules
**The Soft Corner Rule.** 10px for controls, 12px for containers, pill for status. No 0px corners and no 20px+ blobs.

## Components

### Buttons
- **Shape:** 10px radius, 2px transparent border, 48px minimum height (44px for `.btn--small`), `0.75rem 1.5rem` padding (`0.5rem 1rem` small), 1rem/600 with 1.2 line-height.
- **Primary:** Deep Umber fill, Cream text; hover Saddle Brown. One per view.
- **Secondary:** Olive fill, Cream text; hover Deep Olive. Used sparingly.
- **Outline:** transparent fill, Deep Umber text, Golden Straw 2px border; hover Oat Paper fill with Saddle Brown border and text. The default for secondary actions.
- **Block:** full width inside cards; hover and focus behave like their base variant.
- **Hover / Focus:** 150ms ease on background, color, and border. Global `:focus-visible` is a 3px Golden Straw outline at 3px offset.

### Tags
- **Style:** pill radius, 2rem minimum height, `0.25rem 0.75rem` padding, 0.875rem/600.
- **Available:** Field Sage ground, Pine Forest text.
- **Reserved:** Pale Taupe ground, Pine Forest text.
- **Went home:** Sage Wash ground, Olive Leaf text, 1px Weathered Tan border.
- **Health:** Sage Wash ground, Deep Olive text, no border.

### Cards
- **Corner Style:** 12px outer radius; the photo is flush and square inside it.
- **Background:** Oat Paper with a 1px Weathered Tan border.
- **Shadow Strategy:** none — see Elevation & Depth.
- **Border:** turns Golden Straw on hover; no lift.
- **Internal Padding:** body at `1.25rem 1.25rem 1.5rem`, 0.5rem row gap, actions pushed to the bottom with `margin-top: auto`.
- **Typography:** Deep Umber title with an underline on hover; 0.9375rem meta in Olive Leaf.

### Inputs / Fields
- **Style:** 1.5px Pale Taupe border, Warm Paper fill, 10px radius, 48px minimum height, `0.7rem 0.9rem` padding, 1rem Pine Forest text.
- **Focus:** 3px Golden Straw outline at 1px offset plus a Golden Straw border.
- **Label / Hint:** label 500 Pine Forest; hint 0.9375rem Olive Leaf. Textareas start at 9rem and resize vertically.
- **Error / Disabled:** no error styling exists yet. If added, keep it in the woodland palette and pair color with text — there is no red in this system.

### Navigation
- **Header:** Warm Paper ground with a 1px Pale Taupe bottom border. Wordmark is 1.3125rem/800 Deep Umber; the locale line is 0.8125rem/500 Olive Leaf. A small primary Inquire button sits opposite.
- **Nav links:** 44px minimum height, `0.5rem 0.875rem` padding, 10px radius, 500 Deep Olive. Hover is Oat Paper with Deep Umber text.
- **Current page:** Morning Sage fill, Deep Umber text, 600 weight.
- **Mobile:** one horizontal scrolling row, centered at 900px, never a hamburger.

### Trust signals
- **Style:** four-up at 1000px, two-up at 640px, stacked below. Oat Paper ground, 10px radius, 4px Golden Straw left border, `1.25rem 1.25rem 1.25rem 1.5rem` padding.
- **Type:** 1.125rem/600 Deep Umber label; 0.9375rem Olive Leaf copy with no bottom margin.

### Process steps
- **Style:** Oat Paper ground, 1px Weathered Tan border, 12px radius, 1.5rem padding, two-column grid (circle + text) with a 1rem gap.
- **Number:** 48px Deep Umber circle with Cream 1.25rem/700 text.
- **Type:** 600 title, body copy at default size with no bottom margin.

### FAQ
- **Style:** native `<details>`; no JavaScript. Oat Paper ground, 1px Weathered Tan border, 10px radius.
- **Summary:** 48px minimum height, 600 Deep Umber, marker removed.
- **Marker:** Golden Straw `+` at 1.5rem; swaps to an en dash when open.
- **Body:** `1.25rem` bottom padding; the final paragraph loses its margin.

### Inquiry challenge and form
- **Challenge:** Oat Paper panel, 1px Weathered Tan border, 12px radius, clamp padding. Answers are a two-column grid on phones and four columns at 640px, using outline buttons.
- **Feedback:** 500 Deep Umber, minimum 1.5em height, live region. A wrong answer gets a Deep Umber strikethrough.
- **Form:** 1.25rem gap, 40rem maximum width. Contact methods are Oat Paper rows with 1.125rem/600 links.
- **Honeypot:** positioned off-screen, never `display: none`.

### Photo frames
- **Ratio:** 4:5 by default and in splits; the hero is 4:5 on phones and 5:6 at 900px.
- **Shape:** 10px radius (12px hero); square inside cards.
- **Behavior:** `object-fit: cover` inside an `aspect-ratio` wrapper. Hugo serves WebP and JPEG at 480/800/1200px with explicit width and height.
- **Missing photo:** Morning Sage block with a 2px dashed Golden Straw border and a labeled placeholder — never a broken image or stock substitute.

### Motion
- **Transitions:** 150ms ease on background-color, color, and border-color only.
- **Scroll:** smooth by default, switched to auto under `prefers-reduced-motion: reduce`.
- **Rejected:** entrance animations, parallax, hover lift, autoplay, and anything that moves without a state change.

## Do's and Don'ts

### Do:
- **Do** define new colors, radii, and spacing in `:root` and consume the tokens everywhere.
- **Do** separate planes with Warm Paper / Oat Paper / Sage Wash / Morning Sage and 1px Weathered Tan borders.
- **Do** keep one Deep Umber primary action per view and make every other action outline.
- **Do** keep 48px touch targets (44px compact) and 42rem prose measures.
- **Do** use 4:5 photo frames and real in-home photography; label placeholders instead of stretching stock.
- **Do** use `text-wrap: balance` on headings and honor `prefers-reduced-motion`.
- **Do** keep status language plain: Available, Reserved, Went home.

### Don't:
- **Don't** add shadows, glows, glassmorphism, gradients, or purple/blue AI palettes.
- **Don't** use Weathered Tan or Pale Taupe for small text on Warm Paper.
- **Don't** use pure white (#fff) or pure black (#000) for large surfaces.
- **Don't** introduce a second typeface or set body copy in all caps.
- **Don't** use urgency devices: countdowns, "only X left", sale banners, or pressure badges.
- **Don't** invent testimonials, awards, health results, pricing, or contact details in visual mockups.
- **Don't** exceed 1180px content width or the 42rem prose measure.
- **Don't** use stock or generic puppy imagery where a real dog or place photo exists.
