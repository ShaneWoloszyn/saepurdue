# QA report

Run on 2026-12-17 against the built site (`npm run build`, 14 pages).

## How it was tested, and what could not be

This build environment has no web browser, and its network rules block downloading one (Playwright's browser download is switched off here). So **no screenshots, live keyboard run or Lighthouse score could be taken in this environment.** Instead the site was checked with tools that do run here, and every layout rule was worked through by hand at each width. The checks that need a real browser are listed at the end as a short script to run on the first Netlify deploy preview.

| Check | Tool | Result |
|---|---|---|
| Content rules: no `[TODO]`, "coming soon", lorem ipsum, "under construction", old WordPress links, the word "password" | `scripts/check-build.mjs` (runs on every build) | Pass, 14 pages |
| Internal links and files exist | `scripts/check-build.mjs` | Pass, 0 broken |
| One `<h1>` per page, `lang`, every image has `alt` | `scripts/check-build.mjs` | Pass |
| HTML validity and accessibility rules (landmarks, labels, ids, ARIA, buttons) | `html-validate` 9, recommended rules | Pass after fixes below |
| Colour contrast | WCAG formula on every text/background pair in the palette | Pass (all text 5.3:1 or better; see table) |
| External links | Web reader (direct requests are blocked here) | See table |
| Layout at 360, 390, 430, 768, 1280, 1440 | Manual walk-through of the CSS at each width | Fixes below |
| Reduced motion | CSS review | Pass: every animation and smooth scroll sits inside `prefers-reduced-motion: no-preference`, with a global override for `reduce` |
| Keyboard and focus | Code review of markup and `src/scripts/site.ts` | Pass, with the fixes below |

## Findings and fixes

| # | Finding | Fix |
|---|---|---|
| 1 | Two navigation landmarks were both named "Main" (desktop nav and mobile menu), and page mastheads used a second `<header>`. Screen readers would list confusing duplicate landmarks. | Mobile menu nav renamed "Site menu"; masthead is now a plain `div`. |
| 2 | Honors tab buttons had no `type`. | Added `type="button"`. |
| 3 | Links to `/academics/honors/#gpa` etc. landed on the first tab, hiding the list the link pointed to. | Tabs now open the panel named in the address, and follow hash changes. |
| 4 | Forms placed inside dark sections (the newsletter form under The Lion's Tale) would have inherited light text on a white form. | Forms always use dark text; links inside them use purple. |
| 5 | 390px: logo, "Join SAE" button and Menu button needed ~354px of a ~349px row. | Tighter header spacing and button padding (now ~328px). Below 380px the header button hides; the same action is at the bottom of the menu and in the hero. |
| 6 | 600–760px: the intramural scoreboard's "90-72-2" was wider than its cell. | Smaller fluid size for scoreboard figures, and they may wrap. |
| 7 | ~950px and 1280px: the giant "$21,690" figure could run past its column. | Largest numeral size reduced (`--numeral-xl` max 10rem, slower growth). |
| 8 | Desktop home hero: the headline was pulled 4rem over the photo, putting dark text on an uneven photo background. | Removed the overlap; the headline stays on paper. |
| 9 | Full-bleed photos use `100vw`, which includes the scrollbar on Windows and could cause a sideways scroll. | `overflow-x: clip` on `body` (keeps the sticky header working). |
| 10 | The mobile menu used the `hidden` attribute, but the sheet's own `display: flex` overrode it, so the hidden sheet stayed in the layout. | Global `[hidden] { display: none !important }`; the opening slide still runs. |
| 11 | Without JavaScript the Menu button does nothing. | Footer now lists every main page on every page. |
| 12 | Purdue's hotline page is a general anonymous misconduct hotline, and the FSCL risk page is health and safety resources. | Link text now says exactly that. |
| 13 | Telephone numbers could break across lines. | `white-space: nowrap` on phone links. |
| 14 | The 404 page was listed in the sitemap. | Excluded (with /thanks/). |

### Found by the independent review, and fixed

| # | Finding | Fix |
|---|---|---|
| 15 | Mobile home hero text sat over the unshaded part of the photo. | On phones the text now sits on deep purple below a shorter photo. |
| 16 | Gold-ink labels and the purple focus ring were used on some dark areas (philanthropy band, Recruitment and 404 heroes, mobile home hero, footer), about 2.1–2.3:1. | Every dark area now uses gold labels and a gold focus ring. |
| 17 | Some links on dark heroes (404 page) inherited purple. | Dark heroes and bands use the dark-area link colour. |
| 18 | News items and events with a badly written date could break the build; events ignored `endDate`; philanthropy events never showed; event links were ignored. | Dates are checked; multi-day events stay up until `endDate`; philanthropy events show on Chapter Life; event links show everywhere. |
| 19 | Rush dates that had passed still showed until the term ended, and a dates section could be left empty after its rows expired in the browser. | Past rush events drop at build time; a section with no rows left is removed in the browser. |
| 20 | Notes about the old site showed on live pages (season and semester labels, Past officers, 404). | Reworded; the build now fails on any mention of the old site or the migration. |
| 21 | Claims with no source in the design doc (Indiana law, "True Gentleman Experience", SAE's office phone, the creed's author, two Purdue report links and others). | Removed, or the source added to the design doc. |
| 22 | Brochure facts read as current; undated old counts (325,000 initiates, 135+ clubs). | Brochure facts say "2024 recruitment brochure"; undated counts hidden as placeholders. |
| 23 | "Pledging $5,000" on the donor list. | "Committing"; the build fails on "pledge" outside a no-pledging statement. |
| 24 | Membership figures and the Fall 2018 flipbook were missing. | Shown on About (with terms) and Alumni. |
| 25 | Old PDF redirects used patterns Netlify may not support, and a catch-all sent every old file to Home. | One exact redirect per old file. |
| 26 | Footer links were 40px tall. | 44px. |
| 27 | Banner could show without link text; 404 left out two main pages; philanthropy band had no heading; officer photo folder didn't match the docs; Node version mismatch. | All fixed. |

## Contrast

| Text / background | Ratio |
|---|---|
| Ink on paper | 15.8 |
| Muted grey on paper / paper-2 / white | 6.5 / 6.0 / 7.3 |
| Gold-ink labels on paper / paper-2 | 5.8 / 5.3 |
| Purple on paper (years, numbers) | 6.2 |
| Paper on deep purple | 15.3 |
| Gold on deep purple | 10.0 |
| Ink on gold button | 10.4 |
| White on purple button | 7.0 |
| Footer small print on deep purple | 10.3 |
| Home hero text on mobile (now on deep purple below the photo, not over it) | 15.3 |
| Gold labels (eyebrows) on every dark area: footer, bands, Recruitment and 404 heroes, mobile home hero | 10.0 |
| Focus ring: purple on light areas / gold on dark areas | 6.2 / 10.0 (non-text, needs 3) |
| Form field borders on white | 3.5 (non-text, needs 3) |

The large outlined "1893" and "404" numerals are decorative and hidden from screen readers.

## External links

| Link | Result |
|---|---|
| saepurdue.causevox.com | Loads, titled "Indiana Beta Annual Fund". |
| purdue.edu/hotline | Purdue's anonymous misconduct hotline. |
| purdue.edu/fscl/resources/risk-management.php | FSCL health and safety resources. |
| purdue.edu/fscl/resources/reports.html | FSCL chapter reports (checked earlier). |
| sae.guardianconduct.com/incident-reporting | Loads as "Guardian, Sigma Alpha Epsilon", but the reader saw no form text; confirm it is SAE's current incident form (listed in the handoff). |
| purdue.edu/odos/…/disciplinary_status.html | Could not be read here; confirm it opens. |
| sae.net, instagram.com/saepurdue, facebook.com/saepurdue, x.com/saepurdue | Blocked from this environment; click once on the preview. |

## Performance notes

- No framework JavaScript. One small script (menu, tabs, dates, lightbox, video) and inline JSON.
- Home hero is a `<picture>` with AVIF and WebP at 480–1632px, loaded eagerly with high priority; every other image is lazy and responsive.
- Two font files are preloaded; others load only for the characters a page uses (Greek only where ΣΑΕ appears).
- The recruitment video loads only when tapped.
- One stylesheet, 30 KB before compression.

## Run on the first deploy preview (about 15 minutes)

1. Chrome DevTools device bar at 360, 390, 430, 768, 1280 and 1440 wide: every page, look for sideways scrolling and text running into edges.
2. Lighthouse (mobile) on Home, Recruitment and Alumni. Expect 90+ in all four; note anything under.
3. Keyboard only on Home and Recruitment: Tab from the top (skip link first), open and close the menu with Enter and Esc, open FAQ answers with Enter, switch honors tabs with the arrow keys, play the video.
4. Turn on "reduce motion" in the operating system and reload Home: nothing should slide or fade.
5. Click each external link in the table above.
