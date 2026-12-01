// Alternate accent colourways, for side-by-side comparison builds only:
//   ACCENT=cobalt node scripts/build.mjs
// The shipped default is written into src/styles/tokens.css. Nothing here is bundled unless ACCENT is set.
// Each set keeps the same roles: accent (graphics), accent-deep (text on paper, 4.5:1 or better),
// accent-soft (label fill), accent-wash (quiet band), accent-on-dark (marks on charcoal).
export const COLOURWAYS = {
  lagoon: { accent: '#17808A', 'accent-deep': '#0C5C64', 'accent-soft': '#D6EAE7', 'accent-wash': '#E3EEEA', 'accent-on-dark': '#5FD0CB' },
  cobalt: { accent: '#3550D8', 'accent-deep': '#2338B0', 'accent-soft': '#DFE4F8', 'accent-wash': '#E6E9F6', 'accent-on-dark': '#9DB0FF' },
  plum: { accent: '#8A3F78', 'accent-deep': '#6A2A5C', 'accent-soft': '#EEDDE8', 'accent-wash': '#EFE3EA', 'accent-on-dark': '#E3A4D0' },
};
