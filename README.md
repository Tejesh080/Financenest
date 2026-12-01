# The Finance Nest: website redesign concept

A complete redesign of [financenest.au](https://www.financenest.au) built from the
live site's own content. Every page of the current site is rebuilt in one design
system ("Quiet ledger": warm off-white, charcoal, the brand gold on the one main
button only, one typeface, photography and few lines), with the same text, team details,
reviews, calculators and compliance information. It is a concept: enquiry forms
validate and confirm, and say so above the fields, but send nothing.

## What is in the package

| Path | What it is |
| --- | --- |
| `dist/the-finance-nest-redesign.html` | Single self-contained file. Open it in any modern browser to present the concept. Fonts, logo, photographs, styles and scripts are inside the file. |
| `dist/site/` | Pre-rendered static export: one real HTML page per route, for hosting and for reviewing SEO markup. Serve the folder with any static server, for example `npx serve dist/site`. |
| `src/` | Source code (see structure below). |
| `docs/AUDIT.md` | Findings from the analysis of the live site. |
| `docs/DESIGN.md` | Design system: principles, colour, type, layout, components, motion, accessibility. |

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

- Home page: a hero that is one photograph band with the headline and actions on
  it (photograph first on a phone), a chooser for the three starting points
  (buying, refinancing, investing) with a compact index of every loan, how we
  work, a
  repayment calculator in the middle of the page, one client quote with the
  lenders under it, about us with a strip of the team, FAQs, articles and Instagram
  posts, enquiry form. Sections that are not part of the three starting points
  are short teasers that link to their full pages, and nothing was removed from
  the site.
- Every photograph carries one warm grade (`--grade` in `src/styles/tokens.css`)
  and one 3 px corner radius, so the hero, the chooser banners, the team photo
  and the article thumbnails read as one set. Instagram tiles keep their own
  colours.
- Resources (blog, FAQs, podcast, Q & A) sit in their own navigation group.
- Reviews are a stationary wall: every review is fully readable and nothing
  scrolls on its own.
- Calculator results sit on a sticky charcoal panel beside the inputs.
- Lender and charity logos sit on a white or charcoal tile, chosen per logo by
  `scripts/logo-tones.mjs` so pale logos stay visible.
- The header phone is an icon button; the number is written out in the hero,
  the footer, the call-to-action band and the mobile action bar. Phone numbers
  never break across lines.
- The full navigation starts at 1280 px. Below that, a menu button opens a
  drawer.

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
  logo-tones.mjs  measures each logo and records whether it needs a white or charcoal tile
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

Requires Node 18 or later. Output goes to `dist/`. The type is Instrument Sans
only, bundled from the `@fontsource-variable/instrument-sans` package; `sharp`
is a dev dependency used only by the two helper scripts in `scripts/`.

## Checks run on this build

- All 53 routes render without script errors, and every image loads.
- No horizontal overflow on any route at 320, 340, 360, 390, 414, 600, 768,
  1024, 1180, 1280 and 1440 px.
- Text on the hero photograph measured against the rendered pixels at 13 widths
  from 320 to 2560 px: at least 4.5:1 for small text and 3:1 for large text.
- axe-core (WCAG 2.0, 2.1 and 2.2 AA) reports no violations on all 54 pages
  at 1440 and 390 px.
- Keyboard use of the skip link, menus, drawer, search, accordions, forms and
  calculators, with a visible focus ring on every stop.
- Text parity against the captured live pages: remaining differences are
  scraper noise (embedded player controls, video titles, anchor ids) and the
  blog index, which is paginated at 12 articles a page instead of 30.

## Notes for production

- Forms: connect `data-c="form"` submissions to the CRM endpoint the live site
  uses, then remove the demonstration notice. Validation and the success state
  are already in place.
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
  now fills the width of the screen, so a production build should use the
  original photograph file from the company.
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
