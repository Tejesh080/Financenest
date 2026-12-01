# Live site audit: financenest.au (captured 1 December 2026)

Findings from analysing every page of the current site. Useful talking points
for the redesign presentation. Content quoted here is from the live site.

## Search visibility
- **34 of 54 pages carry `<meta name="robots" content="noindex, noimageindex, nofollow, nosnippet">`.**
  Affected: every Home Loans and Other Loans service page, all 16 calculators,
  Compare Rates, the Hardship Hub, Working With A Broker and the FAQ page.
  These are the pages most likely to win search traffic. The tag is probably
  applied because the copy is shared Loan Market template copy (duplicate
  content across franchise sites). Locally written copy would let these pages
  be indexed.
- The Savings Planner page reuses the Borrowing Power page's title and meta
  description ("How much can I borrow? | Borrowing power calculator").
- The Blog page title ends "| Loan Market" instead of The Finance Nest.
- Next Home Loans uses a generic title ("Mortgage & Loan Brokers | The Finance Nest").
- No `og:image` is set on any page, so shared links show no preview image.

## Content and trust
- Lender count is stated two ways: "over 100 lenders" (lender panel) and
  "over 60 banks and lenders" (service pages, Compare Rates).
- Role titles differ between the Our Team page and profile pages
  (Ritesh: "Finance & Mortgage Specialist" vs "Finance Specialist";
  Denholm: "Finance Specialist" vs "Financial Specialist"; Peter's title uses "I"
  as a separator on the team page and "|" on his profile).
- Home page footnotes 1 and 2 appear in the footer, but no matching markers
  appear in the page content.
- The Our Partners page has no partner listings, although its meta description
  promises help with utilities, insurance and financial planning. Its footer
  still carries the partner referral disclosure.
- Alberto Curiel's Instagram link on the Our Team page is a broken relative URL
  (`/about/our-team/alberto_curiel_mb`).
- Small copy errors: "It all starts with taking about few minutes" (First Home
  Loans, Self Employed), "What much will my loan repayments be?" (Construction
  Loans), "The two most purposes" (Personal Loans FAQ), "We know the Kyabram
  property market and understands the community" (Kyabram).
  These are preserved verbatim in the concept and flagged here.

## Experience and performance
- The hero "Get Started" button is grey with bronze text, low contrast.
- The home page hero image is 1440 x 380 px, soft on modern displays.
- Team headshots are 200 x 200 px.
- Calculators are 2013-era GBST widgets (Highcharts 3.0.8) in iframes.
- Compare Rates renders entirely client-side; crawlers see an empty page.
- An empty duplicate lender-panel component renders on several pages.
- The enquiry form's country selector lists 244 countries before the phone field.
- The Google Static Maps API key is exposed in page HTML (normal for static
  maps, but it should be referrer-restricted).
- The stamp duty calculator opens on Queensland at $420,000, although the
  office is in Adelaide. The concept uses the same calculator data and rules
  (GBST data, state notes dated July 2026) but opens on SA.
- Stamp duty state notes come from the calculator vendor and contain typos
  ("First Home Owners are be eligible", "retrospecitively"). Preserved verbatim.

## Accessibility check of the concept
- Automated audit (axe-core 4, WCAG 2.0, 2.1 and 2.2 level AA rules) on all 54
  pages (53 routes and the 404 page) at 1440 px and at 390 px: no violations.
  A separate contrast scan of every text node at 1440 px finds one exempt
  element, the disabled "Previous" button on the first blog page.
- Manual checks covered keyboard use of the skip link, menus, drawer, search,
  tabs, accordions, forms and calculators with a visible focus ring on every
  stop, and reduced-motion support (nothing on the site loops or moves on its
  own).
- No horizontal overflow on any of the 53 routes at 390, 768, 1024, 1180, 1280
  and 1440 px. The header fits from 1100 to 1920 px.
- Fixes made along the way: scrollable comparison tables are keyboard
  focusable and labelled, tick and cross marks carry "Yes" and "No" text for
  screen readers, and external article links say they open in a new tab.
