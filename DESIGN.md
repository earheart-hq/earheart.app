---
name: Earheart
description: One Thread. Ink and paper bands crossed by a single red line that draws the page as you scroll.
colors:
  ink: "#131313"
  paper: "#F2F0EB"
  accent: "#E5364E"
  accent-on-ink: "#F0667A"
  rec: "#D1344B"
  rec-deep: "#C8102E"
  ok: "#1C7C5A"
  mint: "#6FCF9F"
  card: "#161618"
  card-line: "#26262A"
  line-ink: "#5A5853"
  line-paper: "#B9B5AB"
  on-ink-1: "#C9C7C2"
  on-ink-2: "#A8A6A1"
  on-ink-3: "#8A867D"
  on-paper-2: "#55524C"
typography:
  display:
    fontFamily: "Archivo, 'Arial Narrow', Arial, sans-serif"
    fontSize: "clamp(50px, 9.6vw, 150px)"
    fontWeight: 800
    lineHeight: 0.82
    letterSpacing: "-0.075em"
  headline:
    fontFamily: "Archivo, 'Arial Narrow', Arial, sans-serif"
    fontSize: "clamp(40px, 6.4vw, 100px)"
    fontWeight: 800
    lineHeight: 0.82
    letterSpacing: "-0.075em"
  title:
    fontFamily: "Archivo, 'Arial Narrow', Arial, sans-serif"
    fontSize: "clamp(22px, 2.1vw, 30px)"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.075em"
  lead:
    fontFamily: "Archivo, 'Arial Narrow', Arial, sans-serif"
    fontSize: "clamp(20px, 1.8vw, 26px)"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  ui:
    fontFamily: "Archivo, 'Arial Narrow', Arial, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.45
  body:
    fontFamily: "'IBM Plex Mono', ui-monospace, 'SFMono-Regular', Menlo, monospace"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "'IBM Plex Mono', ui-monospace, 'SFMono-Regular', Menlo, monospace"
    fontSize: "12px"
    fontWeight: 400
    letterSpacing: "0.1em"
rounded:
  kbd: "6px"
  tile: "9px"
  badge: "12px"
  tag: "15px"
  card: "20px"
  recorder: "22px"
  pill-sm: "22px"
  pill-md: "28px"
  pill-lg: "30px"
  pill-dl: "32px"
  pill-rec: "34px"
spacing:
  gap-xs: "8px"
  gap-sm: "14px"
  gap-head: "28px"
  pad-sm: "20px"
  pad-md: "32px"
  pad: "48px"
  section-y-sm: "72px"
  section-y: "104px"
components:
  pill-paper:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill-lg}"
    height: "60px"
    padding: "0 34px"
  pill-paper-hover:
    backgroundColor: "#FFFFFF"
  pill-line:
    backgroundColor: "transparent"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill-lg}"
    height: "60px"
    padding: "0 34px"
  pill-sm:
    typography: "{typography.label}"
    rounded: "{rounded.pill-sm}"
    height: "44px"
    padding: "0 20px"
  pill-md:
    typography: "{typography.label}"
    rounded: "{rounded.pill-md}"
    height: "56px"
    padding: "0 30px"
  pill-dl:
    rounded: "{rounded.pill-dl}"
    height: "64px"
    padding: "0 30px"
  pill-rec:
    backgroundColor: "{colors.rec-deep}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill-rec}"
    height: "68px"
    padding: "0 36px"
  pill-rec-hover:
    backgroundColor: "#B50E29"
  feature-card:
    backgroundColor: "{colors.card}"
    textColor: "{colors.paper}"
    rounded: "{rounded.card}"
    padding: "0 24px 26px"
  recorder-bar:
    backgroundColor: "#FFFFFF"
    textColor: "{colors.ink}"
    rounded: "{rounded.recorder}"
    padding: "8px 18px 16px"
  ink-panel:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    padding: "26px 28px 30px"
    height: "190px"
  tag:
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.tag}"
    padding: "7px 11px"
  tag-ok:
    textColor: "{colors.mint}"
  tag-fill:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
  chip:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "20px"
    padding: "8px 14px 8px 9px"
  tone-button:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill-sm}"
    height: "44px"
    padding: "0 20px"
  tone-button-pressed:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  badge:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.badge}"
    padding: "5px 10px"
---

# Design System: Earheart

## Overview

**Creative North Star: "One Thread"**

The page is a stack of full-width bands, ink and paper, and one red line runs through all of them. The line is the product's argument made visible: speech goes in tangled and comes out straight. It knots itself over the word "messy" in the hero, settles into a wave, flattens under "clean", runs into the recorder demo, performs each feature as a small drawing, frames the cleanup demo, strings the model list like a cable, draws a computer, a question mark, the release dots, and stops in a heart. Nothing else on the page is decorative. Every illustration is that line.

Around the line the system is deliberately blunt. Two surfaces, one very heavy uppercase grotesque set tight enough to read as a block, and a typewriter mono for everything explanatory. Surfaces are flat; the only object that floats is the recorder bar, because in the product it floats too. Colour is rationed by meaning: red is the thread and the act of recording, green is a good result, everything else is ink, paper and their greys. There is one theme. The page does not switch to a light or dark variant, because it is already both.

The thread is a desktop device. It is computed in JavaScript from anchors measured in the live layout and revealed by scroll, and it only exists from 900px up. Below that the page is built to stand without it: the drawn glyphs, the question mark and the heart are removed rather than faked, and the computer becomes two plain red frames.

**Key Characteristics:**
- Full-bleed ink and paper bands, mostly alternating, with no page container.
- A single 3px red line, round-capped, drawn through the layout and scrubbed by scroll.
- Archivo 800 uppercase at -0.075em tracking for every display line, .82 line-height on headlines.
- IBM Plex Mono for labels and explanatory copy.
- Flat surfaces, hairline rules, one floating object.
- Section openers of a mono kicker plus a ghost outline numeral, taken from the user-approved comp.
- Motion is on by default for every visitor; the page's own pause control stops all of it.

## Colors

Two neutrals carry the page and one red carries the idea; green appears only where something went right.

### Primary
- **Thread Red** (`accent`): the thread, its tip and its node dots; the focus ring; the link underline in the contact list; the highlighted selection in the editing card; the "Earheart" bar in the speed comparison. Below 900px it also frames the computer and underlines "clean" in the hero, standing in for the missing line.
- **Thread Red on Ink** (`accent-on-ink`): the lighter red for red text on ink surfaces, used for the spoken command in the editing card and the FAQ summary hover. It exists for contrast: 6.1:1 on ink against 4.4:1 for Thread Red.

### Secondary
- **Record Red** (`rec`): the recording state. The recorder's status dot, its waveform bars, and the dot in the header Download pill.
- **Record Red Deep** (`rec-deep`): the fill of the one "Try live" record pill, with paper text (5.2:1). It also backs white text in the text selection and the skip link, where Thread Red would fall short of 4.5:1.

### Tertiary
- **Delivered Green** (`ok`): a filled dot or check disc meaning done. The recorder's "Pasted" state, the check on each cleanup chip, the "Your computer" dot.
- **Corrected Mint** (`mint`): the green for text and outlines on ink. Corrected words in the demo and the accuracy card, and the outlined "your voice" tag.

### Neutral
- **Ink** (`ink`): the dark band, the sticky header, the footer, the demo text panel, and all text on paper.
- **Paper** (`paper`): the light band, the primary pill fill, and all primary text on ink.
- **Card Ink** (`card`) and **Card Line** (`card-line`): the feature card fill and its 1px border, one step off the ink band.
- **Ink Rule** (`line-ink`) and **Paper Rule** (`line-paper`): hairline dividers on ink and on paper, also tag and kbd outlines.
- **On Ink 1 / 2 / 3** (`on-ink-1`, `on-ink-2`, `on-ink-3`): body copy, kickers and dates, and the quietest text on ink (struck-out words, hero meta). All three pass 4.5:1 on ink and on Card Ink.
- **On Paper 2** (`on-paper-2`): secondary text on paper (6.8:1).

### Named Rules
**The One Thread Rule.** Thread Red belongs to the line and to the few marks that stand in for it. It is never a surface fill for a section, a card or a button.

**The Two Reds Rule.** Recording has its own reds. The record pill and the recorder's dot and waveform use Record Red and Record Red Deep, not Thread Red, so "this is recording" and "this is the thread" never read as the same signal.

**The Red Text Rule.** Red text on ink uses Thread Red on Ink. Thread Red itself is for strokes, underlines and bars.

**The Green Means Done Rule.** Green and mint mark an outcome: delivered, corrected, kept. They are never used for emphasis or decoration.

## Typography

**Display Font:** Archivo, variable 400 to 800 (with 'Arial Narrow', Arial, sans-serif)
**Body Font:** IBM Plex Mono 400 (with ui-monospace, 'SFMono-Regular', Menlo, monospace)
**Label/Mono Font:** IBM Plex Mono 400 and 500

Both families are self-hosted in `public/assets/fonts/` as latin subsets; only Archivo is preloaded.

**Character:** A poster grotesque set so tight and heavy that each headline reads as one dark shape, answered by a small, even typewriter voice that explains it. The contrast between shouting and annotating is the whole pairing.

### Hierarchy
- **Display** (800, clamp(50px, 9.6vw, 150px), line-height .82, tracking -0.075em, uppercase): the hero headline only. Below 900px it scales at 17vw.
- **Headline** (800, clamp(40px, 6.4vw, 100px), .82, -0.075em, uppercase): section headings. Two neighbours exist: clamp(40px, 6vw, 92px) for the first section and clamp(40px, 7.2vw, 112px) for the features and download sections.
- **Title** (800, clamp(22px, 2.1vw, 30px), uppercase, same tracking): row titles, FAQ questions, contact links. Feature card titles step up to clamp(28px, 2.8vw, 40px); fact titles sit at 22px. The same voice sets the wordmark (26px), the "Works with:" plate and the footer wordmark (21.5vw).
- **Lead** (500, clamp(20px, 1.8vw, 26px), line-height 1.3, tracking -0.01em, sentence case): the hero paragraph. Archivo 500 also sets the large pills (19px) and the cleanup demo's output line (clamp(22px, 2.1vw, 30px), 1.2, -0.02em).
- **UI** (400, 17px, line-height 1.45; 16px below 900px): the page default. In practice it carries demo content: the transcript in the ink panel (23px/1.38), the recorder's text, the correction and rewrite examples in the cards.
- **Body** (IBM Plex Mono 400, 14px, line-height 1.55): all explanatory copy, including section intros, card descriptions and FAQ answers. Measures are capped between 360px and 620px.
- **Label** (IBM Plex Mono 400, 12px, tracking .1em, uppercase): navigation, small and medium pills, tags, chips, badges, dates, kickers, footer.

### Named Rules
**The Block Rule.** Display type is always Archivo 800, uppercase, at -0.075em tracking. Headlines stack at line-height .82; single-line titles sit between .95 and 1. Scale it; do not loosen the tracking, lighten it or set it in sentence case.

**The Annotation Rule.** Copy that explains is set in IBM Plex Mono at 14px. Archivo in sentence case is not a paragraph voice: it appears in the hero lead, in large pill labels, and in demo content such as the transcript, the app names and the dictionary words.

## Layout

There is no page container. Every section is a full-width band with a horizontal padding of 48px (32px at 1180px and below, 20px below 900px) and a vertical padding of 104px (72px below 900px). Bands mostly alternate between ink and paper, but not strictly: the hero and the footer are ink, the first section and the marquee strip are both paper, FAQ runs into GitHub ink to ink, and download runs into the footer the same way. Two sections, GitHub and download, open with a 1px rule in a warm dark grey along their top edge; the marquee strip is bounded by 1px ink rules.

Inside a band the default arrangement is a two-column split built with flex: a text column (basis 360 to 460px) holding kicker, headline and intro stacked at a 28px gap, and a demonstration column (basis 420 to 560px), with 48 to 80px between them. The split wraps freely below 900px and is locked to one row from 900px up, which is what gives the thread stable anchors. The features section is the exception: a three-column grid of cards with a 36px by 32px gap, collapsing to auto-fit columns of at least 300px below 900px.

Each numbered section opens with a mono kicker ("01 / What it does") above its headline and a ghost numeral in the top right corner: Archivo 800 at clamp(96px, 15vw, 220px), transparent fill, 1.5px outline in the opposite surface colour at 10 to 14% opacity. Both come from the user-approved comp and are a deliberate part of this page's structure.

The header is a sticky ink bar (14px vertical padding) with the wordmark, two mono links and two small pills; below 900px the links and the secondary pill are dropped. Anchored sections carry a 72px scroll margin to clear it. The footer is ink: a blurb and two mono link columns, a base line, then the wordmark set at 21.5vw and cropped by the bottom edge.

Breakpoints are 420px, 900px and 1180px. The 900px line is the important one: above it the thread draws and columns hold; below it the thread, the glyph zones, the question mark, the heart column and the "scroll to follow the thread" hint are all removed.

## Elevation & Depth

The system is flat. Depth comes from the band alternation and from one-step tonal changes (Card Ink on Ink, a white recorder on paper), not from shadows. A fixed monochrome grain (fractal noise, 6% opacity, overlay blend) sits over the whole page so the two surfaces read as material rather than as flat fills.

The thread carries a faint under-stroke: a copy of the path in ink at 20% opacity, offset 3px right and 5px down. It belongs to the thread and is not a general shadow style.

### Shadow Vocabulary
- **Floating recorder** (`box-shadow: 0 22px 50px rgba(19, 19, 19, .18)`): the recorder bar only. It also bobs 5px either side of rest on a 5.5s loop.

### Named Rules
**The One Floating Object Rule.** Only the recorder bar casts a shadow, because it is the one thing that floats in the product. Everything else sits on its band.

## Shapes

Two shape families. Interactive and status elements are fully rounded: pills take a radius of half their height (22, 28, 30, 32 and 34px for the five sizes), tags 15px, chips 20px, badges 12px, dots are circles. Containers are softly rounded or square: feature cards 20px, the recorder 22px, marquee tiles 9px, kbd 6px, while the ink panel, the bands and the dividers have square corners.

Lines are thin and structural: 1px rules between rows and facts, 1px outlines on cards, tags and line pills, a 1.5px outline on tiles and ghost numerals. The thread is the only heavy line, 3px with round caps and joins, and its right-angle turns are rounded at 28px (20 to 30px where it frames something). The FAQ toggle is a plus made of two 18px by 4px bars that rotates 45 degrees when open. Icons are stroked line icons at 2.5 to 4px with round caps, in the same hand as the thread.

## Components

### Pills
Confident and plain: a solid shape with a label, no icon chrome beyond a download arrow or a record dot.
- **Shape:** fully rounded at half height. Five sizes: sm (44px tall, 0 20px), md (56px, 0 30px), lg (60px, 0 34px, Archivo 500 19px), dl (64px, 0 30px, mono 14px with a secondary note in On Paper 2), rec (68px, 0 36px, display voice at 24px).
- **Paper:** Paper fill, Ink text, weight 500. The primary action. Hover brightens the fill to white.
- **Line:** transparent with a 1px mid-grey outline and Paper text. The secondary action. Hover takes the outline to Paper.
- **Record:** Record Red Deep fill, Paper text, a 10px Paper dot. Used once, for "Try live". Hover darkens the fill.
- **Hover / Focus:** every pill lifts 2px on hover over .25s with the page ease `cubic-bezier(.16, 1, .3, 1)` and returns on press. Focus is the global ring: 2px Thread Red, 3px offset.

### Tags and chips
- **Tag:** a mono label in a 1px Ink Rule outline, 15px radius, 7px 11px. Variants: off (dimmed outline and On Ink 3 text), ok (Corrected Mint outline and text with a check), fill (Paper fill, Ink text).
- **Chip:** an Ink capsule (20px radius) with a 20px Delivered Green check disc and a mono label. Chips pop in one after another when the demo reaches its final step.
- **Word:** a dictionary entry, Archivo 500 14px on a slightly lifted dark fill, 16px radius; the "add" variant is a dashed outline.
- **Badge:** a small Paper capsule with Ink mono text ("In use", "Latest").

### Feature cards
- **Corner Style:** softly rounded (20px).
- **Background:** Card Ink with a 1px Card Line border.
- **Shadow Strategy:** none; see Elevation & Depth.
- **Internal Padding:** 0 24px 26px, with a 128px glyph zone on top where the thread draws that feature. Below 900px the glyph zone is removed and the padding becomes 24px 20px 26px.
- **Content order:** glyph zone, mono label, display title, mono description, then a small proof (speed bars, tags, corrections, dictionary words, a rewrite).

### Recorder bar
The product's own floating bar, rebuilt in HTML. White, 22px radius, 1px warm grey border, the one shadow in the system. A grip, then a row: status dot, state label, a middle zone, a mono timer, and controls. It cycles through three states and each changes the dot and the middle zone: Listening (Record Red dot, animated waveform bars), Transcribing (grey dot, progress bar), Pasted (Delivered Green dot, the cleaned text).

### Ink panel
A square-cornered Ink block on the paper band standing for "any text field, any app". A mono label, then the transcript at 23px in three states that match the recorder: raw speech in On Ink 2 with a blinking caret, the edit pass with removed words struck through in On Ink 3 and fixes in Corrected Mint, then the final text in Paper at weight 500.

### Tone buttons
A segmented choice on paper. Each is a 44px pill with a 1px Ink outline and a mono label; hover tints the fill with 8% ink; the pressed button inverts to Ink fill with Paper text. State is carried by `aria-pressed`.

### FAQ items
Native `details`. The top of the list is a 1px Paper rule; each item ends in a 1px Ink Rule. The question is title-size display type with the drawn plus at the right; hover turns the question Thread Red on Ink. The answer is mono body in On Ink 1, capped at 620px.

### Rows
- **Model rows:** a display title over a mono line, 24px vertical padding, 1px Ink Rule above each and below the last, with an optional badge at the right. From 900px up each row gets a 9px node on the thread, filled red for the model in use.
- **Version rows:** 56px links in the label voice with the tag, an optional "Latest" badge and a right-aligned date. The latest row is Paper and weight 500; the rest are On Ink 1. Each sits on a thread dot.
- **Fact and contact rows:** on paper, a 1px Ink rule above each. Contact links are title-size display type with a 2.2px Thread Red underline.

### Navigation
Header links and footer links are mono labels in Paper with no underline until hover (underline offset 5px). Tap targets are at least 44px tall.

### The thread
One SVG path laid over the whole page, built from elements marked as anchors, rebuilt on resize, font load and any change in page height. Scroll reveals it: the drawn length follows the point 72% down the viewport, eased toward its target, with flat stretches given their own band of scroll so loops and horizontal runs draw gradually. A 7px red tip with a soft halo rides the end of the line. Node dots (6 to 9px, red or ink with a red ring) mark the start, the recorder, each model, each release and the end. With motion off the whole line is shown at once.

### Marquee
A paper strip with an ink "Works with:" plate pinned at the left and a list of app names sliding past on a 40s linear loop. Each name is preceded by a 34px outlined tile tilted 5 degrees alternately left and right. With motion off the strip becomes a static, horizontally scrollable list.

### Motion
Four things move on their own: the scroll-scrubbed thread, the three-step demo (4.2s, 2s, 4.2s), the marquee, and the bobbing word stream that feeds the recorder. All of them stop under `prefers-reduced-motion` and when the page's "Pause motion" button sets `data-motion="off"`; the demo then rests on its finished state and "Try live" steps it by hand.

## Do's and Don'ts

### Do:
- **Do** build pages from full-width Ink and Paper bands, alternating them where the content allows.
- **Do** set every display line in Archivo 800, uppercase, -0.075em tracking, with .82 line-height on stacked headlines.
- **Do** set explanatory copy in IBM Plex Mono 14px/1.55 and labels in IBM Plex Mono 12px uppercase at .1em.
- **Do** draw illustration with the thread: one 3px red line with round caps, computed from anchors in the layout.
- **Do** make every surface complete without the thread, since it is absent below 900px.
- **Do** use Thread Red on Ink for red text on ink surfaces.
- **Do** keep Record Red for recording state, and green and mint for delivered or corrected results.
- **Do** stop every self-running animation under `data-motion="off"`. Motion is on by default, including for visitors with `prefers-reduced-motion` (owner decision, December 2026); the "Pause motion" button is the opt-out.
- **Do** keep interactive targets at 44px or taller.

### Don't:
- **Don't** add a second accent hue. The palette is ink, paper, red and a green that means done.
- **Don't** use Thread Red as a fill for a band, a card or a button.
- **Don't** set display type in sentence case, at a lighter weight or with looser tracking.
- **Don't** put a shadow on anything except the floating recorder bar.
- **Don't** attempt the thread below 900px. The only stand-ins there are the red frames of the computer and the red underline on "clean".
- **Don't** add a light or dark theme toggle. The page is single-theme.
- **Don't** introduce a third typeface.
