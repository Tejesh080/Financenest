# Design system: Quiet ledger

A restrained system for a mortgage broker. Warm off-white paper, charcoal ink,
and the brand gold used for one thing only: the one main button in view. One
cool teal accent adds a little life to labels, one phrase per section, numerals
and controls. One typeface, flat surfaces, few lines and real photography.
Nothing glows, spins, shimmers or follows the pointer.

The same system runs across the home page, every service page, the
calculators and the contact journey. Tokens live in `src/styles/tokens.css`;
nothing in the page styles uses a raw colour or size that is not a token.

## Principles

1. **Photography and text carry the page.** Decoration is limited to a few fine
   lines between rows.
2. **Gold is scarce.** It fills one button, the main action in view, and
   nothing else: no gold text, icons, numerals, underlines or chart colours.
   A small script (the main button arbiter in `src/app/behaviors.js`) picks that
   button as the page scrolls: the first gold button properly in view, else the
   sticky mobile bar button, else the header button. Any other button that is
   gold in the markup rests as an outline until it becomes the main one, so
   there is never more than one gold button on a screen. Without script every
   gold button keeps its fill.
3. **One image treatment.** Every photograph carries the same warm grade
   (`--grade` in `tokens.css`: a touch of sepia, slightly less saturation, a
   touch more contrast) and the same 3 px radius, with no borders or shadows.
   Full-bleed photographs, such as the hero, have square edges. The only overlay
   is the soft dark gradient behind the hero text. Instagram tiles keep their
   own colours because they are the live feed's own images.
4. **Layouts vary, language does not.** Rows, split columns, ledgers, a photo
   strip and the review wall are all built from the same label, heading and
   row pieces, so sections differ in shape but not in voice.
5. **Dark is a place, not a mood.** Charcoal appears only on the header, the
   footer, the home page hero photograph band, the home page client quote band,
   the calculator results panel, the podcast player bar and the lender logo
   tiles that need it.
6. **Everything is readable at rest.** No marquees and no auto-advancing
   carousels. Reviews, articles and services are all on the page at once.
7. **One accent, small and on purpose.** Teal marks what to look at (a label, one
   italic phrase, a numeral, a slider, a chart line) and never what to press: the
   main action stays gold. It is a second voice, so it is rationed: at most one
   accented phrase in a heading, and one tinted band on the home page (how we
   work).
8. **Motion happens once.** Things arrive as they scroll into view or answer a
   click or a tap. Nothing loops, shimmers or follows the pointer.

## Colour

| Token | Value | Role |
| --- | --- | --- |
| `--paper` | #F6F2EB | Page background |
| `--band` | #EDE7DD | Alternate sections and quiet fills |
| `--field` | #FFFDF9 | Form inputs and calculator panels |
| `--ink` | #1D2225 | Headings, outlines, dark surfaces |
| `--ink-2` | #3A4145 | Body copy |
| `--ink-3` | #5A6367 | Labels and secondary text (5.5:1 on paper) |
| `--line` / `--line-2` | #DDD7CC / #CBC4B7 | Lines between rows |
| `--line-strong` | #7C8083 | Input borders (3.5:1 on paper); `--ul` points at it for resting link underlines, which turn ink on hover |
| `--gold` | #C0A082 | Fill of the one main button |
| `--gold-deep` | #8F7355 | Border of the main button |
| `--sage` / `--clay` | #3F6B4B / #9A4A38 | Yes and no marks, form errors |
| `--accent` | #17808A | Graphics on paper: the chooser's tab bar, label dots, the underline of the accent phrase, step connector rules, the section rail dot (4.2:1 on paper, above the 3:1 that graphics need) |
| `--accent-deep` | #0C5C64 | Teal text and small marks on paper and bands: labels, the accent phrase, step numerals, open accordions, slider fills, the focused field's label and ring (6.1:1 or better) |
| `--accent-soft` | #D6EAE7 | Fill of the label chips |
| `--accent-wash` | #E3EEEA | One quiet full-width band (how we work) |
| `--accent-on-dark` | #5FD0CB | Dots, lines, the quote mark and the chart line on charcoal (8.7:1) |

Alternating `paper` and `band` sections give long pages their rhythm and mark
where one subject ends and the next begins.

The accent is a lagoon teal. Two comparison colourways, cobalt and plum, keep
the same five roles and the same contrast targets (`scripts/colourways.mjs`);
build one with `ACCENT=cobalt node scripts/build.mjs`. Nothing else changes
between them.

## Type

One family: **Instrument Sans** (variable), embedded in the build.

- Display, h1 and h2 headings are regular weight (400) with tight tracking
  (about -0.04em at display sizes); h3 and below are medium (500). Line breaks
  are controlled with `text-wrap: balance` and a `ch` based maximum width, so a
  heading breaks where the sentence does.
- Three weights only: 400 for body copy and large headings, 500 for labels,
  buttons, row titles and h3 to h6, and 560 for bold inside a sentence
  (`--w-strong`). Nothing is heavier.
- Labels (`.eyebrow`) are small (0.8125 rem), sentence case, weight 500, set as
  a quiet chip: `--accent-deep` on `--accent-soft` with a small teal dot (pale
  on charcoal). They sit above the heading and name the job of the section.
  Nothing is set in capitals except text that is already capitalised in the live
  site's own copy.
- **Accent phrase (`.mk`):** one word or phrase of a heading in true italic and
  `--accent-deep`, with a hand-drawn underline that draws itself once as the
  heading scrolls into view (no underline in the hero, where the leading is too
  tight). `mark(text, phrase)` in `src/components/ui.js` applies it to words that
  are already there, so the text itself is never changed. The home page uses it
  four times.
- **Step numerals:** the four numerals in how we work are large and narrow (the
  width axis of Instrument Sans at 78 per cent, so there is no second
  typeface) in `--accent-deep`.
- Scale (fluid): display 2.7 to 5.25 rem, h1 2.4 to 4.4 rem, h2 1.85 to
  2.95 rem, h3 1.3 to 1.6 rem, lead 1.1 to 1.3 rem, body 1.0625 rem
  (1 rem on phones), small 0.9375 rem, label 0.8125 rem. Body line height 1.62.
- Body text is 16 px or larger. Running text is held to about 65 characters.
- A second clause of a heading (for example the service area on the contact
  page) stays inside the `h1`, set smaller and lighter with `.h1-sub`.

## Layout

- Container 1240 px, gutter 20 to 48 px, section spacing 64 to 120 px. The home
  page sets a tighter value (`--section-y` in `home.css`): about 100 px between
  sections on a wide desktop, easing to 72 px on a phone.
- **Section head:** a quiet label above a large title, with an optional side
  action or intro. `solo` removes the side column. There is no rule above it.
- **Page hero:** breadcrumb, label, heading on the left; the page's own lead
  and actions on the right; one photograph below when the page has one.
  One or two actions are buttons. Three or more are links to parts of the same
  page (the calculators hub), so they render as a ruled list of jump links
  instead of a ragged row of buttons of different widths.
- **Rows, not cards:** lists of services, calculators, FAQs and people are
  rows with a title, a short description and an arrow, separated by one fine
  line between neighbours (none above the first row or below the last). Where a
  card is the right shape (blog articles, team members) it has no border or
  shadow, only a photograph and text.
- **Home page order:** hero (one photograph band that carries the headline,
  lead and actions); the starting point chooser (buying,
  refinancing, investing) with a compact index of every loan under it; how we
  work; a repayment calculator in the middle of the page; one client quote on a
  charcoal band with the lenders under it; about us with a strip of the team; FAQs; latest articles and
  Instagram posts (six, with the other six behind a "More posts" toggle);
  enquiry form. Anything that is not part of the three starting points is a
  short teaser that links to its full page, and sections alternate between the
  paper and band colours so the page has a rhythm. Nothing was removed from the
  site: the loan descriptions sit behind an "About each loan" disclosure, and
  the full review wall, team roster, FAQ list and article list stay on their
  own pages.
- **Header and footer:** charcoal, with a light underline for the current page.
  The full navigation starts at 1280 px; below that a menu button opens a
  drawer. The phone number is an icon button in the header and plain text in
  the hero, the footer and the mobile action bar.

## Shape and depth

3 px radius everywhere. Lines are 1 px hairlines used between rows and around
inputs; panels, notices and cards are marked by a fill, not an outline. Shadow
exists only on overlays (menus, search palette, toast) and on the mobile action
bar while it is showing. Buttons are rectangles: gold fill with charcoal text
for the one main action in view, a charcoal outline for every other action
(including a gold button that is not the main one right now), and an underlined
text link for tertiary ones.

## Imagery

- Photographs use the single `.photo` frame and the one grade from `--grade`.
  The hero, the chooser banners, blog thumbnails and the team group photo are
  the live site's own images, stored in `assets/img`. The home hero is
  re-encoded from the live site's original JPEG at quality 88 because it now
  fills the width of the screen.
- Articles that have no image on the live site show the brand mark on the
  band colour instead of a blank box.
- Lender and charity logos sit on a white tile, or on a charcoal tile when the
  logo is pale (`scripts/logo-tones.mjs` measures each logo and records which).
  The tile clips its logo, so a wide or heavily padded logo never spills out of
  it.
- People without a photograph show their initials on a tile with a hairline
  ring. It takes the paper colour on band sections, so it stays visible on
  both backgrounds.
- Decorative emoji that the live copy uses as heading and list markers are kept
  as text but muted to greyscale (`.emj`).

## Components worth knowing

- **Hero (home page):** the photograph and the words are one block. From
  721 px up it is a full-width photograph band 520 to 620 px tall, with the
  label, headline, lead and buttons on a soft dark gradient at the left and the
  office and service area lines along the bottom edge. It is about 595 px tall
  on a 1440 px screen. The headline, lead, both buttons and the phone number sit
  inside the first screen of a 1366 x 650 laptop, with the photograph running on
  a little below the fold. On a phone the photograph comes first,
  edge to edge and cropped on the convention centre and tower, with the
  headline over its lower edge. Below it sit the lead, one gold Get Started
  button, Ask a question as an underlined link, the phone number, and the
  service area as fine print. The words and links are the live site's own. Text
  on the photograph was measured against the rendered pixels behind each line
  at 13 widths from 320 to 2560 px: at least 4.5:1 behind 98 per cent of the
  pixels for small text and at least 3:1 for large text. The live site's hero
  image is a 1440 x 380 strip, so a full-width band enlarges it about 1.4 to
  1.8 times. The sky and the gradient hide most of that, but a production build
  should use the original photograph file from the company.
- **Starting point chooser (home page):** three tabs over three panels. Each
  tab shows its number and name. Each panel has a banner photograph with the
  opening question of the live service page set on its calm wall (hidden on
  phones, where the tab name already says it; buying merges the first home and
  next home wording), the live site's own loan links and blurbs, a short list
  of related calculators and a Get Started button. Only the active panel takes
  up space (the others are `display: none` and `inert`), so each tab is as tall
  as its own content and a short path is not followed by empty space. A path
  with one loan shows it in larger type. The tabs follow the ARIA tabs pattern
  (arrow keys, Home and End, one tab stop).
- **Loan index:** every loan as a two column ruled list under the chooser, in
  the live site's two groups. Each group ends with an "All ..." row that fills
  the last cell, or spans both columns when the loans divide evenly, so no
  ruled cell is left empty, and on a desktop the two groups end on the same
  line. The live site's twelve loan descriptions stay on
  the page behind an "About each loan" disclosure. The two loan hubs list
  services as ruled rows with a photograph, and the bottom of each loan page
  lists sibling loans as ruled rows with that page's own lead text.
- **Calculators:** inputs on a field-coloured panel, results on a sticky
  charcoal panel. Figures use tabular numerals. Option toggles stretch to fill
  the width of their field, so no empty stretch of box is left after the last
  option. A toggle that sits beside a select takes the select's height and
  both rest on one line. The state revenue office table on the stamp duty
  calculator stacks to one number per line below about 390 px, so nothing is
  clipped on small phones.
- **Reviews:** a stationary multi-column wall showing the full text of every
  review, with a link to the Google page. Nothing scrolls or rotates. The home
  page sets one review large, in full and unaltered, on a charcoal band (the
  existing review from Patrick Strolz, chosen by one constant, `QUOTE_BY` in
  `home.js`), with its stars, the reviewer's name and a link to all reviews on
  Google. The lender panel sits under it, on a white board so the logos keep
  their own colours. The other reviews stay on the About and Our team pages.
- **Enquiry form:** a short notice above the fields says the concept form checks
  entries but sends nothing, and gives the phone number and email to use
  instead. Validation and the thank-you message still work. The label of the
  field you are in turns teal.
- **Section rail (home page):** a small column of nine dots at the right edge,
  one per section (Top, Our loans, How we work, Calculator, Lenders, About us,
  FAQs, News and insights, Ask a question). The section under a line a third of
  the way down the screen gets the filled teal dot and `aria-current="location"`.
  Hovering or tabbing to a dot names it, and each dot is a link that scrolls to
  its section and moves focus there. It appears only from 1400 px up on a device
  with a pointer that can hover, and only once the opening photograph has
  scrolled away, so phones and tablets never see it and it never sits on the
  hero.
- **Comparison table:** ticks and crosses carry hidden Yes and No text, and the
  table scrolls inside a labelled, keyboard-focusable region on small screens.
- **404:** a left aligned message and a short list of popular pages.

## Motion

Motion happens once, as something scrolls into view or in answer to a click or a
tap. Nothing loops, shimmers, pulses or follows the pointer, and only transform,
opacity and clip-path are animated.

- Content fades up once as it enters the viewport (it starts a little before it
  reaches the edge of the screen); the hero photograph settles once from a slight
  zoom when the page loads; the route change shows a thin progress line.
- The home headline's two lines rise out of their own masks, one after the other.
- The chooser's teal tab bar slides to the tab you pick. The loans and tools in
  the new panel arrive one after another, the banner question wipes in, and the
  photograph crossfades once.
- The four steps of how we work are joined by thin teal rules that draw
  themselves from left to right.
- The calculator on the home page counts its three results up once, the first
  time it is mostly on screen. Touch a slider and the count stops at once and the
  figures follow your hand. Its live region stays quiet during the count, so a
  screen reader is not read a run of changing numbers.
- Link rows underline in teal with a short sweep on hover; the team and board
  photographs reveal with a curtain wipe as they enter; the tick on the form's
  thank-you message draws itself.
- In the mobile menu the group you open turns teal and its links arrive one
  after another.
- Menus and accordions open with a short transition.

With reduced motion set, or without script, all of this is off and the final
state shows, so text is never hidden waiting for an animation. Photographs that
are embedded in the single file are not lazy loaded and are decoded in idle time,
so they are ready before they scroll into view.

## Accessibility

- axe-core (WCAG 2.0, 2.1 and 2.2 AA tags) reports no violations on all 54
  pages (53 routes plus the 404) at 1440 and at 390 px wide.
- A contrast scan of every route at 1440 px finds one failing text node: the
  disabled "Previous" button on the first blog page, which is exempt.
- Keyboard: skip link first, a visible 2 px focus ring on every stop, menus
  and the drawer open and close with the keyboard and return focus to their
  trigger, the drawer keeps focus inside while open. The home page chooser is
  one tab stop and moves between tabs with the arrow keys, Home and End.
- No horizontal overflow on any of the 53 routes at 320, 340, 360, 390, 414,
  600, 768, 1024, 1180, 1280 or 1440 px, and the header bar fits its container
  from 1100 to 1920 px.
- The home hero keeps its headline and its Get Started button inside the first
  screen from a 320 x 568 phone to a 2560 x 1300 monitor.
- The section rail is a labelled `nav` ("On this page"). Every dot is a link
  with a text name, the current one carries `aria-current="location"`, the name
  shows on keyboard focus as well as on hover, and the whole rail is removed
  (`display: none`) on phones, tablets and any touch device.
- Reduced motion is respected throughout.
