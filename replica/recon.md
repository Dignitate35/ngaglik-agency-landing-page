# Recon: suitmedia.com (homepage only)

Scope: web, homepage only, for the Ngaglik Agency landing page (a rebrand: only layout patterns and pacing are taken; no copy, logos, or images from suitmedia).
Source: public homepage, read 14 Dec 2026. Reference screenshots in `replica/screens/` (not shipped, gitignored).

## Section inventory (top to bottom)

| ID | section | words | pattern |
| --- | --- | --- | --- |
| S01 | Hero | ~40 | full-screen dark photo, H1 on 2 lines, 1 sentence, 1 outline button, a row of 4 numbers at the bottom |
| S02 | Services | ~210 | centered H2, 2×2 grid: small icon + title + paragraph, one outline button |
| S03 | Work | ~136 | left-aligned H2, 3×3 photo cards: image + client badge + title + 1 line, one button |
| S04 | Clients | ~8 | H2 + logo grid 6×3, one button |
| S05 | Insights | ~65 | H2 + 4 article cards (image, title, 1 line), one button |
| S06 | CTA band | ~12 | dark band, one line + one orange button |
| S07 | Footer | ~60 | short blurb, two link columns, social icons |

Total: ~536 words. Each section has one idea and at most one button.

## Components
- Header: logo left, 5 nav links, search, orange "Contact" button. Sits on top of the dark hero.
- Buttons: orange fill (primary), orange outline (secondary), radius 6px.
- Photo card: 4:3 image, radius 8px, small white badge top-left, title (2 lines max), 1 line of description.
- Stat: big number + small label, separated by thin vertical rules.

## Mapping to Ngaglik
| suitmedia | Ngaglik |
| --- | --- |
| S01 hero + 4 stats | hero with Borobudur photo + 4 real numbers |
| S02 4 services | SEO, Google Maps, Google Ads, Website |
| S03 work grid | 6 cards: 4 SEO sites + 2 Google Ads accounts |
| S04 client logos | skipped (no logos supplied; clients already show in S03) |
| S05 insights | "Who we work with": 4 photo cards (no blog yet) |
| S06 CTA band | free audit band + logomark pattern |
| S07 footer | footer |

## Out of scope
Suitmedia's copy, logos, photos, case studies, and the Inter font (Ngaglik uses Poppins per its guideline).
