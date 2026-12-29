---
name: iCurrency web
description: Every currency pair printed as a banknote; the rate engraved on tinted paper over a dark counter.
colors:
  ink: "#1a2230"
  ink-70: "rgba(26,34,48,.72)"
  ink-45: "rgba(26,34,48,.45)"
  ink-20: "rgba(26,34,48,.2)"
  counter: "#1d2731"
  counter-text: "#f3f0e9"
  counter-nav: "#cfd6df"
  counter-foot: "#aeb6c0"
  counter-foot-link: "#dfe4ea"
  amber: "#f5a623"
  amber-hover: "#ffb94a"
  warm-white: "#fbf7ef"
  paper: "color-mix(in oklab, var(--tint) 11%, #fbf7ef)"
  paper-verso: "color-mix(in oklab, var(--tint2) 7%, #fbf7ef)"
  field: "color-mix(in oklab, var(--tint) 5%, #fff)"
  line: "color-mix(in oklab, var(--tint) 55%, rgba(26,34,48,.2))"
  tint-eur: "#e07a2f"
  tint-usd: "#3f7a4e"
  tint-gbp: "#6e4b8f"
  tint-jpy: "#4a6fa5"
  tint-thb: "#b83a3a"
  tint-btc: "#e0862f"
typography:
  display:
    fontFamily: "Gabarito, Figtree, sans-serif"
    fontSize: "clamp(5rem, 15vw, 6rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.035em"
    fontFeature: "tabular-nums"
  display-long:
    fontFamily: "Gabarito, Figtree, sans-serif"
    fontSize: "clamp(3rem, 10.5vw, 4.6rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.035em"
    fontFeature: "tabular-nums"
  display-xlong:
    fontFamily: "Gabarito, Figtree, sans-serif"
    fontSize: "clamp(2.2rem, 8vw, 3.6rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.035em"
    fontFeature: "tabular-nums"
  headline:
    fontFamily: "Gabarito, Figtree, sans-serif"
    fontSize: "clamp(20px, 3.6vw, 30px)"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Gabarito, Figtree, sans-serif"
    fontSize: "clamp(18px, 2.6vw, 21px)"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.01em"
  unit:
    fontFamily: "Gabarito, Figtree, sans-serif"
    fontSize: "clamp(18px, 3vw, 22px)"
    fontWeight: 700
    lineHeight: 1.1
  field-numeral:
    fontFamily: "Gabarito, sans-serif"
    fontSize: "24px"
    fontWeight: 700
    lineHeight: 1.2
    fontFeature: "tabular-nums"
  body:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.55
  body-small:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.25
  label:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 600
    letterSpacing: "0.14em"
    fontVariation: "all-small-caps"
  serial:
    fontFamily: "Gabarito, Figtree, sans-serif"
    fontSize: "13px"
    fontWeight: 700
    letterSpacing: "0.1em"
    fontVariation: "all-small-caps, tabular-nums"
  microprint:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "9.5px"
    fontWeight: 400
    letterSpacing: "0.2em"
    fontVariation: "all-small-caps"
rounded:
  frame: "2px"
  note: "4px"
  field: "6px"
  wordmark: "7px"
  box: "8px"
  appicon: "16px"
  pill: "999px"
  portrait: "50%"
spacing:
  xxs: "6px"
  xs: "8px"
  sm: "10px"
  md: "12px"
  lg: "16px"
  xl: "22px"
  xxl: "28px"
  section: "30px"
  sheet-gap: "22px"
  note-pad-y: "clamp(22px, 4vw, 40px)"
  note-pad-x: "clamp(18px, 4vw, 44px)"
  gutter: "clamp(16px, 4vw, 40px)"
components:
  note-recto:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.note}"
    padding: "clamp(22px,4vw,40px) clamp(18px,4vw,44px)"
  note-verso:
    backgroundColor: "{colors.paper-verso}"
    textColor: "{colors.ink}"
    rounded: "{rounded.note}"
    padding: "clamp(22px,4vw,40px) clamp(18px,4vw,44px)"
  button-get-app:
    backgroundColor: "{colors.amber}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "7px 12px"
  button-get-app-hover:
    backgroundColor: "{colors.amber-hover}"
    textColor: "{colors.ink}"
  button-go:
    backgroundColor: "{colors.ink}"
    textColor: "#ffffff"
    rounded: "{rounded.pill}"
    padding: "11px 20px"
  field-amount:
    backgroundColor: "{colors.field}"
    textColor: "{colors.ink}"
    typography: "{typography.field-numeral}"
    rounded: "{rounded.field}"
    padding: "12px 14px"
  portrait:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.portrait}"
    size: "64px"
  appbox:
    backgroundColor: "color-mix(in oklab, #f5a623 10%, transparent)"
    textColor: "{colors.ink}"
    rounded: "{rounded.box}"
    padding: "18px"
  bar:
    backgroundColor: "{colors.counter}"
    textColor: "{colors.counter-text}"
    padding: "14px clamp(16px,4vw,40px)"
---

# Design System: iCurrency web

## Overview

**Creative North Star: "The Banknote"**

Every page is a printed note for one currency pair, laid on the dark navy counter of an exchange booth. The paper is never neutral: it takes a light tint of the base currency's most common note colour over warm white, so EUR pages read faintly orange, USD faintly green, THB faintly red. Security-printing furniture gives the page its trust: crop marks at the corners, a double hairline frame inset from the edge, guilloché rosettes in the corners and a woven border band at top and bottom, all drawn in ink at low opacity so they are felt rather than read. The rate itself is the matter of the page, set in Gabarito ExtraBold at display scale with tabular figures and tight tracking, the way a denomination is engraved rather than displayed.

Density is editorial, not dashboard: one column, a 780px sheet, generous note padding, and ruled rows (hairlines, never cards) for tables and lists. Prose is Figtree at 17px; labels are small-caps with wide tracking, as on printed forms. The one signal colour is the brand amber, and it appears in exactly three roles: the "Get the app" pill on the counter, the equals sign and converter arrow, and the live point on the chart. Change over time is a drawn mark (a small filled triangle plus the words "up"/"down"), never a green or red fill. The site is code-led: all ornament is generated SVG used as a CSS mask, so it inherits the ink colour and the tint of the page.

**Key Characteristics:**
- Tinted paper per base currency (11% tint on the recto, 7% of the target tint on the verso) over a flat navy counter.
- Registration furniture: crop marks, double hairline frame, guilloché corners and border band, serial line, microprint footer.
- Monumental tabular numeral in Gabarito 800; prose in Figtree; small-caps labels with .14em tracking.
- Single-signal discipline: amber for the primary action, the equals/arrow and the live chart point only.
- State as mark, not hue: up/down triangles in ink.
- Ruled rows and hairlines instead of cards; nothing inside the note touches the frame.
- Round flags in engraved concentric "portrait" frames stand in for the figures on a banknote.

## Colors

A near-black navy ink on warm tinted paper, surrounded by a navy counter; one amber signal.

### Primary
- **Counter Navy** (`counter`): the page ground, header bar, and footer. It is the app's deep navy brought to the web; the note sits on it like money on a booth counter. Text on the counter is Counter Cream (`counter-text`) for the wordmark, Counter Nav (`counter-nav`) for links, Counter Foot (`counter-foot`, links `counter-foot-link`) for the small-print footer.
- **Signal Amber** (`amber`, hover `amber-hover`): the only chromatic accent. Used for the "Get the app" pill in the bar, the `=` after "1 EUR", the converter arrow, the live point on the chart, text selection, and the focus ring. The app panel's background is amber at 10% over the paper.

### Neutral
- **Ink** (`ink`): all type and all drawn marks on paper, including the chart line and the change-mark triangle. Three alphas carry the hierarchy: **Ink 70** (`ink-70`, .72) for secondary text, labels, units and the denomination code; **Ink 45** (`ink-45`) for the crop marks and the microprint; **Ink 20** (`ink-20`) is the base of the hairline mix.
- **Warm White** (`warm-white`): the paper base. Never shown pure; it always carries a tint.
- **Paper** (`paper`): `color-mix(in oklab, var(--tint) 11%, #fbf7ef)`; the recto ground and the portrait ring. `--tint` is set per page on `<body>` from the base currency.
- **Paper Verso** (`paper-verso`): the target currency's tint at 7%; the second, quieter note on the pair page (travel notes, FAQ, related rates).
- **Field** (`field`): the base tint at 5% over pure white, for the converter input/output so they read as a slightly brighter engraved panel.
- **Hairline** (`line`): the base tint at 55% over Ink 20; every rule on the page (frame, masthead rule, table rows, list rows, FAQ rows, chart axis, dashed app box border). Because it mixes with the tint, rules are warm on EUR pages and cool on USD pages without any extra token.
- **Tints** (`tint-*`): the most common banknote colour per currency, from `src/tints.mjs` (EUR orange, USD green, GBP purple, JPY blue, THB red, BTC orange, and ~100 more). Unlisted codes get a deterministic `hsl(h 38% 42%)` from the code's characters. Index pages use fixed tints (currencies blue `#3a63a8`, travel teal `#2f8a7a`, 404 purple `#6e4b8f`); the home uses EUR/USD.

### Named Rules
**The One Signal Rule.** Amber is the only hue that is not ink or paper. It marks the primary action, the equals/arrow, and the live point; it never fills a chart, a table cell, a badge, or a change indicator.

**The Mark Not Hue Rule.** Direction and change are drawn in ink: a filled triangle (up `M5 1 9 9H1z`, down `M5 9 1 1h8z`) and the words "up/down x% over 30 days". No green/red anywhere on the paper.

**The Paper Is Never Neutral Rule.** Every note carries its currency's tint at 11% (recto) or 7% (verso). A pure white or grey surface does not exist in this system; even the input field carries 5% tint.

## Typography

**Display Font:** Gabarito (with Figtree, sans-serif), self-hosted TTF at 700 and 800 only
**Body Font:** Figtree (with system-ui, sans-serif), self-hosted TTF at 400, 500, 600, 700
**Label/Mono Font:** none distinct; small-caps labels use Figtree 600, the serial line uses Gabarito 700, numerals rely on `font-variant-numeric: tabular-nums`

**Character:** Gabarito's heavy rounded geometry does the engraving: numerals, titles, the wordmark, units, serial. Figtree carries everything that is read as prose. The pairing is the app's own 2026 type system; the web only adds the small-caps and tabular behaviours of printed forms.

### Hierarchy
- **Display** (800, `clamp(5rem,15vw,6rem)`, line-height 1, tracking -.035em, tabular): the rate numeral `.num`. Two size classes keep long rates on one line: `.num.long` for 7–9 characters (`clamp(3rem,10.5vw,4.6rem)`) and `.num.xlong` for 10+ (`clamp(2.2rem,8vw,3.6rem)`). The denomination code beside it (`.code`) is Gabarito 800 at `clamp(1.1rem,3vw,1.5rem)` in Ink 70, baseline-aligned.
- **Headline** (800, `clamp(20px,3.6vw,30px)`, 1.1, -.01em): the masthead `h1` ("Euro to Thai Baht"), centred, balanced wrapping.
- **Title** (800, `clamp(18px,2.6vw,21px)`, 1.1): section `h2` (Last 90 days, tables, Questions, Other rates), 30px above, 10px below.
- **Unit** (700, `clamp(18px,3vw,22px)`, Ink 70): the "1 EUR =" line above the numeral; the `=` is amber.
- **Field numeral** (700, 24px/1.2, tabular): the converter input and output.
- **Body** (400, 17px/1.55): prose, tips, FAQ answers; lead paragraphs 19px in Ink 70 at max 60ch.
- **Body small** (14px/1.25, Ink 70): secondary lines in list rows, legend, footer, app-box copy (15px).
- **Label** (600, 14px, .14em, all-small-caps, Ink 70): the `.cap` caption under portraits (12px there) and above converter fields (12px), table headers (.1em).
- **Serial** (Gabarito 700, 13px, .1em, small-caps, tabular, Ink 70): "No. EUR-THB · Printed Tue, 29 Dec 2026 08:00 UTC".
- **Microprint** (9.5px, .2em, small-caps, Ink 45, one line, overflow hidden, `aria-hidden`): the security-strip disclaimer along the note's bottom edge; decorative, duplicated in readable size in the footer.

### Named Rules
**The Engraved Numeral Rule.** Every number that a traveller compares is Gabarito with tabular figures: the rate, the inverse, the converter, the table cells, the list-row rates, the serial. Figtree never sets a rate.

**The Small-Caps Label Rule.** Labels are real small caps (`font-variant-caps: all-small-caps`) with .1–.2em tracking, never uppercase transforms, and they only label something that sits directly beneath or beside them (a field, a portrait, a column).

## Layout

One column on a dark counter. The `.sheet` is a grid with 22px gaps, max-width 780px, centred, with `8px clamp(10px,3vw,28px) 40px` padding; the header bar and footer share the 780px measure with `clamp(16px,4vw,40px)` gutters. Each `.note` is a full-width article with `clamp(22px,4vw,40px)` vertical and `clamp(18px,4vw,44px)` horizontal padding; the frame is drawn 9px inside the note's edge, so content always clears it.

Inside the note the rhythm is 6/8/10/12/16/18/22/28/30px: 6px between a label and its field, 8px under the numeral, 10px panel gaps, 12px masthead gap, 16px above the serial line, 18px masthead rule padding, 22px below the masthead and the denomination, 28px column gap between twin tables, 30px above section titles. Row padding in tables and lists is 9px vertical.

Two-column arrangements (twin conversion tables, `.grid.two`, `.grid.list`, home `.minis`) use `1fr 1fr` with a 28px column gap on desktop. The converter panel is `minmax(0,1fr) auto minmax(0,1fr)` (field, arrow, field) capped at 560px and centred. The masthead is `auto 1fr auto` with portraits in the corners and the title centred.

One breakpoint at 600px: all two-column grids collapse to one column; the third column of the wide currency table hides; portrait captions hide and portraits shrink to 50px (flag 42px); the masthead gap drops to 8px; the app box stacks with a 56px icon; the bar hides its text links and keeps the amber pill. The numeral's clamp already lands at 5rem on a 390px viewport and 6rem from about 640px up.

## Elevation & Depth

Hybrid: the counter is flat and the note is the single lifted object. Depth is reserved for "a physical thing on a surface": the note's shadow, the app icon's shadow, the inset of the engraved field. Everything else is tonal: hairlines, tint, and ink opacity.

### Shadow Vocabulary
- **Note on counter** (`box-shadow: 0 30px 50px -28px rgba(0,0,0,.75), 0 6px 14px -8px rgba(0,0,0,.5), inset 0 1px 0 rgba(255,255,255,.55)`): the only large shadow; a long soft drop plus a tight contact shadow, and a 1px highlight on the top edge like a paper fibre catching light.
- **App icon** (`0 6px 14px -6px rgba(0,0,0,.5)`): the icon in the app box, the one other object that is physically "placed".
- **Engraved field** (`inset 0 1px 2px rgba(0,0,0,.08)`): converter input/output/select; a recessed plate, not a raised button.
- **Portrait ring** (`0 0 0 1px var(--line), 0 0 0 4px var(--paper), 0 0 0 5px var(--line)`): a ring, not a shadow; concentric hairlines used as a frame.
- **Overlapping flags** (`0 0 0 2px var(--paper)`): paper-coloured ring so stacked flags on the home minis separate.

### Named Rules
**The One Object Rule.** Only the note (and the app icon placed on it) casts a shadow. Buttons, rows, tables, chips and boxes are flat and separated by hairlines or tint.

## Shapes

Print geometry: near-square corners and circles, nothing in between. The note is 4px; its inner frame 2px; fields 6px; the dashed app box 8px; the app icon 16px (iOS-style mask). Portraits and every flag are perfect circles. The only pills are the two action buttons (`999px`): the amber "Get the app" on the counter and the ink "Open rate" on the home converter. Focus rings are 2px amber at 3px offset with 4px radius.

Borders are 1px hairlines in `--line`. The note's frame is a double rule (1px border at inset 9px plus a 1px outline at 3px offset). The app box is the one dashed border on the page. Crop marks are 16px x 1px ink strokes at .45 opacity, placed 3px in from each corner on both axes with layered `linear-gradient` backgrounds, not pseudo-elements. Guilloché is a 200x200 SVG of three epitrochoid curves at 0.7 stroke (`rosette.svg`) and a 120x12 interlaced double sine (`border.svg`), both generated by the build and applied as a CSS mask over an ink fill at .14 opacity (recto) or .09 (verso): four rosettes bleed 40px off each corner at 180px, and the border band repeats at 13px from the top and bottom edges.

## Components

### Buttons
- **Shape:** pill (999px).
- **Get the app** (bar): amber on ink text, `7px 12px`, Figtree 600 15px; hover lightens to `amber-hover`. It is the only coloured control and the only link that survives the 600px collapse.
- **Open rate** (home converter): ink on white, `11px 20px`, Figtree 600 16px, centred across the panel. No hover rule in the build.
- **Focus:** 2px amber outline, 3px offset (global `:focus-visible`).
- **Store badges:** official Google Play (PNG) and App Store (SVG) badges at 44px height, side by side with 10px gap; never recoloured.

### Cards / Containers
- **The Note** (`.note.recto` / `.note.verso`): the only container. Tinted paper, 4px radius, crop marks, double hairline frame (`::before`), guilloché mask (`::after`), the note shadow, `isolation: isolate` with children at `z-index: 1` above the ornament. Recto carries the base tint at 11% and ornament at .14; verso carries the target tint at 7% and ornament at .09. Verso holds the practical copy (tips, FAQ, related rates) and opens with `.versohead` at zero top margin.
- **App box** (`.appbox`): a dashed-hairline aside inside the recto, amber at 10%, 8px radius, 18px padding, grid `auto 1fr` with a 72px icon (16px radius, icon shadow), Gabarito title 19px, Figtree 15px copy in Ink 70, badges below. Exactly one per page, after the tables, never in the first viewport.

### Inputs / Fields
- **Style:** `.panel input/output/select`: Gabarito 700 24px tabular (select: Figtree 600 16px, native appearance off, ellipsis), 1px hairline, 6px radius, 5%-tint white ground, inset 1px/2px shadow, `12px 14px` padding. Output is styled identically to the input so the result reads as engraved, not as a reply.
- **Label:** small-caps `.cap` at 12px with 6px gap above the field.
- **Arrow:** 26px inline SVG stroke arrow in amber between the two fields, centred, 6px bottom offset.
- **Focus:** global amber ring. No error state exists (input is sanitised to digits).

### Navigation
- **Bar** (`.bar`): counter navy, flex space-between, `14px` vertical and gutter padding. Wordmark = 28px app icon (7px radius) + "iCurrency" in Gabarito 800 19px cream. Links Figtree 500 15px in Counter Nav, hover white, 18px gaps; "Get the app" amber pill. Under 600px only the wordmark and the pill remain.
- **Footer** (`.foot`): same measure, Counter Foot 14px, two paragraphs (the readable disclaimer, copyright and links).

### Masthead and Portraits
`.masthead`: `auto 1fr auto` grid, 12px gap, 18px padding over a hairline rule, 22px margin below. The `h1` is centred. Each `.who` stacks a portrait and a 12px small-caps caption (max 92px wide). `.portrait` is a 64px paper disc with the concentric ring (hairline / 4px paper / hairline) holding a 54px round flag; single-currency pages put the currency symbol in a caption on the right instead of a second portrait.

### Denomination
`.denom`: centred block, 8px above, 22px below. `.unit` ("1 EUR" + amber `=`), then `.big` (numeral + `.code` on a shared baseline, 10px gap, wraps if needed), then `.inv` (inverse rate in Ink 70, tabular) with the `.mark` change indicator inline (10px filled triangle, 6px gap, Figtree 600 ink). **Motion:** `.num` enters once with `print` (translateY 8px to 0, 0.7s, `cubic-bezier(.19,1,.22,1)`, fill both); disabled under `prefers-reduced-motion`. It is the only animation in the system.

### Serial line
`.serial`: flex space-between, 16px above, Gabarito 700 13px small-caps .1em tabular in Ink 70: "No. <pair>" left, "Printed <date> UTC" right. Every note carries one; the home note is "No. 000001".

### Chart
`.hist .chart`: a 640x190 inline SVG at 100% width, `role="img"` with a low/high label. Line in ink at 1.6 with `vector-effect: non-scaling-stroke`; a single hairline axis at the bottom; one amber dot (r 4.5, 2px paper stroke) on the last point. Below it `.dates` (13px/600, Ink 70, first and last date at the two ends) and `.legend` (14px tabular, "Low · High · Today"). No grid, no fills, no second series.

### Tables and ruled lists
- **Tables:** 100% width, collapsed, tabular numerals; cells `9px 0` with a hairline below; last column right-aligned 600. Twin tables sit side by side at 28px gap on desktop. The wide currency table has small-caps headers and hides its third column on mobile. Flags in cells are 22px circles.
- **Ruled rows** (`.grid a`, `.mini`): link rows with a 26px round flag, Gabarito 700 code, 14px Ink 70 name, Gabarito 700 tabular rate right-aligned; `9px 0` padding, hairline below, hover underlines the code at 3px offset. The home `.mini` stacks two overlapping flags (second offset -8px, paper ring) and sets the rate in Gabarito 800 19px.
- **FAQ:** native `details` rows with a hairline, 600 summary, Ink 70 answer.

### Microprint
`.micro`: one unbreakable line of 9.5px small-caps at .2em in Ink 45, centred at the recto's foot (26px above, -10px below), `aria-hidden`, overflow hidden. It is ornament that happens to be true; the readable disclaimer lives in the footer.

## Do's and Don'ts

### Do:
- **Do** set `--tint` and `--tint2` on `<body>` for every new page and let paper, field and hairline derive from them; add a currency's note colour to `src/tints.mjs` rather than hard-coding a colour.
- **Do** set every rate, amount and date in Gabarito with `tabular-nums`, and size the main numeral with the `num / long / xlong` classes by character count.
- **Do** keep every new block inside a `.note` and separate rows with 1px `--line` hairlines at `9px 0`.
- **Do** keep amber to the primary action, the `=`/arrow, the live point, selection and focus.
- **Do** draw change as the ink triangle plus words ("down 1.76% over 30 days").
- **Do** use round 144px flag PNGs inside circular frames (portrait ring at 64/54px, 26px in rows, 22px in tables).
- **Do** stop at one 600px breakpoint and collapse to a single column there.

### Don't:
- **Don't** introduce a white or grey card, a second accent, or a coloured chart fill; the note and its tint are the only surfaces.
- **Don't** colour gains green or losses red, or use any hue to carry state.
- **Don't** add shadows to buttons, rows, boxes or badges; only the note and the app icon are lifted.
- **Don't** set the rate or the converter values in Figtree, or in proportional figures.
- **Don't** put the app box or store badges in the first viewport; the number, the direction and the date come first.
- **Don't** add animations beyond the single `print` entrance on `.num`, and never without the reduced-motion guard.
- **Don't** reach for uppercase transforms for labels; the system's labels are true small caps with tracking.

## Rasters and provenance

- `assets/flags/<CODE>.png` (189 files, 144x144 round flags, RGBA): copied unchanged from the iCurrency app repository (`~/Desktop/MobileApps/icurrency/src/assets/flags/`), the same icons the app shows. Cryptocurrency icons (BTC, ETH, USDT, BNB, SOL, XRP, USDC, ADA, DOGE, TRX) are the app's copies of the CoinGecko coin images, resized to 144px in the app repo; `BTC.png` is still the 270x268 original (see the not-canonized line).
- `assets/badges/google-play.png` (646x250) and `assets/badges/app-store.svg`: the official store badges from Google Play and Apple, used unmodified at 44px height per their guidelines.
- `assets/icon-256.png` (512x512) and `assets/icon-64.png`: the app's own icon from the app repository, used for favicon, apple-touch-icon, the wordmark (28px) and the app box (72px).
- `assets/rosette.svg` and `assets/border.svg`: not rasters; generated on every build by `rosetteSvg()` and `borderSvg()` in `src/build.mjs`.
- Fonts: Gabarito (Bold, ExtraBold) and Figtree (Regular, Medium, SemiBold, Bold) self-hosted TTFs, the app's brand faces; `Figtree-ExtraBold.ttf` ships but is not declared or used.
