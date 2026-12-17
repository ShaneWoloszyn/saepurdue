# QA report

Run on 2026-12-17 against the built site (`npm run build`, 14 pages). Re-run the same day after the round 2 redesign (`docs/redesign-brief.md`); the round 2 results come first, the round 1 findings follow as a record.

## How it was tested, and what could not be

This build environment has no web browser, and its network rules block downloading one (Playwright's browser download is switched off here). So **no screenshots, live keyboard run or Lighthouse score could be taken in this environment.** Instead the site was checked with tools that do run here, and every layout rule was worked through by hand at each width. The checks that need a real browser are listed at the end as a short script to run on the first Netlify deploy preview.

| Check | Tool | Result |
|---|---|---|
| Content rules: no `[TODO]`, "coming soon", lorem ipsum, "under construction", old WordPress links, the word "password" | `scripts/check-build.mjs` (runs on every build) | Pass, 14 pages |
| Internal links and files exist | `scripts/check-build.mjs` | Pass, 0 broken |
| One `<h1>` per page, `lang`, every image has `alt` | `scripts/check-build.mjs` | Pass |
| HTML validity and accessibility rules (landmarks, labels, ids, ARIA, buttons) | `html-validate` 9, recommended rules | Pass after fixes below |
| Colour contrast | `npm run contrast` (WCAG formula, colours read from `global.css`) | Pass: all text 5.9:1 or better except gold on the purple issue tile, 4.9:1 (see table) |
| External links | Web reader (direct requests are blocked here) | See table |
| Layout at 360, 390, 430, 768, 1280, 1440, 1920, 2560 | Manual walk-through of the CSS at each width, plus scaled mock-ups of the Home hero drawn from the real image and fonts (390, 1024, 1440, 2560) | Pass after the fixes in round 2 below |
| Reduced motion | CSS review | Pass: every animation and smooth scroll sits inside `prefers-reduced-motion: no-preference`, with a global override for `reduce` |
| Keyboard and focus | Code review of markup and `src/scripts/site.ts` | Pass, with the fixes below |

## Round 2 (redesign) results

Build: `npm run build` passes ("Site check passed: 14 pages, no placeholders, no broken internal links."). `html-validate` (recommended rules, project config) on every page in `dist/`: no errors. Contrast: table below, all pass.

**Width walk-through.** Every section's content now sits in one centred 76rem container, so at 1280, 1440, 1920 and 2560 the left edge of every heading, paragraph, photo and list is the same line, and the right edge mirrors it. The only things wider than the container are section backgrounds and the Home hero art (full width up to 1800px, centred on the same axis).

| Width | What was checked | Result |
|---|---|---|
| 360 | Header (logo + Menu; Join button hidden below 380px as before); hero art 360px wide, ΣΑΕ caps about 80px tall, about 14px of them above the photo, tops about 16px below the band edge; H1 on two lines; full-width Join button; national figures in two columns (148px each, longest "258,000+" about 105px); ledger date column 5.25rem | No overflow. Nothing uses `100vw`; the SVG letters stay inside about 26–90% of the art width; `body { overflow-x: clip }` stays as a safety net. |
| 390 / 430 | Header row about 332px of 349px; hero as 360 | Pass |
| 768 | Everything single column (two columns start at 900px); chapter and membership numerals three across; national row two columns with the fifth figure across the row | Pass (see R12) |
| 900–999 | Two-column layouts begin; hero copy above the art (H1 in 7/12, about 468px, two lines at 65px); desktop nav still behind Menu until 1000px | Pass |
| 1280 / 1440 | Hero: copy, then ΣΑΕ (tops about 44px under the buttons at 1440), then the Lodge; at 1440×900 the fold falls on the lawn below the ground floor. Numerals three across (about 357px columns; "$10,000+" about 260px). Band figure "$21,690" in the 7/12 column. | Pass |
| 1920 / 2560 | Container 1216px centred; hero art 1800px centred, its left and right 7% faded into the band; text column and art share the centre line | Pass; nothing looks pushed to one side |

| # | Finding (round 2) | Fix |
|---|---|---|
| R1 | Layout read as shoved right at 2560: photos bled to the screen edge with `100vw` maths while text sat in the container; 12-column offsets left 300px voids between headings and their text; the pull quote hung right; the ghost "1893" overlapped the H1. | One container, one 5/7 grid with no offsets, no bleed maths, pull quote centred at 44rem, ghost numeral removed. All inline `grid-column` and spacing styles removed from pages. |
| R2 | Cream backgrounds (`--paper`, `--paper-2`), including baked into the app icons and `site.webmanifest`. | White and violet-grey; icons regenerated on white; manifest and `theme-color` #FFFFFF. No cream hex value remains in `src/`, `public/` or `scripts/`. |
| R3 | Spacing stacked differently per section (`section--tight`, `rule-top`, 6rem split offsets, inline margins). | One `--section` value; hairline between same-background sections; `.stack` flow spacing. |
| R4 | The cutout's big tree is cut flat at the photo's top edge, which showed as a hard line against the band once letters sat behind it. | Top 12% of the photo fades into the band (CSS mask); above 1800px the sides fade too. |
| R5 | Hero letters placed with a font's line box would shift when Literata is late or a fallback draws them. | Letters are SVG text in the image's own coordinate grid, each glyph centred on its own x, baseline fixed. |
| R6 | A two-column section whose second column is hidden (Lion's Tale with no PDFs yet) would leave an empty half. | `.cols > :only-child` spans the row (max 48rem). |
| R7 | Action-list rows (Home links, Academics honors) laid the title, sub-line and arrow side by side, because the title was a bare text node in a flex row. | Rows are a small grid: title, sub-line under it, arrow on the right. |
| R8 | Recruitment hero and Home "Who we are" both use the stone photo, and Recruitment's Why join used it a third time. | Recruitment Why join is now a typographic two-column list. |
| R9 | (Superseded by R14.) Hero letters read weakly: only about 40% of the Σ showed and the Ε, with its lower arm in the trees, read as an F. | Letters raised so their upper part stands in the dark band: font-size 600, baseline y = 200 (was 342.5), Ε centred at x 1374.7 (was 1394.7). Reserved space above the photo is now `13.6cqw` (221 of 1632px) plus air. Composite check with the real cutout, fade and Literata Greek 600: Σ 69%, Α 99%, Ε 86% visible, the Σ and Ε visibly cut at the bottom. `src/pages/index.astro`, `global.css` `.hero-stage`, design doc 7.8. |
| R10 | Blue fringe: about 10,400 opaque sky-blue pixels left along the tree edges and in canopy holes (top 300 rows), a speckled halo on the dark band. | `scripts/defringe.mjs` writes `assets/hero/lodge-cutout-clean.webp` (original kept): blue-dominant sky pixels removed, blue cast neutralised and alpha eroded 1px along the edge. Blue-dominant opaque pixels in the top 300 rows outside the house dormer: 10,437 before, 0 after (10 after Astro's 1632px re-encode). |
| R11 | Around the Lodge fallback: the @saepurdue tile at 2fr left about 280px of empty space under the photos on desktop and an empty cell on phones; Home repeated the stone photo from "Who we are". | Phones: the tile is a full-width bar, photos pair up and an odd last photo spans the row. From 600px: one row of equal squares (`--ig-n` = tile + photos), at most 18rem each. Home passes `exclude` so the stone photo is not repeated. |
| R14 | Second review: R9's setting (600 / baseline 200) left the Α floating above the roof, so the letters did not read as behind the house; the Α–Ε gap was tighter than Σ–Α; on Home the Instagram fallback, with the stone photo excluded, was the handle plus the uncredited painting in a half-empty row. | Letters now font-size 520, baseline y = 300, x 600 / 965 / 1320; reserve above the photo `4cqw` plus air. Composite with the clean cutout: Σ about 48% visible (lower half in the big tree), Α about 85% (feet behind roof and dormer), Ε about 80% (still reads as Ε). R9 is superseded. Instagram fallback leaves out captioned photos (the painting needs its credit) and, with fewer than two photos left, shows only the @saepurdue bar at full width. This also applies on Chapter Life, where the "On Instagram" section is just the bar until more chapter photos are added to `content/gallery.json`. |
| R12 | Orphans: national figures (5) ended 4+1 or 2+2+1; Home chapter numerals (3) and About membership numerals (3) ended 2+1. | Three items go three across from 600px (four: 2×2, then four across from 900px), with the numeral sized `min(var(--numeral), 6cqi)` so "$10,000+" fits its column. National row: two columns with the odd last figure across the row, all five in one row from 900px (`min(var(--numeral-sm), 3.5cqi)`). About's membership numerals moved below the painting and text, across the full container. |
| R13 | Nits: Literata Greek arrived late for the hero; the header Join button could wrap; footer on phones ended with a lone Follow column; About, Chapter Life and Alumni had a hairline above and below the jump links. | Home preloads `/_astro/literata-greek-wght-normal.*.woff2` (same URL as the `@font-face`, checked in `dist/index.html`); `.header-cta { white-space: nowrap }`; footer: Follow spans the last row on phones with its links in two columns, three columns from 600px; the masthead's own hairline is dropped when the jump links follow it. |

## Round 1 findings and fixes

Rows 8, 15 and 16 concern the round 1 stone-photo hero, which round 2 replaced.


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

## Contrast (round 2)

Output of `npm run contrast`. 4.5 is the minimum for normal text; 3 for large text (24px+, or 18.7px+ bold) and for non-text parts such as focus rings and field borders.

| Text / background | Colours | Ratio | Needs | Result |
|---|---|---|---|---|
| Body text on white | #16101c on #ffffff | 18.67 | 4.5 | Pass |
| Body text on violet-grey sections | #16101c on #f4f2f7 | 16.79 | 4.5 | Pass |
| Muted text on white | #5a5463 on #ffffff | 7.28 | 4.5 | Pass |
| Muted text on violet-grey | #5a5463 on #f4f2f7 | 6.55 | 4.5 | Pass |
| Gold-ink eyebrows and labels on white | #7a5800 on #ffffff | 6.51 | 4.5 | Pass |
| Gold-ink eyebrows and labels on violet-grey | #7a5800 on #f4f2f7 | 5.86 | 4.5 | Pass |
| Purple-ink links, ledger dates, national figures on white | #4a2f6e on #ffffff | 10.92 | 4.5 | Pass |
| Purple-ink on violet-grey | #4a2f6e on #f4f2f7 | 9.82 | 4.5 | Pass |
| Purple timeline years and list numbers (24px+) on white | #5b3a86 on #ffffff | 8.77 | 3 | Pass |
| Purple timeline years and list numbers on violet-grey | #5b3a86 on #f4f2f7 | 7.89 | 3 | Pass |
| White on purple (button, Instagram tile, issue tile, monogram) | #ffffff on #5b3a86 | 8.77 | 4.5 | Pass |
| White on purple-ink (hover) | #ffffff on #4a2f6e | 10.92 | 4.5 | Pass |
| Ink on gold (Join button, rush banner) | #16101c on #f2b81b | 10.35 | 4.5 | Pass |
| Ink on gold hover | #16101c on #f7c94d | 11.93 | 4.5 | Pass |
| Light text on deep purple (hero, bands, footer, menu) | #f6f3f9 on #1f1230 | 16.09 | 4.5 | Pass |
| Muted light text on deep purple | #cdc3da on #1f1230 | 10.45 | 4.5 | Pass |
| Gold on deep purple (eyebrows, figures, ledger dates) | #f2b81b on #1f1230 | 9.81 | 4.5 | Pass |
| Deep purple on light (outline button hover on dark) | #1f1230 on #f6f3f9 | 16.09 | 4.5 | Pass |
| White on ink (skip link, jump-link hover) | #ffffff on #16101c | 18.67 | 4.5 | Pass |
| Gold eyebrow on the purple Lion's Tale tile | #f2b81b on #5b3a86 | 4.86 | 4.5 | Pass |
| Focus ring, purple on white (non-text) | #5b3a86 on #ffffff | 8.77 | 3 | Pass |
| Focus ring, purple on violet-grey (non-text) | #5b3a86 on #f4f2f7 | 7.89 | 3 | Pass |
| Focus ring, gold on deep purple (non-text) | #f2b81b on #1f1230 | 9.81 | 3 | Pass |
| Form field border on white (non-text) | #8f8696 on #ffffff | 3.49 | 3 | Pass |
| Hero ΣΑΕ letters, gold on deep purple (decorative, aria-hidden) | #f2b81b on #1f1230 | 9.81 | 3 | Pass |

The giant ΣΑΕ in the Home hero is decorative and hidden from screen readers; the real H1 is plain text on deep purple (16.1:1).

## External links

| Link | Result |
|---|---|
| saepurdue.causevox.com | Loads, titled "Indiana Beta Annual Fund". |
| purdue.edu/hotline | Purdue's anonymous misconduct hotline. |
| purdue.edu/fscl/resources/risk-management.php | FSCL health and safety resources. |
| sae.guardianconduct.com/incident-reporting | Loads as "Guardian, Sigma Alpha Epsilon", but the reader saw no form text; confirm it is SAE's current incident form (listed in the handoff). |
| sae.net, instagram.com/saepurdue, facebook.com/saepurdue, x.com/saepurdue | Blocked from this environment; click once on the preview. |

## Performance notes

- No framework JavaScript. One small script (menu, tabs, dates, lightbox, video) and inline JSON.
- Home hero is the transparent WebP cutout at 480–1632px, loaded eagerly with high priority; the letters are SVG text (no image). Every other image is responsive and, below the fold, lazy.
- Two font files are preloaded on every page, plus the Literata Greek subset on Home; others load only for the characters a page uses (Greek only where ΣΑΕ appears).
- The recruitment video loads only when tapped.
- One stylesheet, about 31 KB before compression.

## Run on the first deploy preview (about 15 minutes)

1. Chrome DevTools device bar at 360, 390, 430, 768, 1280, 1440, 1920 and 2560 wide (on Home, check that ΣΑΕ reads clearly with its bottom behind the roof and the Σ fading into the big tree): every page, look for sideways scrolling and text running into edges.
2. Lighthouse (mobile) on Home, Recruitment and Alumni. Expect 90+ in all four; note anything under.
3. Keyboard only on Home and Recruitment: Tab from the top (skip link first), open and close the menu with Enter and Esc, open FAQ answers with Enter, switch honors tabs with the arrow keys, play the video.
4. Turn on "reduce motion" in the operating system and reload Home: nothing should slide or fade.
5. Click each external link in the table above.
