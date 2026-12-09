# Design system: Indigo and cream

A warm, round and friendly system for a mortgage broker. A cream page, deep
indigo for the header, hero and footer, one coral action colour, periwinkle
pills on indigo and white tiles with a pastel icon chip. Headings are set in Outfit, a heavy
geometric face; running text stays in Instrument Sans; small labels are set in
Geist Mono. The brand gold lives in
the logo and nowhere else. Buttons, chips and tabs are pills and every card and
panel has rounded corners. Nothing spins, shimmers or follows the pointer. One
thing moves on its own: fine lines that drift slowly behind the two indigo
bands of the home page.

The same system runs across the home page, every service page, the
calculators and the contact journey. Tokens live in `src/styles/tokens.css`
and the page styles take their colours, radii and type sizes from them. A few
translucent overlays (the white chips on the indigo "All" tiles, the soft coral glow under the main button on hover) are written
inline.

## Where it came from

The direction was set by six phone screenshots of four lender and broker sites,
supplied with the request to copy or take inspiration from their designs,
colours, fonts, themes and styles. It takes patterns, not branding.

| Pattern | Seen on | Where it is used here |
| --- | --- | --- |
| Centred hero on a deep purple or indigo surface | Athena, Finspo | The home hero: words first, centred, on indigo |
| Hand-drawn underline under a headline word | Athena | The accent word (`.mk`), including "Trusted" in the hero |
| Quick start buttons for the main customer paths | Athena, Finspo | Three periwinkle pills in the hero (Buying, Refinancing, Investing) that open the matching tab of the loan chooser |
| Periwinkle pill buttons on indigo | Finspo | `.btn-peri` |
| Warm cream page, heavy rounded heading face, coral action colour | Own Home | `--paper`, Outfit, `--accent` |
| Floating pill bar with a round menu button | Own Home | The header is a floating pill (indigo here, white there) with a round menu button below 1280 px |
| Curved top edge on the section that follows the hero | Own Home | The first section arches over the hero; the footer rises on the same arch |
| Pastel rounded tiles; an icon over a name and one short line; quick links as full-width rounded rows | Oxygen | Tool tiles, quick links, the loan index |
| Large bold footer headings, solid square social buttons, a round dark back-to-top button | Oxygen | The footer columns, `.socials`, `.to-top` |

The round arrow button on the tool tiles, the coral line that joins the steps
and the arched footer card are this site's own variations on those patterns.

Not taken from any of them: logos, wordmarks, photographs, illustrations,
copy, statistics (customer counts, savings totals, lender counts), ratings and
review scores, award badges, the chat button and seasonal decoration (the snow
and the tree on the Oxygen screenshots). Every word, figure and credential on
this site is still The Finance Nest's own.

## Principles

1. **Warm and round, never loud.** A cream page, indigo ink and one coral
   accent. Buttons, chips, labels and tabs are pills; tiles, photographs and
   panels use a 12 to 36 px radius.
2. **Indigo is a place.** The deep indigo appears on the floating header bar,
   the home hero, the home quote and lender band, the footer, the calculator
   results panel, the podcast player bar, the dark "All loans" tiles and the
   lender logo tiles that need it. Everything else is cream or a tint.
3. **One coral main action.** Coral (`--accent`) fills the one main button in
   view and nothing that is not a call to act. The class is still called
   `btn-gold` so no markup changed. A small script (the main button arbiter in
   `src/app/behaviors.js`) picks that button as the page scrolls: the first
   coral button properly in view, else the sticky mobile bar button, else the
   header button. Any other coral button in the markup rests as an outline until
   it becomes the main one, so there is never more than one coral button on a
   screen. Without script every one keeps its fill. Small marks (the accent
   word's underline, label dots, slider fills, the step connector, the section
   rail dot) use the same coral but are never buttons.
4. **Gold is the logo.** The logo is gold on transparent, so it only appears on
   indigo (the header pill and the footer). Gold is not used for text, buttons
   or icons.
5. **Tiles are white, colour lives in the icon.** Tiles are white cards with a
   hairline and a soft shadow. Six pastel tints (sky, lime, peach, lilac,
   butter, mint) cycle across the icon chips of neighbouring tiles, so a long
   grid stays lively without turning into a patchwork. Text is always ink.
6. **One image treatment.** Every photograph carries the same light grade
   (`--grade` in `tokens.css`: a touch more saturation and contrast) and the
   same 20 px radius, with no borders. The home hero photograph sits in a 36 px
   rounded card with a soft shadow, the one photograph that has one. Instagram
   tiles keep their own colours because they are the live feed's own images.
7. **Layouts vary, language does not.** Tiles, rows, split columns, a photo
   strip and the review wall are all built from the same label, heading and
   tile pieces, so sections differ in shape but not in voice.
8. **Everything is readable at rest.** No marquees and no auto-advancing
   carousels. Reviews, articles and services are all on the page at once.
9. **Motion happens once, with one exception.** Things arrive as they scroll
   into view or answer a click or a tap. Nothing shimmers, pulses or follows the
   pointer. The exception is the strands on the home page: fine lines that
   drift behind the hero and the quote band, slowly, behind the words, and never
   anywhere a person is reading body text on cream.

## Colour

| Token | Value | Role |
| --- | --- | --- |
| `--paper` | #FFF6E6 | Page background (warm cream) |
| `--band` | #FBEBCF | Alternate sections and quiet fills |
| `--field` | #FFFFFF | Cards, form inputs, calculator panels |
| `--ink` | #15123A | Headings, outlines, dark tiles (16.6:1 on paper) |
| `--ink-2` | #36335E | Body copy (10.9:1) |
| `--ink-3` | #55527A | Labels and secondary text (6.2:1 on the band, 6.8:1 on paper) |
| `--line` / `--line-2` | #EBDDC3 / #DCCBAA | Lines between rows |
| `--line-strong` | #7A779A | Input borders (4.0:1 on paper, 4.3:1 on white); `--ul` points at it for resting link underlines, which turn ink on hover |
| `--gold` / `--gold-deep` | #C0A082 / #8F7355 | The logo's colours. Not a UI colour |
| `--accent` | #F0574A | Fill of the main button (indigo text 5.2:1) and small marks on cream (3.2:1) and on indigo (4.9:1 on `--dark`, 4.1:1 on the hero indigo) |
| `--accent-hi` | #FF6A5C | Button hover (indigo text 6.3:1) |
| `--accent-deep` | #BB2F22 | Coral text on cream, white, tints and bands: labels, the accent word (4.7:1 or better; the lowest pair is the lilac tint) |
| `--accent-soft` | #FFE1DB | Fill of the label chips |
| `--accent-on-dark` | #FF8272 | Coral words and marks on indigo (6.9:1 on `--dark`, 5.7:1 on the hero indigo) |
| `--peri` / `--peri-soft` | #A9C8FF / #DCE7FF | Quiet pills on indigo (indigo text 10.5:1) |
| `--wash` | #E8EEFF | One quiet full-width band (how we work) and the tab track |
| `--tint-*` | sky #D8F0FF, lime #E4F8C6, peach #FFE2D3, lilac #E7E1FF, butter #FFEDB5, mint #D5F4E4 | Icon chips on tiles, the quick-link edge, the calculator aside in the loan chooser; each takes ink at 14:1 or better |
| `--rest`, `--card-edge` | soft two-layer shadow; 7 per cent indigo hairline | White cards at rest: tiles, review cards, step discs |
| `--dark` / `--dark-2` | #1A1747 / #26226A | Header bar, footer, results panel, quote band / hero |
| `--on-dark` / `-2` / `-3` | #FAF8FF / #CFCBF2 / #AAA6D8 | Text on indigo (the last two: 10.7:1 and 7.3:1 on `--dark`, 8.9:1 and 6.0:1 on the hero indigo) |
| `--sage` / `--clay` | #2F6B45 / #A8123F | Yes and no marks, form errors. Errors are raspberry so they never read as the coral accent |

Alternating `paper` and `band` sections give long pages their rhythm and mark
where one subject ends and the next begins.

To try another accent, change the five accent tokens (`--accent`,
`--accent-hi`, `--accent-deep`, `--accent-soft`, `--accent-on-dark`) in
`tokens.css` and keep their jobs: indigo text on `--accent` and `--accent-hi`
at 4.5:1 or better, `--accent-deep` on cream, white, the tints and the chip at
4.5:1 or better, `--accent-on-dark` on both indigos at 4.5:1 or better, and
`--accent` itself at 3:1 against cream and indigo. The glow under the main
button on hover (`.btn-gold:hover` in `ui.css`) holds the coral as a literal
colour and needs the same change.

## Type

Three families, all variable and embedded in the build.

- **Outfit** (latin, weights 100 to 900, no italic) for h1 to h6, buttons,
  labels, tabs and figures. It is round, geometric and heavy at display sizes.
- **Instrument Sans** for running text, form fields and tables.
- **Geist Mono** (latin, 23 KB) for small labels only: section labels and result
  kickers in capitals with 0.075em tracking, and breadcrumbs, photo captions,
  chart axes, blog dates and the chooser's tab numbers in lower case. It is the
  one technical note in a friendly system, so it never sets a sentence anyone
  has to read at length.
- Weights: 400 running text (`--w-text`), 500 labels and links (`--w-ui`), 560
  bold inside a sentence (`--w-strong`), 600 for h3 to h6, buttons and tabs
  (`--w-head`), 650 for h1, h2 and large figures (`--w-display`).
- Tracking is tight on headings: about -0.035em at display size, -0.03em on
  h1, -0.028em on h2, -0.018em on h3. Line breaks use `text-wrap: balance` and
  a `ch` based maximum width, so a heading breaks where the sentence does.
- Labels (`.eyebrow`) are small (0.6875 rem Geist Mono in capitals; the hero's
  two-part label keeps each half whole and breaks only at its slash), set as a pill:
  `--accent-deep` on `--accent-soft` with a small coral dot (white at 10 per
  cent with a lighter coral dot on indigo). They sit above the heading and name
  the job of the section.
- **Accent word (`.mk`):** one word or phrase of a heading in `--accent-deep`,
  upright (Outfit has no italic), with a hand-drawn coral underline that draws
  itself once as the heading scrolls into view, after the heading's words have
  risen. In the hero it draws after the two headline lines have risen. `mark(text, phrase)` in
  `src/components/ui.js` applies it to words that are already there, so the
  text itself is never changed.
- Figures (live calculator results, step numbers, prices and rates) use
  tabular numerals.
- Scale (fluid): display 2.6 to 5.4 rem, h1 2.3 to 4.3 rem, h2 1.85 to 3 rem,
  h3 1.3 to 1.6 rem, lead 1.1 to 1.3 rem, body 1.0625 rem (1 rem on phones),
  small 0.9375 rem, label 0.8125 rem. Body line height 1.62. The home hero
  headline is sized so its longest line fits a 320 px phone.
- Body text is 16 px or larger. Running text is held to 60 to 68 characters
  (`.lead` 60ch, `.prose` 68ch).
- A second clause of a heading (for example the service area on the contact
  page) stays inside the `h1`, set smaller and lighter with `.h1-sub`.

## Layout

- Container 1240 px, gutter 20 to 48 px, section spacing 64 to 120 px. The home
  page sets a tighter value (`--section-y` in `home.css`).
- **Section head:** a quiet label above a large title, with an optional side
  action or intro. `solo` removes the side column.
- **Page hero:** breadcrumb, label, heading on the left; the page's own lead
  and actions on the right; one photograph below when the page has one. The
  loan page banners come from the live site, where the heading sat over a pale
  left half; here that half is blended into the cream (multiply), so the people
  stay and no empty white box is left.
- **Tiles for tools, rows for the rest:** calculators, tools, quick links and
  the loan index are white tiles. Service hubs keep ruled rows with a
  photograph, people are rows with a portrait, FAQs are rounded accordions, and
  where a card is the right shape (blog articles, team members) it is a
  photograph and text with no border.
- **Home page order:** hero (centred words on indigo, the main button, three
  quick starts and the photograph as a rounded card); the starting point
  chooser (buying, refinancing, investing) with an index of every loan under
  it, on a section that arches over the hero; how we work on a pale blue band; a
  repayment calculator in the middle of the page; one client quote on an
  indigo band with the lenders under it; about us with a strip of the team;
  FAQs; latest articles and Instagram posts (six, with the other six behind a
  "More posts" toggle); the enquiry form. Anything that is not part of the
  three starting points is a short teaser that links to its full page.
  Nothing was removed from the site: the loan descriptions sit behind an
  "About each loan" disclosure, and the full review wall, team roster, FAQ list
  and article list stay on their own pages.
- **Header:** a floating indigo pill that stays at the top, 62 px high with
  12 px of clear space around it (54 px and 10 px on phones). Logo, pill links
  with a lighter pill for the open or current one, the phone as an icon button,
  search and the Get Started button (hidden on the narrowest phones). The full
  navigation starts at 1280 px; below that a round menu button opens a floating
  drawer. Mega menus open as rounded cards under the pill.
- **Footer:** see Components.

## Shape and depth

A radius scale of 8, 12, 14, 20, 28 and 36 px plus the pill. Small marks and
keys take 8, list rows and small inputs 12, inputs and notes 14, photographs,
cards and tiles 20, panels and the calculator 28, and the hero card, the arches
and the footer edge 36. Buttons, chips, labels and tabs are pills.

Lines are 1 px hairlines between rows and around inputs. White cards (tiles,
review cards, step discs) carry a 7 per cent indigo hairline and a soft resting
shadow (`--card-edge`, `--rest`) so they sit just above the cream. Stronger shadow is kept for
things that float or lift: the header pill (`--lift`, a little stronger once the
page has scrolled), menus, the search palette and the toast (`--pop`), the mobile
action bar while it shows, the back-to-top button, a tool tile while it is
lifted on hover, the hero photograph card and the slider thumb. A focused input
gets a soft periwinkle ring.

Buttons: coral fill with indigo text for the one main action in view, an
indigo outline for every other action (including a coral button that is not the
main one right now), periwinkle for quiet choices on indigo, and an underlined
text link for tertiary ones.

## Imagery

- Photographs use the single `.photo` frame and the one grade from `--grade`.
  The hero, the chooser banners, blog thumbnails and the team group photo are
  the live site's own images, stored in `assets/img`. The home hero is
  re-encoded from the live site's original JPEG at quality 88.
- Articles that have no image on the live site show the brand mark on the
  band colour instead of a blank box.
- Lender and charity logos sit on a white tile, or on an indigo tile when the
  logo is pale (`scripts/logo-tones.mjs` measures each logo and records which).
  The tile clips its logo, so a wide or heavily padded logo never spills out of
  it.
- People without a photograph show their initials on a tile with a hairline
  ring. It takes the paper colour on band sections, so it stays visible on
  both backgrounds.
- Loan and calculator icons are one set of line icons in the page's ink colour,
  sitting on a pastel chip inside the white tile.
- Decorative emoji that the live copy uses as heading and list markers are kept
  as text but muted to greyscale (`.emj`).

## Components worth knowing

- **Hero (home page):** words first, centred, on indigo with the strands
  drifting behind (see Motion). A label with the
  town and the office, the headline (its two lines rise out of their own masks,
  with a hand-drawn underline under "Trusted"), the live site's own lead, the
  main Get Started button, "Ask a question" and the phone number. Under them
  three periwinkle pills (Buying, Refinancing, Investing) jump to the loan
  chooser and open the tab for that path. Below sits the live site's own
  riverbank photograph in a rounded card with the office and service area as a
  caption. On a phone the main button is full width with the pills under it.
  The chooser section then rises over the bottom of the hero on a 36 px arch.
- **Starting point chooser (home page):** three tabs in a rounded track, the
  chosen one a filled indigo pill with its number in coral. Each panel has a
  rounded banner photograph with the opening question of the live service page
  set on its calm wall (hidden on phones, where the tab name already says it;
  buying merges the first home and next home wording), the live site's own loan
  links and blurbs, and a butter panel with the related calculators as white
  chips and a Get Started button. Only the active panel takes up space (the
  others are `display: none` and `inert`), so each tab is as tall as its own
  content. The tabs follow the ARIA tabs pattern (arrow keys, Home and End, one
  tab stop). On the narrowest phones the track and labels tighten so
  "Refinancing" keeps clear air inside its pill.
- **Loan index:** every loan as a pastel tile with its icon, in the live site's
  two groups. Each group ends with a dark "All ..." tile that fills the last
  cell, or spans both columns when the loans divide evenly. On a phone the
  tiles are two to a row with the icon above the name, and one to a row below
  360 px. The live site's twelve loan descriptions stay on the page behind an
  "About each loan" disclosure.
- **Tool tiles and quick links:** white cards with a pastel icon chip, the name,
  one line of text and a round indigo arrow (quick links carry their tint as a
  thin left edge instead of a chip) that turns coral when the tile is lifted on hover. The
  calculators hub, the "more calculators" aside on each calculator page, the
  loan pages' related tools and the "working with a broker" links all use them.
  Two columns on a desktop, one below 860 px.
- **How we work:** the four steps are white number discs joined by a thin coral
  line that draws itself once as the row arrives,
  on a pale blue band.
- **Calculators:** inputs on a white panel, results on a sticky indigo panel.
  Figures use tabular numerals. Option toggles stretch to fill the width of
  their field, so no empty stretch of box is left after the last option. The
  state revenue office table on the stamp duty calculator stacks to one number
  per line below about 390 px, so nothing is clipped on small phones.
- **Reviews:** a stationary multi-column wall showing the full text of every
  review, each on its own white card, with a link to the Google page. Nothing scrolls or rotates. The home
  page sets one review large, in full and unaltered, on an indigo band (the
  existing review from Patrick Strolz, chosen by one constant, `QUOTE_BY` in
  `home.js`), with its stars, the reviewer's name and a link to all reviews on
  Google. The lender panel sits under it, on a white board so the logos keep
  their own colours. The other reviews stay on the About and Our team pages.
- **Enquiry form:** the fields sit straight on the white card with no notice
  above them. Validation runs on submit, and the thank-you panel says plainly
  that the concept sent nothing (the question form also shows the phone number).
  The label of the field you are in turns coral-deep.
- **Footer:** a deep indigo card that rises over the page on a 36 px arch. The
  phone number is set large with the email under it; then the logo and the two
  offices (Ashford and Kyabram) share a row, and the five link columns take the
  full width beneath with bold bright headings (three columns on tablets, two
  on phones). Social links (Facebook, Instagram and Google) are solid rounded
  squares that turn coral on hover. The compliance text (licence statement,
  links, disclaimer and footnotes) sits on a quiet panel of its own, unchanged
  from the live site; the concept note is the only addition. The last section
  of every page keeps a little extra room so the arch never crowds it. The
  back-to-top button is round and indigo.
- **Section rail (home page):** a small column of nine dots at the right edge,
  one per section (Top, Our loans, How we work, Calculator, Lenders, About us,
  FAQs, News and insights, Ask a question). The section under a line a third of
  the way down the screen gets the filled coral dot and `aria-current="location"`.
  Hovering or tabbing to a dot names it, and each dot is a link that scrolls to
  its section and moves focus there. It appears only from 1400 px up on a device
  with a pointer that can hover, and only once the hero has scrolled away, so
  phones and tablets never see it and it never sits on the hero.
- **Comparison table:** ticks and crosses carry hidden Yes and No text, and the
  table scrolls inside a labelled, keyboard-focusable region on small screens.
- **404:** a left aligned message and a short list of popular pages.

## Motion

Motion happens once, as something scrolls into view or in answer to a click or a
tap. Nothing shimmers, pulses or follows the pointer. One thing keeps moving,
the strands, and it has its own rules below.

### Arrivals (once)

- Content fades up once as it enters the viewport; the route change shows a thin
  progress line.
- **Headings rise word by word.** Every section heading (`h2.h2`) and the heading
  of every inner page rise into place one word after another, 42 ms apart, each
  word sliding up out of its own small mask, once, as the heading arrives
  (`splitWords` in `behaviors.js`). The masks are a touch larger than the glyphs
  and their extra is taken back by negative margins, so line boxes and line
  breaks are exactly as before; they open for good once the last word lands.
  The heading keeps its full text as its accessible name and the word copies
  are hidden from assistive technology, so a screen reader reads one phrase. A
  heading that holds a link or a control is left whole. With reduced motion or
  without script nothing is split.
- **Page changes cross-fade.** The old page fades as the new one arrives, with no
  blank frame between (view transitions: `document.startViewTransition` around
  the route change in the single file, the browser's own transition between
  documents on the static site). Both halves run on one 340 ms clock, so what is
  the same on both pages, the header and footer, holds still. Browsers without
  view transitions fade the new page in as before. Either way the new page
  starts at the top at once; it never scrolls up from where the old page was
  left.
- **Loan page banners** settle once from a slight zoom as the page opens, then
  ease deeper into their frame as the page scrolls past (as the home hero does).
- **Buttons:** on hover or keyboard focus the arrow slips out of the button and
  back in from the other side, once; a press settles the button to 97.5 per cent.
- The home headline's two lines rise out of their own masks, one after the
  other, and the underline under "Trusted" then draws itself. The hero
  photograph settles once from a slight zoom.
- The chooser's chosen tab fills with indigo as you pick it. The loans and tools
  in the new panel arrive one after another, the banner question wipes in, and
  the photograph crossfades once.
- The loan tiles under the chooser arrive one after another, 38 ms apart, as
  the index scrolls into view.
- The four steps of how we work are joined by a thin coral line that draws
  itself from left to right.
- The calculator on the home page counts its three results up once, the first
  time it is mostly on screen, and the balance line in its chart draws itself
  from the left over the same 1.3 seconds. Touch a slider and the count stops at
  once and the figures follow your hand. Its live region stays quiet during the
  count, so a screen reader is not read a run of changing numbers. The figures
  and the chart are only held back while the card is about to arrive, so a page
  captured or printed without scrolling shows them in full.
- On hover the title in a chooser row, a related tool chip or a loan tile gets
  a coral underline that draws in from the left. A tool tile lifts 3 px and its
  arrow turns coral. The team and board photographs reveal with a curtain wipe
  as they enter, and the tick on the form's thank-you message draws itself.
- The drawer slides in; menus and accordions open with a short transition, and
  an accordion's answer settles into place a beat after its panel starts to grow.
- The icon chip on a tile leans in (7 per cent larger, turned 4 degrees) when
  the tile is pointed at.
- Selected text takes the coral wash; the page scrollbar is a quiet indigo.

### Tied to scrolling

- The hero photograph eases a little deeper into its card as it scrolls past:
  it grows by up to a tenth and slips down by less than the room that makes, so
  no edge ever shows. It is a CSS scroll-driven animation (`view-timeline` on
  the card), so it costs no script and runs off the main thread. Browsers
  without it show the photograph still.

### The strands (the one thing that keeps moving)

The two indigo bands of the home page, the hero and the quote and lender band,
carry an atmosphere made of four layers. None of them sits above the content.

1. **Depth.** The hero falls away slightly darker towards its edges
   (`--dark-2` to #1F1B59). The middle, where the words are, keeps flat
   `--dark-2`. The quote band stays flat `--dark`.
2. **Grain.** A fine noise tile at 20% opacity, darker than the indigo and
   never lighter, so it cannot take contrast from light text. It makes the dark
   read as a surface and stops the gradient from banding.
3. **Strands.** Loose ribbons of fine lines, periwinkle-white with three coral
   threads, drawn on a `<canvas>` by `strands()` in `src/app/behaviors.js`. Each
   ribbon is a family of lines sharing one long wave; a shorter wave is shifted
   from line to line, which makes them cross like woven threads, and the family
   opens and gathers along its length. A full cycle of the slowest wave takes
   74 seconds. A line usually moves at well under 15 px a second, and at most
   about 26 at the edge of a ribbon on the largest screens.
4. **Calm.** A soft-edged patch of the band's own colour lies between the
   strands and the words, at 76% opacity, so behind text the lines keep about a
   quarter of their strength. On phones and tablets it is a band across the
   whole hero text. From 1100 px it is an oval around the centred block, which
   leaves the ribbons at full strength out to the sides. In the quote band it
   covers the text column, so the ribbons only show at full strength in the
   margins of a wide screen. Under the hero photograph the lines are drawn at
   24% so the caption stays clear.

Rules the strands keep:

- **Cheap to draw.** Every line is a plain stroke one device pixel wide in a
  flat colour. Nothing is masked or blended on the canvas; the calm is a static
  CSS layer. The canvas repaints about 30 times a second and is capped near
  3.2 million pixels.
- **Only when seen.** The loop runs only while its band is on screen and the tab
  is visible. Scroll past, switch tabs or leave the page and it stops.
- **Never a burden.** If frames keep arriving late (under about twenty a second
  for a couple of seconds, after the page has had four seconds to load) the
  strands settle where they are and stay a still drawing for that visit.
- **Reduced motion.** With reduced motion set, the strands are one still
  drawing, the photograph does not drift, and the tiles and chart show at once.
  Switching the setting mid-session takes effect at once.
- **Without script** the canvas is empty and the bands are plain indigo with
  the grain.
- **Decoration only.** The canvas is `aria-hidden` and ignores the pointer.
- **Do not copy it elsewhere.** It belongs to the indigo of the home page. It
  must not go behind body text on cream, on forms, or on inner pages.

To change how it looks, edit `STRAND_SETS` at the top of the strands block in
`behaviors.js`: the number of lines, where a ribbon sits, its tilt, how far it
opens (`fan`) and the opacity of its tiers. If the lines are made stronger, run
the contrast check again (see the README), because the words sit over them.

With reduced motion set, or without script, every arrival above is off and the
final state shows, so text is never hidden waiting for an animation. Photographs
that are embedded in the single file are not lazy loaded and are decoded in idle
time, so they are ready before they scroll into view.

## Accessibility

- Results of the last full run are listed in `README.md` under "Checks run on
  this build". They cover axe-core (WCAG 2.0, 2.1 and 2.2 AA) on all 54 pages,
  a contrast scan of every route, horizontal overflow at several widths and the
  keyboard routes below.
- Contrast: the text pairs in the token table are 4.5:1 or better (the lowest is
  4.7:1, coral text on the lilac tile) and graphics and input borders are 3:1 or
  better (the lowest is 3.2:1, the coral marks on cream). The contrast scan of
  every route at 1440 and 390 px flags one text node, the disabled "Previous"
  button on the first blog page, which is exempt.
- Keyboard: skip link first, a visible 2 px focus ring on every stop (light on
  indigo surfaces), menus and the drawer open and close with the keyboard and
  return focus to their trigger, the drawer keeps focus inside while open. The
  drawer is shown at once when it opens (no transition on its visibility), so
  focus always lands inside it, even on a slow device. The
  home page chooser is one tab stop and moves between tabs with the arrow keys,
  Home and End. The quick start pills in the hero open the matching tab before
  the page scrolls to it.
- The section rail is a labelled `nav` ("On this page"). Every dot is a link
  with a text name, the current one carries `aria-current="location"`, the name
  shows on keyboard focus as well as on hover, and the whole rail is removed
  (`display: none`) on phones, tablets and any touch device.
- Reduced motion is respected throughout, including the strands, which become
  a still drawing, and the word-by-word headings, which are never split.
  Transitions are switched off outright (0 s) rather than shortened: a very
  short transition still waits a frame, and anything shown by its parent (a
  menu) stayed hidden for that frame, which could stop focus moving into it.
- Text over the strands is measured on the rendered pixels while they move (see
  the README). The calm layer is what keeps it clear.
