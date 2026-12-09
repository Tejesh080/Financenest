# The Finance Nest: website redesign concept

<p align="center">
  <a href="https://finance-nest-concept.vercel.app"><img src="docs/media/preview.gif" width="760" alt="The redesigned home page loading: the headline rises line by line while fine lines drift slowly behind the indigo hero"></a>
</p>

<h3 align="center"><a href="https://finance-nest-concept.vercel.app">Open the live concept</a></h3>

<p align="center">
  <a href="https://finance-nest-concept.vercel.app">finance-nest-concept.vercel.app</a> ·
  <a href="docs/media/walkthrough.mp4">41 second walkthrough (MP4)</a> ·
  <a href="docs/DESIGN.md">Design system</a> ·
  <a href="docs/AUDIT.md">Audit of the live site</a>
</p>

A complete redesign of [financenest.au](https://www.financenest.au), an Adelaide
mortgage and finance broker, built from the live site's own content. Every page
of the current site is rebuilt in one design system, with the same text, team
details, reviews, calculators and compliance information.

> **This is a concept, not the live website.** A notice at the top of every page
> says so and links to the live site. The enquiry forms check what you type and
> show a thank-you panel, which says that nothing was sent. Search engines are
> told not to index it.

## At a glance

| | |
| --- | --- |
| **Live preview** | [finance-nest-concept.vercel.app](https://finance-nest-concept.vercel.app), served by Vercel straight from this repository and redeployed on every push to `main` |
| **Pages** | 53 routes and a 404 page: home, 13 loan pages, 16 calculators, Compare Rates, team and six broker profiles, podcast, blog, FAQs, contact and the policy pages |
| **Content** | Reproduced from the live site as captured on 1 December 2026. Nothing invented: no testimonials, figures, lender relationships or credentials were added |
| **Calculators** | All 16 rebuilt natively with the same formulas and defaults as the live widgets |
| **Search** | 283 blog articles and 42 FAQs, searchable |
| **Look** | "Indigo and cream": a warm cream page, deep indigo for the header, hero and footer, one coral main button, periwinkle pills, white tiles with pastel icon chips, round shapes, Outfit headings, Instrument Sans running text and Geist Mono labels |
| **Motion** | Subtle and once: headings rise word by word, pages cross-fade, content arrives as it scrolls into view. On the home page fine lines drift slowly behind the indigo bands. Everything is still with reduced motion |
| **Accessibility** | axe-core (WCAG 2.0, 2.1 and 2.2 AA) reports no violations on all 54 pages at 1440 and 390 px |
| **Offline** | Every image, font, style and script ships inside the build |

## See it

- **Live.** Open [finance-nest-concept.vercel.app](https://finance-nest-concept.vercel.app) on any phone or
  computer and tap through all 53 pages. It is the static export in
  `dist/site/`, served by Vercel from this repository, so every push to `main`
  redeploys it. Search engines are told not to index it, by a `noindex` tag on
  every page and an `X-Robots-Tag` header (`vercel.json`).
- **One file.** Download [`dist/the-finance-nest-redesign.html`](dist/the-finance-nest-redesign.html)
  and open it in any modern browser. Fonts, logo, photographs, styles and
  scripts are inside the file, so it works offline and is the easiest way to
  present the concept without a connection.
- **On your own machine.** Serve the static export with any static server, for
  example `npx serve dist/site`.
- **As a clip.** [`docs/media/walkthrough.mp4`](docs/media/walkthrough.mp4)
  walks through the home page (hero, loan chooser and tiles, how we work, the
  calculator, the quote band), then changes page to First Home Loans and opens
  an FAQ.

## Screens

<p align="center">
  <img src="docs/media/hero-desktop.jpg" width="900" alt="Home page hero on a desktop: the headline Your Trusted Finance Partners on indigo, with fine woven lines to either side and the Adelaide riverbank photograph below">
</p>

<p align="center">
  <img src="docs/media/home-phone.jpg" width="900" alt="Four phone screens of the home page: the hero, the loan chooser, the repayment calculator and the client quote band">
</p>

| | |
| :---: | :---: |
| <img src="docs/media/home-loans.jpg" width="430" alt="Home page loan chooser with Buying, Refinancing and Investing tabs"><br>Home: the loan chooser | <img src="docs/media/home-loan-tiles.jpg" width="430" alt="Every loan by name as white tiles with pastel icon chips"><br>Home: every loan, one tap away |
| <img src="docs/media/home-how-we-work.jpg" width="430" alt="The four steps of how the brokers work on white number discs joined by a coral line"><br>Home: how we work | <img src="docs/media/home-calculator.jpg" width="430" alt="Repayment calculator with three sliders and the result on an indigo panel"><br>Home: the repayment calculator |
| <img src="docs/media/home-quote-band.jpg" width="430" alt="Indigo band with a client quote and the lender panel"><br>Home: client quote and lenders | <img src="docs/media/page-first-home-loans.jpg" width="430" alt="First Home Loans page: label, heading, lead and the banner photograph blended into the cream page"><br>A loan page: First Home Loans |
| <img src="docs/media/page-reviews.jpg" width="430" alt="Google reviews, each on its own white card"><br>Google reviews | <img src="docs/media/page-repayment-calculator.jpg" width="430" alt="Loan repayment calculator page with inputs beside the results panel"><br>A calculator: loan repayments |
| <img src="docs/media/page-compare-rates.jpg" width="430" alt="Compare home loan rates page with filters above the results"><br>Compare Rates | <img src="docs/media/page-our-team.jpg" width="430" alt="Our team page with the group photograph of the brokers"><br>Our team |

All of these are captures of this build. The words and pictures in them are the
live site's own; where each picture came from is listed under [Images](#images).

## Latest refinements

The last two rounds were polish: calmer surfaces, a label typeface and subtle
motion. Nothing in the content changed. Before is the previous build, after is
this one.

<p align="center"><img src="docs/media/before-after-1.jpg" width="900" alt="Loan tiles before, in five pastel colours, and after, as white cards with pastel icon chips"></p>

**Tiles.** Every tile is a white card with a soft shadow. The pastel colour now
lives only in the icon chip, so a grid of fifteen reads as one calm set.

<p align="center"><img src="docs/media/before-after-2.jpg" width="900" alt="First Home Loans page before, with an empty white box beside the photograph, and after, with the photograph blended into the cream page and labels in a monospaced face"></p>

**Loan page tops.** The banners come from the live site, where the heading sat
over their pale left half. That half now blends into the cream page, so the
empty white box is gone. Labels, breadcrumbs and captions are set in Geist Mono.

<p align="center"><img src="docs/media/before-after-3.jpg" width="900" alt="Google reviews before, as one block of text, and after, each on its own white card"></p>

**Reviews.** Each Google review sits on its own white card, so a wall of a dozen
reads as separate notes.

**Motion** (see the walkthrough): section and page headings rise into place word
by word and their coral underline then draws itself, pages cross-fade into each
other, loan page banners settle and drift gently as you scroll, button arrows
slip out and back in on hover, and FAQ answers settle as they open.

## What is in the package

| Path | What it is |
| --- | --- |
| `dist/the-finance-nest-redesign.html` | Single self-contained file. Open it in any modern browser to present the concept. Fonts, logo, photographs, styles and scripts are inside the file. |
| `dist/site/` | Pre-rendered static export: one real HTML page per route, for hosting and for reviewing SEO markup. Serve the folder with any static server, for example `npx serve dist/site`. |
| `src/` | Source code (see structure below). |
| `docs/AUDIT.md` | Findings from the analysis of the live site. |
| `docs/DESIGN.md` | Design system: where the look came from, principles, colour, type, layout, components, motion, accessibility. |
| `docs/media/` | The preview, walkthrough clip, screenshots and before-and-after images shown on this page. They are not part of the build. |
| `vercel.json` | Hosting settings for the live preview: serve `dist/site/` as it is (no build step) and send a `noindex` header with every page. |

Every image ships inside the build, so the concept works offline and in previews
that block outside sites. A dismissible notice at the top of every page says it
is a concept and links to the live site.

## Coverage

53 routes: home, Home Loans and Other Loans hubs, all 13 loan pages, the
calculators hub, all 16 calculators (rebuilt natively, same formulas and
defaults as the live widgets), Compare Rates, the Hardship Hub, Our Team, six
broker profiles, Working With A Broker, Our Partners, Kyabram, Hundred For Our
Homeless, Podcast (playable episodes), Q & A, Blog (283 articles, searchable),
FAQs (42 questions, searchable), Contact, Feedback and Complaints, Privacy Policy
and a 404 page.

## Content rules followed

- Copy, headings, lists, FAQs, reviews, team details, footnotes, the credit
  licence statement and the disclaimer are reproduced verbatim from the live site
  (captured 1 December 2026). Nothing is invented: no testimonials, figures,
  lender relationships or credentials were added.
- Short interface labels added for the new layout (for example "Learn more",
  "Open calculator", "Read more") are navigation aids, not claims.
- Blog article bodies are not reproduced. Each card opens the article on
  financenest.au.
- Compare Rates shows the 59 results captured on 1 December 2026 and says so on
  the page. The live page loads current rates each visit.
- The Instagram feed widget is represented by 12 post previews that each link to
  the post.
- Our Partners has no partner listings on the live site, so none are shown.
- Source quirks are preserved and listed in `docs/AUDIT.md` (for example the
  copy errors on a few pages). Where the extractor flattened or misplaced
  content, it was repaired from the page text: duplicated list items are
  removed, stray table cells are unwrapped, and a heading that had been attached
  to the wrong block (the refinancing page's "Loan comparison calculator.") is
  shown above the FAQs again.
- Four articles have no image on the live site. They show the brand mark rather
  than a blank box. Three services have no banner image and keep an empty photo
  cell rather than borrowing another service's picture.
- Decorative emoji in the live copy (heading and list markers on the podcast
  page) are kept as text and muted to greyscale.

## Design notes

The look takes patterns, not branding, from four lender and broker sites (see
"Where it came from" in `docs/DESIGN.md`).

- Home page: a centred hero on indigo (label, headline, the live site's own
  lead, the main button and three quick starts for buying, refinancing and
  investing, then the photograph in a rounded card), a chooser for those three
  starting points with a compact index of every loan on a section that arches
  over the hero, how we work, a repayment calculator in the middle of the page,
  one client quote with the lenders under it, about us with a strip of the team,
  FAQs, articles and Instagram posts, enquiry form. Sections that are not part
  of the three starting points are short teasers that link to their full pages,
  and nothing was removed from the site.
- Motion, subtle and once. Across the site, section and page headings rise
  into place word by word and their coral underline then draws itself, pages
  cross-fade into each other, loan page banners settle and drift gently as you
  scroll, button arrows slip out and back in on hover, and FAQ answers settle
  as they open. On the home page only, fine lines (the strands) drift slowly
  behind the indigo hero and quote band, held back behind the words; the hero
  photograph drifts as it scrolls past, the loan tiles arrive one after another
  and the calculator's chart draws itself while its figures count up. Nothing
  follows the pointer. With reduced motion set all of it is still. The rules
  are under Motion in `docs/DESIGN.md`.
- Small labels (section labels, breadcrumbs, captions, dates) are set in Geist
  Mono, the one technical note in an otherwise friendly type system.
- Every photograph carries one light grade (`--grade` in `src/styles/tokens.css`)
  and the same 20 px corner radius (36 px on the home hero card), so the hero,
  the chooser banners, the team photo and the article thumbnails read as one
  set. Instagram tiles keep their own colours.
- Resources (blog, FAQs, podcast, Q & A) sit in their own navigation group.
- Reviews are a stationary wall: every review is fully readable and nothing
  scrolls on its own.
- Calculator results sit on a sticky indigo panel beside the inputs.
- Lender and charity logos sit on a white or indigo tile, chosen per logo by
  `scripts/logo-tones.mjs` so pale logos stay visible.
- The header phone is an icon button; the number is written out in the hero,
  the footer, the call-to-action band and the mobile action bar. Phone numbers
  never break across lines.
- The header is a floating indigo pill. The full navigation starts at 1280 px;
  below that, a round menu button opens a drawer.

## Source structure

```
src/
  content/        Extracted live-site content (*.generated.js) and curated config (site.js)
  lib/            html templating, formatting, finance maths, stamp duty rules, assets
  components/     header, footer, icons, ui primitives, content blocks, calculator UI
  pages/          one module per page type (home, loans, calculators, rates, team, about, resources)
  app/            behaviours (menus, search, forms, accordions, player), metadata, search index
  routes.js       route table
  main.js         entry: hash routing for the single file, hydration for the static export
  styles/         tokens, base, ui, pages, inner, calculators, home (later files override earlier)
scripts/
  build.mjs       builds the single file and the static export
  logo-tones.mjs  measures each logo and records whether it needs a white or indigo tile
  assets.mjs      one-off helper that made the images in assets/img from the original captures.
                  The results are already in the package, so the build does not need it.
```

### Common changes

- **Edit copy:** content lives in `src/content/*.generated.js`. Each page is a
  list of typed blocks (`rich`, `process`, `cards`, `faq`, `quicklinks`,
  `calculator`, `form`, `reviews`, `lenders`, ...). The block renderer in
  `src/components/blocks.js` decides how each type looks.
- **Add a loan page:** add the page to `PAGES` in `pages.generated.js`, then add
  an entry to `SERVICES` in `src/content/site.js`. The route, menus, footer,
  hubs, related links and search pick it up automatically.
- **Add a calculator:** add a definition to `CALCS` in
  `src/components/calc-ui.js` (defaults, inputs, results), the maths to
  `src/lib/finance.js`, and a row to `CALC_META` in `src/content/site.js`.
- **Change the look:** design tokens are in `src/styles/tokens.css`; the system
  is described in `docs/DESIGN.md`.

### Build

```
npm install
npm run build
```

Requires Node 18 or later. Output goes to `dist/`. The type is Outfit (headings,
buttons and figures), Instrument Sans (running text, forms and tables) and Geist
Mono (small labels), bundled from the `@fontsource-variable/outfit`,
`@fontsource-variable/instrument-sans` and `@fontsource-variable/geist-mono`
packages; `sharp` is a dev dependency
used only by the helper scripts in `scripts/`.

## Checks run on this build

- All 53 routes render without script errors, and every image loads: 425 images
  on 53 pages, checked with the network blocked, none broken and none fetched
  from another site.
- No horizontal overflow on any route at 320, 340, 360, 390, 414, 600, 768,
  1024, 1180, 1280 and 1440 px.
- No text cut off by its container on any route at 320, 340, 350, 360, 390, 768
  and 1440 px, with the word-by-word headings in place (their masks open for
  good once the last word lands).
- Text over the moving strands, measured on the rendered pixels. The page clock
  was stepped through the strands' cycle at 9 viewport sizes from 320 to 1920
  px, and at each stop every pixel of every word in the hero and the quote band
  was compared with what is really behind it (indigo, grain and lines). When
  the strands were added this ran at 12 stops, and again at double pixel
  density; on this build, with the new label face, it ran again at 6 stops.
  Nothing fell under its limit in any run. Lowest contrast found behind any
  pixel across the last two runs: in the hero 8.57:1 for the white headline
  words and 3.97:1 for the coral word (large text, 3:1 needed; half of its
  pixels are at 5.81:1 or better), 5.72:1 for the label and intro paragraph, 6.72:1 for the
  photo caption and 9.53:1 for the phone number and second button; in the quote
  band 11.60:1 for the quote, 5.69:1 for the coral words in the heading, 6.42:1
  for the label and 5.49:1 for the small print.
- Motion, 30 checks. The strands draw about 30 times a second
  while their band is on screen, and not at all while it is off screen, while
  the tab is hidden, after leaving the home page through the page cross-fade, or with reduced motion (one
  still drawing; switching the setting mid-session takes effect at once). A
  device slowed 40 times stops trying and keeps a still drawing. The hero
  photograph covers its card at every scroll position while it drifts. The 15
  loan tiles and the calculator chart always end fully shown. The strands also
  draw on the static export. In a browser with no graphics card (software
  rendering, the worst case) the main thread was busy about 20% of the time with
  the strands on screen at 1440 x 900 (about 2% of it script) and 13 to 17% on a
  390 x 844 phone at triple density, against about 0% with the strands off
  screen. Every section heading on the home page splits, rises and opens its
  masks; inner page headings do the same as the page opens.
- Page changes: after leaving the home page from 3,000 px down, the new page
  is at the top from its first frame, with motion on and with reduced motion,
  and focus moves to its heading.
- axe-core (WCAG 2.0, 2.1 and 2.2 AA) reports no violations on all 54 pages
  at 1440 and 390 px.
- A contrast scan of every text node on all 53 routes at 1440 and 390 px finds
  one item under 4.5:1, the disabled "Previous" button on the blog index
  (2.54:1; disabled controls are exempt).
- Keyboard walk of the home page: the skip link is the first stop and all 60
  tab stops have a focus ring. The Home Loans menu closes on Escape and hands
  focus back to its button, the mobile drawer takes focus as it opens (12 out
  of 12 tries; before this build it missed about 1 in 4 with reduced motion
  on), keeps it inside and gives it back on Escape, the loan tabs answer to the arrow, Home and End keys, and the
  section rail links land each section below the header.
- Forms: on the home, contact and self-employed pages (single file and static
  export) an empty submit shows the field errors, and a valid entry shows the
  thank-you panel with focus moved to it. The country code reads in full
  ("Australia +61") at the 12 widths tried from 320 to 1440 px.
- First screen: at the 14 sizes tried, from 320 x 568 to 2560 x 1300, the
  headline and the main button are visible without scrolling, and from 360 x 640
  up so are the second button and the phone number.
- Text parity against the captured live pages: remaining differences are
  scraper noise (embedded player controls, video titles, anchor ids) and the
  blog index, which is paginated at 12 articles a page instead of 30.

## Notes for production

- Forms: nothing is sent yet. Connect `data-c="form"` submissions to the CRM
  endpoint the live site uses, then reword the thank-you panel, which still says
  the concept sent nothing. Validation and the success state are already in
  place.
- Rates: replace the snapshot in `rates.generated.js` with a live call to the
  rates service, rendered server-side so search engines can read it.
- Search engines: the concept sets `noindex` on purpose. Remove it for a live
  build, and see `docs/AUDIT.md` for the pages that are noindexed today.
- Stamp duty data and rules are the same as the current calculator vendor's,
  including the state notes (last updated July 2026). Review them against each
  state revenue office before launch.

## Images

- Home hero: `assets/img/adelaide-riverbank.webp`, the live home page's own
  1440 x 380 photograph, re-encoded at quality 88 by `scripts/assets.mjs`. It
  sits in a rounded card up to 1240 px wide, so a production build should use
  the original photograph file from the company.
- Service hero banners and the lender panel: captured from financenest.au in a
  browser, saved to `assets/img/m/hero-*.webp` and `lender-panel.webp`.
- Blog thumbnails (279 of 283): cropped from a full-page capture of the live
  blog listing, `assets/img/m/blog-NNN.webp`.
- Lender logos, S3 images, podcast artwork, YouTube video thumbnails: downloaded
  from their public URLs.
- Loan-type symbols: the live home page's own SVG icons, recoloured, in
  `src/content/loan-icons.generated.js`.
- Instagram: 12 recent post previews from the live home page feed,
  `assets/img/ig-NN.webp` and `src/content/instagram.js`. Each links to the post
  on Instagram. The home page shows six, with the other six behind a "More posts" toggle.
- `src/lib/media.js` maps a live image URL to its local copy and falls back to
  the live URL when no copy exists.
