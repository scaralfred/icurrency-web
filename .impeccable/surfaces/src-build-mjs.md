---
version: 1
slug: "src-build-mjs"
primary_target: "src/build.mjs"
related_targets: []
---

# Surface: currency pair page (/convert/<from>-<to>/), mode Read; home, currency and travel pages inherit it

Audience: a traveller on a phone who searched "euro to baht". Job: know the number now, trust it, convert an amount, and (second) take the rate with them in the app. Proof: live mid-market feed with timestamp, 90-day history, the app's real features. Constraints: static HTML, thousands of pages from one generator, no invented claims, brand type Gabarito + Figtree, round flags.

## Direction contract

THESIS: the pair page is a banknote for that pair: the one object every traveller already trusts as "money", printed for EUR→THB. It refuses the category's white card with a blue button and a line chart; the number is engraved, not displayed.

OWN-WORLD: security printing. Paper tinted per base currency (each currency's most iconic note colour at a light tint over warm white), ultra-fine guilloché rosettes and borders in ink at low contrast, a dark navy "counter" ground around the note with real shadow, crop marks at the note corners, hairline rules, small-caps microprint labels, portraits replaced by the two round flags in engraved oval frames, serial line with pair + timestamp in tabular numerals. Ink near-black navy; one signal colour, brand amber, only for the primary action and the live point. Change over time is a drawn mark (engraved triangle + words), never a green/red fill. Gabarito for numerals and titles, Figtree for prose. Raises kept from the declined hand: single-signal discipline (jackfield), state as mark not hue (cutting bench), paper that is never neutral + registration furniture (design annual), nothing touches the frame (quarterly), one strict label column and one active marker (orizuru), the numeral at monumental scale as the page's matter (alphabet storm).

STORY: "this is today's rate, exactly, from the same feed as the app"; they convert their amount, see the month's trend, read how to change cash in that country, and tap the store badge if they are travelling.

FIRST VIEWPORT (390 wide): dark counter ground; the note's top edge with crop marks and a thin guilloché border; masthead in small caps "EURO · THAI BAHT" with the two flags in oval frames at the left and right corners like portraits; centred "1 EUR" then the rate "36.32" at display scale (5rem mobile, 6rem desktop) with "THB" as a denomination corner numeral; under it the inverse and the 30-day change as a mark line; the converter "value panel" (amount field with the base flag, result engraved) sits at the bottom of the viewport; the serial line with timestamp under it. The primary action (store badges) is NOT in the first viewport; it closes the recto.

FORM: banknote (security printing), position 1 of my ordered list; seed key a417fba0 (assigned 7, the receipt; the user chose the pick card). Code-led; no image generation on this harness.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.
