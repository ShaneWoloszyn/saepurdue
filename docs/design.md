# saepurdue.com rebuild: design doc

Indiana Beta chapter of Sigma Alpha Epsilon at Purdue University. Founded May 18, 1893. 406 Littleton St., West Lafayette.

Written 2026-12-17 before any code. The site in this repo is built from this doc. Where the build had to differ, the difference is noted in `docs/handoff.md` under "Decisions".

**Revised 2026-12-17 (round 2)** after Shane reviewed the first build at 2560px: the cream theme is gone, the layout uses one centered container and one two-column system, the Home hero puts a giant ΣΑΕ behind the Lodge, and facts from sae.net were added (sources in section 1). The brief is `docs/redesign-brief.md`. Sections 3, 6 and 7 describe the site as it is now.

Contents

1. Sources I used
2. SAE brand and risk-management rules, and what they mean for this site
3. The assets folder, photo by photo
4. Audiences and principles
5. Sitemap and navigation
6. Page-by-page wireframe notes (mobile first)
7. Visual direction
8. Content model, config and the placeholder rule
9. Map of old content to new pages
10. Appendix: full content inventory of the current saepurdue.com

---

## 1. Sources I used

- **Every page of saepurdue.com.** The live site blocks automated downloads from this build environment, so I read each page through a web reader and checked it against a page-by-page transcript that was captured on 2026-12-13 (it lived at the repo root as `design.md` and is folded into the appendix here). Pages I re-read on 2026-12-17: home, Chapter Officers, Recruitment Information, The Lion's Tale, The Phi Alpha Explorer, House Corporation Board, Alumni Events. Nothing had changed except one item the transcript missed: Recruitment Information links **two** brochures, `Rush-Brochure-Fall-2024.pdf` (text link) and `RushBrochure_Fall2026_600.pdf` (image link). Both are now in the inventory.
- **Every file in `/assets`** (four files, section 3).
- **Purdue reporting pages**, read on 2026-12-17: Purdue's anonymous hotline (https://www.purdue.edu/hotline/) and Fraternity, Sorority and Cooperative Life's health and safety resources page (https://www.purdue.edu/fscl/resources/risk-management.php). These are the "Purdue's own reporting" routes the Parents page links to.
- **The old rush sign-up link** (ChapterBuilder form 16096, https://app.chapterbuilder.com/forms/16096/view/) could not be checked from here: the page needs JavaScript and shows nothing to a reader. It stays out of the live site until the chapter confirms it is still the form they use (decision recorded in the handoff).
- **sae.net, read 2026-12-17** (round 2; listed in `docs/redesign-brief.md` §3). Used only where they fit a chapter site, always attributed to Sigma Alpha Epsilon:
  - Home page national figures band, shown on Home as "Sigma Alpha Epsilon nationally, as of December 2026": 14,000+ collegian members; 207 chapters across the United States; 258,000+ living alumni members; 375,000+ total initiates; 1,600+ active volunteers (`content/stats.json` → `national`). The 375,000+ figure also fills the initiated-count line on `/about/history/`.
  - History page: founded March 9, 1856, at the University of Alabama in Tuscaloosa, by Noble Leslie DeVotie and seven others (About timeline). Levere Memorial Temple dedicated December 28, 1930, in Evanston (already in the timeline as 1930).
  - Parent Resources page: Minerva's Shield is SAE's health and safety guide; zero-tolerance policy for behavior that breaks SAE's rules; Good Samaritan Policy (members can speak up without fear); Amnesty Policy (a chapter can raise issues, especially emergencies, without fear of retribution); "We do not believe in or support hazing of any kind."; membership expectation "financially current or on an approved payment plan"; contacts: Education Team education@sae.net, central office (847) 475-1856, hazing line (888) NOT-HAZE, incident report https://sae.guardianconduct.com/incident-reporting. Used on Parents (`content/pages.json` → `parents.safety`, `content/config/site.json` → `national`).
  - Phoenix Member Education page: every chapter follows the Phoenix Member Education Program (member onboarding and brother-to-brother lessons); bid to initiation is 96 hours; each chapter completes at least 18 lessons a year. Used on Parents.
  - sae.net's layout, imagery and slogans ("The True Gentleman Starts Here", "RISE. LEAD. BELONG.") are not copied; the chapter's own headline stays "At Purdue since 1893."
- **SAE national.** Minerva's Shield, SAE's health and safety rules (https://saeusf.com/images/education/SAE---Minervas-Shield-compressed.pdf, also https://issuu.com/sigmaalphaepsilon/docs/minerva_s_shield_2018); SAE's Campus Partners page (https://www.sae.net/?p=67); SAE Brand Guidelines 2023 (https://issuu.com/sigmaalphaepsilon/docs/brand_guidelines_2023). The brand guidelines are an Issuu flipbook whose text could not be read here, so exact Pantone values, approved fonts and logo clear-space rules are an open item for nationals.

## 2. SAE rules and what they mean for this site

What Minerva's Shield and sae.net say, and the site rule that follows from each:

| SAE rule | Site rule |
|---|---|
| "There is no pledge process or new-member process in SAE." Members may not call anyone a "pledge". Anyone who accepts a bid is initiated within 96 hours. | The word "pledge" never appears in site copy. The old Phi Alpha Explorer text ("search by pledge class year") is reworded to "initiation class". The FAQ explains bid-to-initiation plainly. |
| Hazing is any action that causes embarrassment, harassment or ridicule, or risks emotional or physical harm, whether or not the person agrees. | The FAQ and the Parents page both carry a clear anti-hazing statement with the real reporting routes: SAE's anonymous hotline **1-888-NOT-HAZE (1-888-668-4293)**, SAE's incident report form (https://sae.guardianconduct.com/incident-reporting) and Purdue's own reporting. |
| All activities in the bid-to-initiation window, including recruitment, are alcohol-free. Advertising that promotes alcohol is banned. | The FAQ says recruitment events are alcohol-free. No copy or photo mentions alcohol. |
| Anything publicly posted as a chapter event becomes a chapter event; open parties are not allowed. | The site lists recruitment, philanthropy, alumni and parents' events only. No socials, formals or parties are listed or used as selling points (the 2024 brochure's "theme parties", "road-trip formal" and "Paddy Murphy party week" lines are not carried over). |
| SAE's letters, coat of arms, badge and shield are national trademarks. | The shield file is used as provided, small, on plain backgrounds: favicon, header mark, footer. Never recolored, cropped, stretched or overlaid. The full coat of arms is not used. Greek letters are real Greek code points (Σ U+03A3, Α U+0391, Ε U+0395). Footer carries a trademark line. |
| Colors are royal purple and old gold (the chapter's 1893 history uses those words). | Round 1 sampled purple #6B4A90 and gold #F4BE1D from the shield file; round 2 uses the brief's purple #5B3A86 and gold #F2B81B (section 7.3). Confirm both against the brand PDF. |

Photo rules every image must pass (the QA report checks each one): no alcohol or containers anywhere in frame; nothing hazing-adjacent (line-ups, blindfolds, paddles, kneeling, costumes, endurance stunts); no ritual items or spaces; no weapons; no identifiable minors; no party or formal photos used as recruiting material. A photo that fails is listed in the handoff and not used.

## 3. The assets folder

| File | Size | What it shows | Verdict and use |
|---|---|---|---|
| `assets/photos/lodge-stone.jpg` | 1632×1224 | The Lodge from the lawn on a clear fall day. Carved stone in front: "ΣΑΕ · Indiana Beta · Founded May 18, 1893" with yellow and magenta mums. | Passes. The strongest image. Home "Who we are" (framed, beside the text), Recruitment hero, Parents (The Lodge), OG image. |
| `assets/hero/lodge-cutout.webp` | 1632×685, transparent sky | The same Lodge photo with the sky removed. | Passes, kept as the source. The hero uses `assets/hero/lodge-cutout-clean.webp`, made from it by `node scripts/defringe.mjs`, which removes the leftover sky-blue fringe along the tree edges (section 7.8). Used only on the Home hero: the house sits on the deep-purple band with a giant gold ΣΑΕ behind its roofline. |
| `assets/photos/roger-heuck-painting.jpg` | 588×471 | Oil painting of the Lodge in autumn, signed by Roger Heuck '62 (he is on the House Corporation Board and the donor list). | Passes. Low resolution: shown no wider than about 480 CSS px, with a caption crediting the painter. Used on About and Alumni. Permission to confirm with Roger Heuck. |
| `assets/brand/shield.webp` | 1752×1944, transparent | SAE four-quadrant shield, purple and gold, white charges. | Trademark, used unaltered. Header mark, favicon and app icons, footer. |

**The gap:** there is not one photo of brothers in `/assets`. The design leans on big photography, so every page is built to look finished with the Lodge photos and typographic panels now, and each photo slot (hero, why-join, chapter life gallery, exec headshots) takes a new photo by editing one JSON line. The photos the chapter most needs are listed in the handoff. The live site also shows photos that are not in the repo (1890s members, 1948 chapter, 2014 IM basketball champions, Levere Memorial Temple, Patrick Sullivan's 2015 award). Those are listed for download in the handoff and are not linked from the old host.

## 4. Audiences and principles

In order: recruits (almost all on phones), parents, alumni, current brothers.

- **Recruit, in ten seconds:** this is a real, old, active chapter, here is how to sign up, here is who to contact. Home hero CTA goes straight to sign-up.
- **Parent:** is my son safe, what does it require, who do I call. One page answers all three.
- **Alumni:** update my info, read The Lion's Tale, give, see the House Corporation Board.
- **Brother:** quick links to dues, bylaws and the calendar, from the footer.

Principles:

1. Phone first. Primary actions sit in thumb reach and the header CTA is always one tap away.
2. Facts over adjectives. Every claim is tied to a number, a date or a name from the chapter's record, and old numbers carry their term ("3.1 GPA, Spring 2021") so they never read as current.
3. Editorial, not template. No two adjacent sections use the same structure. No rows of three identical cards. Left-aligned text; asymmetric grids.
4. Heritage through type, dates and real photos: 1893, the carved stone, the creed. No clip-art crests, no coat of arms decoration.
5. Unfinished content never shows. A section with a placeholder does not render.
6. Copy sounds like a brother wrote it: short, plain, second person to recruits. Banned: "Welcome to…", "more than just a fraternity", "empowering tomorrow's leaders", "brotherhood like no other", lorem ipsum, emoji.

## 5. Sitemap and navigation

```
/                        Home
/about/                  Who we are, history summary, creed, exec board, brothers, awards
/about/history/          Full national and Indiana Beta history (long read)
/about/past-officers/    Past executive councils
/recruitment/            Dates, sign-up, why join, FAQ, contact
/recruitment/recommend/  Recommend a recruit
/academics/              Chapter GPA, programs, scholarships, honors (latest term)
/academics/honors/       Full honors archive (four lists)
/chapter-life/           Philanthropy, athletics, campus involvement, news, photos + Instagram
/alumni/                 Update info, newsletter, Lion's Tale, Phi Alpha Explorer, House Corp, homecoming, mentorship, give
/alumni/donors/          Donor list (A Tradition of Excellence)
/parents/                Safety and risk management, contacts, housing, parents' weekend
/members/                Link-outs for brothers (footer only, noindex, hidden until a link is set)
/404
```

Long archives (history, past officers, honors, donors) live on sub-pages so the main pages stay quick to scan on a phone, and every word of the old site survives.

**Primary nav:** Recruitment · About · Chapter Life · Academics · Alumni · Parents, plus the seasonal CTA button. Recruitment is first because recruits are first.

- Mobile (below 900px): 60px sticky header with the shield and "ΣΑΕ Purdue" left, a compact CTA and a "Menu" button right. Menu opens a full-height sheet with the six links in the display face and the CTA at the bottom. Esc closes; focus stays in the sheet; the button has `aria-expanded`.
- Desktop: one row, wordmark left, links right, CTA far right. No mega menus.
- Current page gets a gold underline and `aria-current="page"`.
- "Skip to content" is the first focusable element.

**Footer (every page):** deep purple. Address (406 Littleton St., West Lafayette, IN), alumni@saepurdue.com, Instagram, Facebook, X, quick links (Rush, Recommend a recruit, Update your info, The Lion's Tale, Give, Parents, Members when configured), sae.net link, trademark line, © year.

**Old URLs** all get 301 redirects to their new home (`public/_redirects`, read by Netlify and Cloudflare Pages), including the alias paths the old homepage links to (`/about/history/`, `/indiana_beta_today/awards/`, `/scholarship/semester_honors/` and so on).

## 6. Page-by-page wireframe notes

Breakpoints: base 360–599, sm 600–899, md 900–1199, lg 1200+. Max content width 76rem (1216px) including gutters. Text measure about 64ch. Section names in brackets are the component used (section 7.7).

### Home `/`

1. **Hero [LodgeHero].** Deep-purple band. The Lodge cutout spans the band (up to 1800px, centred) with a giant gold ΣΑΕ behind its roofline: the upper part of each letter stands in the dark band above the photo; the Σ sinks into the big tree on the left, the Α stands in the open sky above the roof, the Ε's lower part is cut by the trees on the right (numbers in 7.8). The letters are decorative (`aria-hidden`). The H1 "At Purdue since 1893.", the lead line, the gold "Join SAE" button (seasonal CTA) and "For parents: safety and housing" sit on the dark band, never over the photo: above the art from 900px (H1 left 7/12, lead and buttons right 5/12), below it on phones (left-aligned, full-width button).
2. **Rush banner [RushBanner]**, only between its start and end dates (above the header).
3. **Who we are.** Text left (5), the stone photo framed on the right (7). Under it the creed line as a pull quote, centred in the container, max 44rem, left-aligned text, gold quote mark.
4. **By the numbers** (violet-grey). Chapter numerals (1893, 1,400+, $10,000+; "brothers this semester" when filled) in even rows: one column on phones, three across from 600px (four items: two by two, four across from 900px). Then a smaller row "Sigma Alpha Epsilon nationally" with "As of December 2026, from sae.net": two columns on phones with the odd last figure across the row, all five in one row from 900px.
5. **Why join [NumberedList].** Four numbered reasons in two columns, button to Recruitment. No photo.
6. **Philanthropy [NumberBand].** Deep purple, $21,690 (Fall 2018, labeled) left, text and link right.
7. **Lately [Ledger].** Dated list from `content/news.json`. Hidden when empty.
8. **Around the Lodge [InstagramFeed]** (violet-grey). Widget when configured; otherwise a purple @saepurdue tile and up to four chapter photos, leaving out the stone photo already shown in "Who we are". On phones the tile is a full-width bar and the photos pair up (an odd last photo spans the row); from 600px tile and photos form one row of equal squares, each at most 18rem.
9. **Links [ActionList]**, two columns: Parents, Recommend a recruit, Alumni, Academics.

### About `/about/`

Masthead with H1 "About Indiana Beta". In-page jump links (horizontal scroll on mobile). Sections: Who we are (the painting, framed and credited, beside the text; the membership numerals below both, across the full container, three across from 600px) · History timeline (years in a left rail, link to full history; the 1856 entry names Tuscaloosa and Noble Leslie DeVotie, from sae.net) · The True Gentleman (full creed as a pull quote) · Exec board (2-column grid on mobile, 4 on desktop, Eminent Archon tile larger; photo or monogram tile, name, position, major, bio in a disclosure) · Past officers link · Brother composite (names and majors by class year; nothing else is stored) · Awards (two-column ledger: national, Purdue).

### Recruitment `/recruitment/`

1. **Hero [PageHero].** Dark masthead: eyebrow, H1 "Rush SAE.", a plain line inviting recruits to sign up and visit the Lodge (no "recruits year-round" claim, which no source supports) and a gold "Sign up" button, with the stone photo beside it (7 columns of 12 from 900px, below the text on phones). Rush dates show in their own dark section when set.
2. **Sign up [FormBlock].** Interest form from config. Hidden when no form is set (the contact block stays).
3. **Why join [NumberedList, two columns].** Grades, intramurals, the alumni network, campus leadership. Each 40–70 words tied to a fact from the old site.
4. **Events [Ledger].** From `content/events.json` (type recruitment). Hidden when empty.
5. **FAQ [Accordion].** Time commitment, what happens after a bid, hazing (always shown), living in the Lodge, cost, alcohol-free recruitment, GPA. Questions without a confirmed answer stay hidden.
6. **Contact [ContactCard].** Recruitment chair(s) when set, always recruitment@saepurdue.com. Video (click to load) and the brochure PDF when it is in the repo.
7. **Recommend a recruit** line linking to `/recruitment/recommend/`.

`/recruitment/recommend/`: the old intro, then the form when configured, otherwise the email route only. Fields reduced: recruit's name, recruit's email or phone, high school or hometown, intended major, fraternity relatives, notes, your name, your email, your relationship. The recruit's home address is dropped.

### Academics `/academics/`

Masthead with the GPA numeral and its term. Programs (hidden until written). Scholarships: $10,000+ a year at the Founders' Day Gala, award categories. Honors: four tabs (Scholastic Awards & Honors, GPA above 3.0, Semester Honors, Dean's List), latest term open; full archive on `/academics/honors/`, readable without JavaScript.

### Chapter Life `/chapter-life/`

Jump links. Philanthropy (number band, Big Digs and Anchor Splash side by side as a split, Paddy Murphy Week as a service and fundraising week, record ledger, contact) · Athletics (dark scoreboard band with tabular numerals, then the championship lists, each labeled with its season) · Campus involvement (ledger grouped by organization) · News (ledger, hidden when empty) · Photos (gallery grid with a native `<dialog>` lightbox) and Instagram.

### Alumni `/alumni/`

Masthead "Alumni" with the painting. Action list (big tap rows: Update your info, Newsletter, Mentor a brother, Give), each row shown only when its target exists. Then: update-info form · newsletter signup · The Lion's Tale (latest issue large, the rest by year; only issues whose PDF is in the repo) · Phi Alpha Explorer · Homecoming and alumni events (or the old "No events scheduled" meaning) · mentorship signup · Give (CauseVox link, short thank-you, link to donor list) · House Corporation Board (names, class years, roles; no personal emails).

### Parents `/parents/`

Masthead. Safety and risk management, attributed to SAE (no pledging and 96-hour bid-to-initiation, Phoenix Member Education with at least 18 lessons a year, zero tolerance and "We do not believe in or support hazing of any kind.", Good Samaritan Policy, Amnesty Policy, alcohol-free recruitment, Minerva's Shield, dues: "financially current or on an approved payment plan") · If something is wrong (reporting routes) · Who to call (chapter contacts set in content, the chapter email, then SAE national: Education Team education@sae.net and central office (847) 475-1856) · The Lodge (text with the stone photo) · Parents' weekend (hidden until dates are set).

### Members `/members/`

Plain list of link-outs from `content/config/members.json`. The page and its footer link only exist when at least one link is set. `noindex`. No passwords, no fake login.

### 404

Dark masthead, "This page isn't here.", links to Home and the six main pages.

## 7. Visual direction

### 7.1 Idea: "the carved stone at night"

The stone on the lawn has big serif capitals and one date. The site borrows that: very large serif headlines, gold used as a rule or a numeral, deep purple as the night colour for the hero, bands and footer, and plain white pages in between so the photos and numbers carry the colour. Round 1 used warm cream "paper"; it read as dated and beige and is gone.

### 7.2 Type

- **Display: Fraunces** (variable, OFL, self-hosted). Headlines at weight 520, opsz automatic, tight tracking (−0.02em); italic for the creed.
- **Text and UI: Public Sans** (variable, OFL). Labels: 0.8125rem, weight 650, uppercase, 0.09em tracking. Tabular numerals for ledgers and the scoreboard.
- **Greek letters:** Fraunces has no Greek, so Greek falls back to Literata's Greek subset (loaded only when Greek characters appear, via `unicode-range`). The hero's ΣΑΕ is set in Literata directly, weight 600.
- Fluid scale with `clamp()`, one step tighter than round 1 so headlines stay at one or two lines on desktop: hero 2.75→5.25rem, H1 2.35→4rem, H2 1.8→2.7rem, H3 1.25→1.55rem, lead 1.125→1.3rem, body 1.0625rem (17px), small 0.9rem. Numerals 2.75→4.5rem; national row 1.75→2.25rem; band figure 4→8.5rem.

### 7.3 Palette

No cream anywhere. Ratios are from `npm run contrast` (full table in `docs/qa-report.md`).

| Token | Hex | Use |
|---|---|---|
| `--bg` | #FFFFFF | Page background. Ink on it 18.7:1. |
| `--bg-alt` | #F4F2F7 | Cool, faintly violet grey for alternating sections. Muted text on it 6.6:1. |
| `--ink` | #16101C | Text. |
| `--muted` | #5A5463 | Secondary text. 7.3:1 on white. |
| `--line` | #E3DFE9 | Hairlines (decorative). |
| `--purple-deep` | #1F1230 | Hero, dark bands, footer, menu. Light text (#F6F3F9) on it 16.1:1. |
| `--purple` | #5B3A86 | Buttons, numbers, focus ring on light. White on it 8.8:1. |
| `--purple-ink` | #4A2F6E | Links and ledger dates on light. 10.9:1 on white. |
| `--gold` | #F2B81B | Button fill, and gold on dark only (eyebrows, figures, ΣΑΕ, focus ring). 9.8:1 on deep purple; ink on gold 10.4:1. |
| `--gold-ink` | #7A5800 | Gold-coloured small text on white or grey only. 6.5:1 / 5.9:1. |
| `--on-dark`, `--on-dark-muted` | #F6F3F9, #CDC3DA | Text on deep purple. 16.1:1 / 10.5:1. |

Purple is the voice, gold is the punctuation. No gradients except the masks that fade the cutout's cut edges into the hero band. No glows, no glass, no blue.

### 7.4 Spacing and grid

- **One container:** `.wrap`, max 76rem, centred, gutter `clamp(1.25rem, 0.8rem + 2vw, 2.5rem)`. Every section's content lives in it. Nothing breaks out with `100vw` maths; the only full-width things are section backgrounds and the hero art (full width up to 1800px, centred on the same axis as the container).
- **One grid:** `.cols`, one column on phones; from 900px `minmax(0, 5fr) minmax(0, 7fr)` (heading or intro left, content right), with `--wide-first` (7/5) and `--even` (1/1) variants, gap `clamp(2rem, 4vw, 4rem)`. A column whose partner is hidden spans the row (max 48rem) instead of leaving a hole. No offset placements, no inline `grid-column`.
- **One rhythm:** `--section: clamp(3.5rem, 2.5rem + 4vw, 6rem)` top and bottom. Consecutive sections on the same background get a 1px `--line` hairline at container width instead of more padding. Inside a block, `.stack` spaces children with `--flow` (1rem, or 1.5rem for `.stack--lg`); `--head-gap` (1.5→2.5rem) separates a section heading from its content.
- Light sections alternate white and `--bg-alt`; dark bands are deliberate (hero, philanthropy, report, creed, athletics, scholarships, Lion's Tale, give).
- Square photo corners; 2px radius on buttons and inputs only. Rules instead of shadows. Buttons at least 48px tall; tap targets at least 44px.

### 7.5 Image treatment

Photos sit inside the container, never bleeding off one edge. The stone photo on Home sits in a thin frame (1px line, 0.5rem violet-grey mat); the painting gets a 1px gold-ink keyline and an italic caption. All images go through Astro's image pipeline at several widths with `sizes` per layout, lazy below the fold; the hero cutout (Home) and stone photo (Recruitment) load eagerly with `fetchpriority="high"`. OG image: a 1200×630 crop of the stone photo. Icons are generated from the shield on white.

### 7.6 Motion

Home hero: the house rises 10px (600ms) while the ΣΑΕ fades and slides up behind it (700ms); the copy fades in. Recruitment hero photo settles from 1.03 scale (700ms). Scroll reveals: some photos, numerals and the pull quote fade up 16px once. Hover changes only links, buttons and gallery tiles. No parallax, no scroll-jacking; only `transform` and `opacity` animate. Under `prefers-reduced-motion: reduce` everything appears in its final state.

### 7.7 Components

Header and MobileMenu · SeasonalCTA · RushBanner · LodgeHero (Home) · PageHero (Recruitment, 404) · Masthead · Cols · NumberedList · Numerals (chapter and national) · Ledger · Timeline · PullQuote · RosterGrid · CompositeList · NumberBand · Scoreboard · Accordion · Tabs · FormBlock · InstagramFeed · Gallery + Lightbox · ActionList · ContactCard · Footer.

### 7.8 The Home hero, in numbers

The source cutout `assets/hero/lodge-cutout.webp` is 1632×685 with a transparent sky. Measured from its alpha channel: the big tree is opaque from the very top edge for x ≈ 5–50%; the open sky runs from x ≈ 50% to 88%, down to the roofline at about 36–44% of the image height (x 52–75%) and the trees at about 26–34% (x 77–87%); trees on the right are opaque from the top beyond x ≈ 90%.

- **Clean copy.** The hero uses `assets/hero/lodge-cutout-clean.webp`, written by `node scripts/defringe.mjs` from the source. In the sky part of the photo (rows above y = 300, outside the white dormer, whose shaded trim is bluish too) every pixel where blue dominates (b > r + 25, b > g, b > 150) is leftover sky and becomes transparent; within 2px of the transparent area any blue cast is neutralised and the alpha is eroded by 1px. Blue-dominant opaque pixels in the top 300 rows: 13,885 before, 3,448 after, all of them in the dormer (10,437 outside it before, 0 after; 10 in Astro's 1632px re-encode). Re-run it whenever the source cutout changes.
- **Locked to the image.** `.hero-stage` has `aspect-ratio: 1632 / 685`. Inside it the photo and an SVG share the same box; the SVG's `viewBox="0 0 1632 685"` is the photo's own pixel grid, so the letters scale and stay in place at every width (this does the job the brief gives to container-query units, exactly).
- **Letters:** one `<text>` "ΣΑΕ" (U+03A3, U+0391, U+0395), Literata 600, `font-size` 600 (36.8% of the image width), baseline at y = 200 (29% of the image height), each letter centred on its own x: Σ 571.8, Α 987.3, Ε 1374.7 (35.0%, 60.5%, 84.2% of the width). The Ε sits 20px left of the evenly spaced 1394.7 so its lower arm clears the right-hand trees and it does not read as an F; a baseline lower than about 215 hides that arm. Cap height is 0.701 em, so cap tops sit 0.701 × 600 − 200 = 221px (13.6% of the width) above the photo: `.hero-stage` gets `margin-top: calc(13.6cqw + …)` with `.hero-art` as the container (`13.6vw` fallback), plus 1rem on phones and `clamp(2rem, 3vw, 3.5rem)` from 900px.
- **What shows** (measured on a composite of the clean cutout, the 12% top fade and Literata Greek 600): Σ about 69% (its lower half sinks into the big tree; about 28% of its bottom fifth shows through gaps in the leaves), Α about 99% (it stands in the open sky; its feet stop just above the roof), Ε about 86% (its lower arm is cut by the right-hand trees; 56% of its bottom fifth shows). All three read clearly; the upper part of every letter is on the plain band.
- **Edges:** the tree is cut flat at the photo's top edge, so the top 12% of the photo fades into the band (CSS mask). From 1800px wide the left and right 7% fade too.
- **Font:** the Literata Greek subset (`literata-greek-wght-normal.woff2`) is preloaded on Home only, so the letters do not swap in late.
- **Copy:** never over the photo. From 900px it sits above the art; below 900px the art comes first and the copy follows on the dark band.
## 8. Content model, config and the placeholder rule

Stack: **Astro** static output, plain CSS with custom properties, content in JSON under `content/`. Hosting: **Netlify** (config in `netlify.toml`); Cloudflare Pages works with the same build command and the same `_redirects` file.

```
content/
  config/
    site.json        name, address, emails, social links
    season.json      seasonal CTA list and rush banner, each with label, link, start and end dates
    forms.json       interest, recommendation, alumniUpdate, newsletter, mentorship: provider + URL/ID
    instagram.json   provider (behold | lightwidget | none) + ID
    members.json     dues, bylaws, minutes, forms, calendar URLs
    giving.json      CauseVox URL
  home.json, about.json, recruitment.json, academics.json, chapter-life.json, alumni.json, parents.json
  officers.json, past-officers.json, brothers.json, house-corp.json, contacts.json
  awards.json, honors.json, donors.json, lions-tale.json, athletics.json, philanthropy.json, campus.json
  history.json, events.json, news.json, gallery.json, stats.json
```

**The placeholder rule.** Anything not on the old site or in this doc is written as `[TODO: what is needed]`, and only inside `content/`. Any field or list item holding `[TODO` is treated as missing: the component skips it, and a section with a required field missing does not render. A section can also be turned off with `"visible": false`. After every build a check scans the built HTML and fails the build if it finds `TODO`, "coming soon", "lorem" or a link to the old WordPress host. `npm run placeholders` lists every placeholder by file.

**Season config.** `season.json` holds the CTA windows and the rush banner, each with `start` and `end` dates. The build picks the active one, and a tiny inline script re-checks the date in the visitor's browser and hides a banner whose end date has passed, so a stale build can never show an expired banner.

**Forms.** Each form in `forms.json` has a provider: `netlify` or `formspree` (native HTML form with only the fields listed in section 6), `tally` or `google` (embedded, with a "open in a new tab" link), `url` (a button to an outside form), or `none` (section hidden). Each form shows one line on what the information is used for.

**Privacy.** The brother composite schema allows name, major and class year only. Personal cell numbers and personal emails are not published. House Corporation Board shows names and roles only.

## 9. Map of old content to new pages

| Old page | New home | Treatment |
|---|---|---|
| `/` hero line "Welcome to SAE Purdue, the leader at Purdue." | Home hero | Retired (banned "Welcome" hero); new line uses the 1893 fact. |
| `/` "SAE offers you…" list | Recruitment why-join, Home teaser | Rewritten around specific facts; every item covered. |
| `/` and `/recruitment-information/` video | Recruitment contact block | Same StreamHoster video, click to load. |
| `/` register link (ChapterBuilder) and QR | `forms.json` interest form | The link is kept in `forms.json` notes but not shown: it could not be checked from here, and the QR code was flagged stale. The page offers the recruitment email until the chapter confirms or replaces the form. |
| `/` and `/recruitment-information/` "Summer recruiting via Zoom… Saturday, August 22" | `season.json` | Stale; replaced by placeholders for the next rush dates. |
| Brochures (Fall 2026 PDF, Fall 2024 PDF) | Recruitment contact block | Shown only once the PDF is in the repo (`public/files/`). |
| `/` About, Today, Alumni, Scholarship blurbs | About, Chapter Life, Alumni, Academics intros | Facts kept, copy tightened. |
| `/` Giving Back and thank-you | Alumni give section | Kept, CauseVox link. |
| `/history-of-sigma-alpha-epsilon/` | `/about/history/`, About timeline | Full text, typo fixed. |
| `/history-of-sae-purdue/` | `/about/history/`, About timeline | Full catalogue excerpt. |
| `/chapter-officers/` | About exec board, `officers.json` | Seeded; the '25/'26 board is stale (see handoff). Phones not published. |
| `/past-chapter-officers/` | `/about/past-officers/` | All eight councils. |
| `/recruitment-information/` contacts | `contacts.json` | Stale personal numbers not published; recruitment@saepurdue.com shown. |
| `/recruitment-recommendation/` | `/recruitment/recommend/` | Intro kept; form reduced. |
| `/membership-academics/` | Home numerals, Academics masthead, About | Stats kept with their terms. |
| `/awards/` | About awards | All items. |
| `/philanthropy/` | Chapter Life philanthropy | All items; stale chair replaced by role email. |
| `/athletics/` | Chapter Life athletics | All items; two unlabeled season blocks kept with "season not recorded". |
| `/campus-involvement/` | Chapter Life campus | All items. |
| `/scholastic-awards-honors/` | Academics honors, `/academics/honors/` | All winners; dated 2015 sentence and personal Gmail retired. |
| `/gpa-above-3-0/`, `/semester-honors/`, `/deans-list/` | Academics tabs, `/academics/honors/` | All names. |
| `/donor-list/` | `/alumni/donors/` | Intro and all nine societies. |
| `/the-phi-alpha-explorer/` | Alumni | Text kept ("pledge class" reworded). Button shows once the exact chapter link is set. |
| `/update-your-information/` | Alumni update form | Fields reduced. |
| `/house-corporation-board/` | Alumni | 13 names and roles; personal emails not published. |
| `/the-lions-tale/` | Alumni, `lions-tale.json` | All 22 issues; each shows once its PDF is in the repo. |
| `/alumni-events/` | Alumni events | Same meaning when no events are set. |
| Footer and social links | Footer | X link updated to x.com. |

---

## 10. Appendix: full content inventory of the current saepurdue.com

Verbatim transcript of every page (captured 2026-12-13, re-checked 2026-12-17 as described in section 1). Text in blockquotes is verbatim including typos; notes under each page say how the new site treats it.

**Added 2026-12-17:** `/recruitment-information/` links two brochures: "Recruitment Brochure" text link → `wp-content/uploads/2024/05/Rush-Brochure-Fall-2024.pdf`, and the brochure image → `wp-content/uploads/2026/06/RushBrochure_Fall2026_600.pdf`. Live-site images not in the repo: `Shield_Purple-and-Gold_White-Icons.png`, `SAE-PU-2020-Video-still.png`, `2024-Recruitment-Brochure-1.png`, `F26-Register-Code.png` (registration QR), `Roger-Heuck-Painting.jpeg`, `Spring-2014-Basketball-Championship-3.jpeg`, `AlumniHome.jpeg`, `SAE-Purdue-Florida.png`, `maxresdefault.jpeg` (video still in the header), plus the history and awards photos.

Captured 2026-12-13 from https://saepurdue.com (WordPress/Divi on WP Engine). Text in blockquotes is verbatim, including original typos (fixes are listed in the notes under each page). Apostrophes normalised to straight quotes.

### Home — https://saepurdue.com/

> Welcome to SAE Purdue, the leader at Purdue.
>
> **SAE offers you…**
> Academics with a 3.1+ GPA, activities, athletics, diversity, friendship for life, involvement, leadership mentoring, networking, recognition at Purdue and nationally, service, social connections, and True Gentlemen values.
>
> Click the image below to watch the video to learn more about SAE Purdue…
> *[Video: "SAE… The One for You" — embedded from c.streamhoster.com/embed/media/WVsBvr/iWHMYVEIsmB/iqQNXKs02bq_1]*
>
> Interested in SAE? Click here to register. *(→ https://app.chapterbuilder.com/forms/16096/view/)*
>
> Summer recruiting via Zoom is underway now with in-person recruiting starting on Saturday, August 22, so be sure to register. Check IG for our complete schedule.
>
> We want to meet you at our house at 406 Littleton St.
>
> Click the image below to view our recruitment brochure and learn all about SAE… *(→ https://saepurdue.com/wp-content/uploads/2026/06/RushBrochure_Fall2026_600.pdf)*
>
> Scan here to register. *[QR code]*
>
> **About**
> SAE Purdue was established May 18, 1893. In the links that follow, you will find information our rich local and national history, as well as information about SAE Purdue today.
> History of Sigma Alpha Epsilon · History of SAE Purdue · Chapter Officers · Past Chapter Officers
>
> **SAE Purdue Today**
> SAE Purdue is involved on campus and in the community. Please take the time to read about our successes in a multitude of area.
> Membership & Academics · Awards · Philanthropy · Athletics · Campus Involvement
> *[Photo caption:]* Brothers celebrate the 2014 Intramural Basketball Championship
>
> **Alumni**
> The following links include the Phi Alpha Explorer, how to update your contact information, The Lion's Tale, and information on upcoming alumni events.
> The Phi Alpha Explorer · Update Your Information · House Corporation Board · Lion's Tale · Alumni Events
>
> **Scholarship**
> SAE Purdue places emphasis first and foremost on the academic success of our brothers. Each year we award over $10,000 in local chapter scholarships alone, rewarding not only the highest achieving brothers but also those demonstrating improvement and outstanding involvement on campus. For more information regarding the scholastic programs and resources sponsored by SAE Purdue, contact our scholarship chairman.
> Scholastic Awards & Honors · Semester Honors · Dean's List
>
> **Photo Gallery** — View Photos *(→ https://www.instagram.com/saepurdue/)*
>
> **Giving Back**
> SAE Purdue's success is largely thanks to alumni support. Donations help fund house improvements and maintenance and keep our chapter strong. Every gift, no matter the size, makes a difference. Give back to the brotherhood that gave you so much—donate today at saepurdue.causevox.com!
>
> We sincerely thank all of our brothers and friends who have supported, and continued to support, our annual giving campaign. Please send us any questions or your concerns you may have to alumni@saepurdue.com.
>
> Donor List

**Current nav (desktop menu):** Home · About (History of Sigma Alpha Epsilon, History of SAE Purdue, Chapter Officers, Past Chapter Officers) · Recruitment (Recruitment Information, Recruitment Recommendation) · Indiana Beta Today (Membership & Academics, Awards, Philanthropy, Athletics, Campus Involvement) · Scholarship (Scholastic Awards & Honors, GPA Above 3.0, Semester Honors, Dean's List) · Photos (Instagram) · Giving Back (Donor List) · Alumni (The Phi Alpha Explorer, Update Your Information, House Corporation Board, The Lion's Tale, Alumni Events)

**Footer / social:** https://www.facebook.com/saepurdue · https://twitter.com/saepurdue · https://www.instagram.com/saepurdue · alumni@saepurdue.com · donations: https://saepurdue.causevox.com/
### History of Sigma Alpha Epsilon — /history-of-sigma-alpha-epsilon/

> Sigma Alpha Epsilon was founded on March 9, 1856, at the University of Alabama in Tuscaloosa, Alabama. Its founders were Noble Leslie DeVotie, Nathan Elams Cockrell, John Barratt Rudulph, John Webb Kerr, Samuel Marion Dennis, Wade Hampton Foster, Abner Edwin Patton, and Thomas Chappell Cook. Their leader was DeVotie, who wrote the ritual, created the grip, and chose the name. Rudulph designed the badge.
>
> By the end of 1857, the fraternity numbered seven chapters. Its first national convention met in the summer of 1858 at Murfreesboro, Tennessee, with four of its eight chapters in attendance. By the early 1860s, fifteen chapters had been established.
>
> None of the founders of Sigma Alpha Epsilon were members of any other fraternity, although Noble Leslie DeVotie had been invited to join all of the other fraternities at the University of Alabama before founding Sigma Alpha Epsilon.
>
> The founding of the chapter at the University of Georgia in Athens, Georgia near the end of 1865, along with the re-establishment of the chapter at the University of Virginia, led to the fraternity's revival following the Civil War. Soon, other chapters were chartered and, in 1867, the first post-war convention was held in Nashville, Tennessee, where a half-dozen revived chapters planned the fraternity's future growth across the country.
>
> In the 1870s and early 1880s, more than a score of new chapters were formed. The first northern chapter had been established at Pennsylvania College (now Gettysburg College), in 1883, and a second was placed at Mount Union College in Ohio two years late. In 1893, Indiana Beta was founded at Purdue University.
>
> Soon after, 16 year old Harry Bunting entered Southwestern Presbyterian University in Clarksville, Tennessee, now known as Rhodes College in Memphis, Tennessee. He was initiated into the Tennessee Zeta Chapter, which had previously initiated two of his brothers. In just eight years, Harry Bunting and his younger brother, George, emboldened Sigma Alpha Epsilon chapters to increase their membership. They wrote encouraging articles in the fraternity's quarterly journal, The Record, promoting better chapter standards. Above all, they gave new life to old chapters in the South (including the mother chapter at Alabama) and founded new ones in the North and West. The Buntings were responsible for an explosion of growth, founding nearly 50 chapters of Sigma Alpha Epsilon. When Harry Bunting founded the Northwestern University chapter in 1894, he initiated William Collin "Billy" Levere as a charter member. Bunting passed the torch of leadership to Levere, and for the next three decades, Levere's high spirits brought the fraternity to maturity.
>
> When Levere died on February 22, 1927, the fraternity's Supreme Council decided to name the new national headquarters building the Levere Memorial Temple. Construction of the Temple, an immense German Gothic structure located near Lake Michigan and across from the Northwestern University campus, was started in 1929, and the building was dedicated in the winter of 1930.
>
> When the Supreme Council met regularly in the early 1930s at the Temple, educator John O. Moseley, the fraternity's national president, lamented, "We have in the Temple a magnificent school-house. Why can we not have a school?" Accordingly, the economic depression notwithstanding, the fraternity's first Leadership School was held under the direction of Moseley in the summer of 1935. In the last years of Moseley's life, he served the fraternity as its executive secretary, capping an academic career that included two college presidencies.
>
> Today, Sigma Alpha Epsilon has initiated more than 325,000 men since our founding in 1856, making us the largest fraternity in the nation.
>
> To learn more about Sigma Alpha Epsilon click here. *(link to sae.net)*
>
> *[Photo caption:]* The Levere Memorial Temple in Evanston, Illinois.

*Editorial notes for engineer:* "two years late" is a typo for "two years later" (fix). The "325,000" figure is stale; the 2024 brochure says "more than 370,000" — keep a single number in content config and mark `[TODO: confirm current initiated count with sae.net]`.
### History of SAE Purdue — /history-of-sae-purdue/

> **Chapter History excerpt from The Sixth General Catalogue of Sigma Alpha Epsilon**
>
> "Indiana Beta was established May 18, 1893. For some time previous, a movement had been on foot to secure a chapter of Sigma Alpha Epsilon in Purdue. Harold Ulmer Wallace, of the class of '94, opened communication with C.D. Hazelton, of Indiana Alpha, in regard to the project, and, as a result, Beta was ushered into existence. On the night of May 18, Messrs, Hazelton, Hill and Davis, of Alpha, initiated three of the men of Purdue University into the mysteries of Greek fraternity life. These were H.N. Wallace, Burt German and Harry B. Rust. For a short while the chapter was 'sub rosa,' but in the afternoon of June 1st, permission was received from the faculty to 'go abroad.' The news was hailed with delight, but, before making it public that a new fraternity had been organized, it was deemed advisable to muster re-enforcements. That same night three more men were ushered into Sigma—Messrs, Jeffries, Crane and Kipp. The college community was surprised on the following morning to see six staunch Sigs flaunting the 'royal purple and old gold.' Here were Sigma Alpha Epsilon pins, colors, letter-heads—all as if having come by miracle.
>
> Purdue is an institution well adapted for fraternity life. Beta was initiated too near the close of the term to take a very active part in college matters. Her beginning is auspicious, and her men are the kind that make things move. They will be back to the University in full force at the opening of the coming session, and will ably represent Sigma Alpha Epsilon's interests in this institution.
>
> Beta meets five other fraternities: Delta Delta chapter of Sigma Chi organized Jan. 28, 1875; Chi, of Kappa Sigma, 1885; Beta Zeta, of Sigma Nu, 1892; Zeta, of Phi Delta Theta; and Alpha, of Tau Beta Pi."
>
> – Compiled during the terms of the following Eminent Supreme Recorders:
> Howard P. Nash, Edward H. Virgin, & William C. Levere
>
> *[Photo caption:]* Members of Indiana Beta from the 1890s
### Chapter Officers — /chapter-officers/

*(Stale: all class years '25/'26. Keep as the seed for content/officers.json but flag `[TODO: current exec board]`.)*

| Position | Name |
|---|---|
| Eminent Archon | Ben Anderson '25 |
| Eminent Deputy – Internal | Henry Love '25 |
| Eminent Deputy – External | Luke Abell '25 |
| Eminent Treasurer | Will Mehra '25 |
| Health and Safety Director | Matt D'Amico '25 |
| Philanthropy Chairman | Saxon ZumBerge '25 |
| Recruitment Chairmen | Patrick Baird '26 — (317) 397-6698; Ethan Pride '26 — (618) 367-6317 |
| New Member Educator | Sean Prue '26 |
| Eminent Recorder | AJ Decicco '25 |
| House Manager | Carter Harris '25 |
| Social Chairmen | Sean Burke '26; Zach Cox '26 |
| Scholarship Chairman | Dylan Smith '25 |
| Eminent Heralds | Myles McClintock '25; Cam Jackman '26 |
| Warden | Johnny Gjorseski '25 |
| Correspondents | Max Nickell '26; Christian Nonemaker '26 |

*Conflict:* the Recruitment Information page names different recruitment contacts (Brady Coffman, Steven Olvany) and the 2024 brochure names Johnny Cerutti. Do not publish any of these personal cell numbers by default; see design the no-personal-numbers decision.
### Past Chapter Officers — /past-chapter-officers/

**Executive Council 2016 — Spring**
- Eminent Archon – Samuel Gillen '18
- Eminent Treasurer – John Milaszewski '18
- Eminent Deputy Archon – Internal – Islam Nazmy '17
- Eminent Deputy Archon – External – Derek Foresman '16
- Eminent Recorder – Corey Mazo '17
- Health and Safety Director – David Stier '18
- Recruitment Chairmen – George Townsend '17 & Jake Kane '18
- Member Educators – Scott Campbell '16 & Kyle Ratner '18
- Scholarship Chairman – Jon Gaide '18
- Philanthropy Chairman – Matthew Jaworowski '18
- Social Chairman – Greg Hempenius '18
- House Manager – Christian Brown '17

**Executive Council 2016 — Fall**
- Eminent Archon – Samuel Gillen '18
- Eminent Treasurer – John Milaszewski '18
- Eminent Deputy Archon – Internal – Greg Hempenius '18
- Eminent Deputy Archon – External – Vito Karahalios '18
- Eminent Recorder – Corey Mazo '17
- Health and Safety Director – Duncan Isbister '18
- Recruitment Chairmen – George Townsend '17 & Jake Kane '18
- Member Educator – Santiago Suarez '19
- Scholarship Chairman – Austin Canella '18
- Philanthropy Chairman – Jack Chastain '19
- Social Chairman – Brad Alkire '18 & Zack Fernandez '18
- House Managers – Daniel Wyrick '19

**Executive Council 2015 — Spring**
- Eminent Archon – Austin Cornell '16
- Eminent Treasurer – Von Wiltman '16
- Eminent Deputy Archon – Internal – Brenden McKeon '17
- Eminent Deputy Archon – External – Joe Murphy '16
- Eminent Recorder – Jacob McCrory '17
- Health and Safety Director – Avery Carlson '16
- Recruitment Chairman – DJ Sternasty '17
- Member Educator – Will O'Neal '17
- Scholarship Chairman – George Townsend '17
- Philanthropy Chairman – Griffin Bellwoar '17
- Social Chairman – Jake Laws '17
- House Manager – Andrew Bruce '16

**Executive Council 2015 — Fall**
- Eminent Archon – Austin Cornell '16
- Eminent Treasurer – Von Wiltman '16
- Eminent Deputy Archon – Internal – Will O'Neal '17
- Eminent Deputy Archon – External – Derek Foresman '17
- Eminent Recorder – Jacob McCrory '17
- Health and Safety Director – Sam Gillen '18
- Recruitment Chairmen – Patrick Sullivan '16 & Kyle Crawford '17
- Member Educator – Ryan Jamieson '17
- Scholarship Chairman – Ryan Alves '17
- Philanthropy Chairman – Griffin Bellwoar '17
- Social Chairman – Brenden McKeon '17
- House Managers – Andrew Bruce '16 & Luke Harris '17

**Executive Council 2014 — Spring**
- Eminent Archon – Steven Greco '15
- Eminent Treasurer – Patrick Sullivan '16
- Eminent Deputy Archon – Internal – Austin Cornell '16
- Eminent Deputy Archon – External – Jack Beathard '15
- Eminent Recorder – Mike Cody '15
- Health and Safety Director – Nate Barrett '15
- Recruitment Chairman – Greg Kenter '16
- Member Educator – Alex Bogard '15
- Scholarship Chairman – Scott Campbell '16
- Philanthropy Chairman – Cole Manschot '15
- Social Chairman – Matt Harvey '16
- House Manager – Andrew Bruce '16

**Executive Council 2014 — Fall**
- Eminent Archon – Steven Greco '15
- Eminent Treasurer – Patrick Sullivan '16
- Eminent Deputy Archon – Internal – Austin Cornell '16
- Eminent Deputy Archon – External – Joe Murphy '16
- Eminent Recorder – Mike Cody '15
- Health and Safety Director – Avery Carlson '16
- Recruitment Chairman – Neil Schaefer '15
- Member Educator – Will O'Neal '17
- Scholarship Chairman – Scott Campbell '16
- Philanthropy Chairman – Ryan Hire '15
- Social Chairman – Kyle Crawford '17
- House Manager – Andrew Bruce '16

**Executive Council 2013 — Spring**
- Eminent Archon – Daniel Romano '16
- Eminent Treasurer – Jared Placek '13
- Eminent Deputy Archon – Internal – Mike Molnar '15
- Eminent Deputy Archon – External – Derrek Staley '15
- Eminent Recorder – Calvin Dumer '15
- Health and Safety Director – Terek Ahady '14
- Recruitment Chairman – Glenn Hoyer '15
- Member Educator – Steven Greco '15
- Scholarship Chairman – Anthony Nuzzo '15
- Philanthropy Chairman – Eric Kluge '15
- Social Chairman – Alex Stemper '15
- House Manager – Kevin Finley '15

**Executive Council 2013 — Fall**
- Eminent Archon – Daniel Romano '16
- Eminent Treasurer – Jared Placek '13
- Eminent Deputy Archon – Internal – Kevin Finley '15
- Eminent Deputy Archon – External – Jack Beathard '15
- Eminent Recorder – Calvin Dumer '15
- Health and Safety Director – Nate Barrett '15
- Recruitment Chairman – Eric Kluge '15
- Member Educator – Steven Greco '15
- Scholarship Chairman – Spencer Khoury '16
- Philanthropy Chairman – Alex Dunker '16
- Social Chairman – Alex Stemper '15
- House Manager – Andrew Bruce '16

*Note:* Past officers stop at 2016; the '25/'26 board on the Chapter Officers page should be moved here when a new board is entered. 2017–2024 boards are missing: `[TODO: past exec boards 2017–2024, if records exist]`.
### Recruitment Information — /recruitment-information/

> Interested in SAE? Click here to register. *(→ https://app.chapterbuilder.com/forms/16096/view/)*
>
> Summer recruiting via Zoom is underway now with in-person recruiting starting on Saturday, August 22, so be sure to register. Check IG for our complete schedule.
>
> We want to meet you at our house at 406 Littleton St.
>
> Please contact Recruitment Directors Brady Coffman (317-665-0066) or Steven Olvany (203-822-8803), or email us at SAEatPurdue@gmail.com.
>
> Watch our video and read our recruitment brochure to see how SAE leads at Purdue. We want to meet you now so you can hear about our benefits. You'll see how SAE with the largest membership on campus has thrived at Purdue for 130 years in spite of pandemics, wars, and political turmoil. You'll like it at SAE.
>
> Recruitment Video · Recruitment Brochure *(→ RushBrochure_Fall2026_600.pdf)*

*Notes:* "Saturday, August 22" is a stale date (Aug 22 was a Saturday in 2020; it falls on a Saturday again in 2026 — ambiguous, treat as unconfirmed). Do not carry it over; it becomes `[TODO: Fall 2027 rush dates]` in config. "130 years" is a hard-coded number; compute from 1893 at build time.

### Recruitment Recommendation — /recruitment-recommendation/

> Alumni, we appreciate your recommendation of prospective new members.
>
> To submit a recommendation, please complete the form below or email the recruitment chairman at recruitment@saepurdue.com.

**Form fields (current WordPress/Divi contact form):**
1. Potential New Member's Name
2. Address, City, State, Zip
3. Email Address
4. Phone
5. Please list any fraternity relatives of the student you are recommending.
6. Please list any activities or information you would like to include about the student you are recommending.
7. Your Name
8. Your Email
— Submit
### Membership & Academics — /membership-academics/

> **Membership**
> - 60 new bothers for the 2020-2021 academic year
> - More than 170 brothers – the largest membership of all Purdue fraternities
> - More than 80 brothers living in the Lodge Fall 2021
> - Brothers engaged in major Purdue on-campus activities
> - Actively involved in charitable projects
> - Highly competitive in athletics
>
> **Academics**
> - ΣAEs expect academic success
> - 38 brothers earned Dean's List or Semester honors
> - 3.1 GPA Spring 2021 better than Fraternity or All-Men's GPAs
>
> *[Photo caption:]* Sigma Alpha Epsilon at Purdue in 1948

*Notes:* "bothers" typo → "brothers". All stats are dated (2020–21); keep them as dated historical stats, labelled with their term, and add `[TODO: current chapter size / GPA / term]` for the live headline numbers.
### Awards — /awards/

> **National Awards**
> National awards are received annually by the national Sigma Alpha Epsilon Fraternity consisting of over 245 chapters and colonies.
> - 2016 Order of the Phoenix Award – Scott Campbell '16, Austin Cornell '16, & Daniel Romano '16
> - 2016 Order of Minerva Award – Wayne McIntyre '64
> - 2015 Outstanding Chapter Advisor Award – Wayne McIntyre '64
> - 2014 Outstanding Eminent Treasurer of the Year Award – Patrick Sullivan '16
> - 2014 Runner-up for Chapter Financial Management
>
> **Purdue University Awards**
> Purdue University awards are received by various offices and organizations within Purdue. Some awarding bodies consist of Purdue Fraternity, Sorority, and Cooperative Life Office, the Office of the Dean of Students, and the Student Activities and Organizations Office.
> - Purdue University Greek Week winners – 2010, 2011, 2012, 2013
> - Purdue University Career Greek Week winners – 2014
> - 2016 Scholar of the Year Award – Scott Campbell '16
> - 2015 Excellence in Brotherhood Award
> - 2015 Finalist for the R.B. Stewart Fraternity Award of Excellence
> - 2015 Charles O. McGaughey Leadership Award – Patrick Sullivan '16
> - 2015 John Wooden Leader of the Year Award – Patrick Sullivan '16
> - 2014 Fall Academic Achievement Award
> - 2014 Spring Academic Achievement Award
> - 2014 Best Overall Chapter
> - 2014 & 2013 Best Recruitment
> - 2014 & 2013 Best New Member Development
> - 2014 Philanthropist of the Year – Alex Dunker '16
> - 2013 Brother of the Year – Michael Molnar '16
>
> *[Photo caption:]* Brother Patrick Sullivan '16 receiving the 2015 John Wooden Leader of the Year Award
### Philanthropy — /philanthropy/

> Sigma Alpha Epsilon prides itself on its continued work in philanthropy and community service. We host two main philanthropies, one in the fall semester and one in the spring semester. In the fall we will be hosting our second annual Big Digs Sorority Volleyball Tournament benefiting Children's Miracle Network. In the spring we co-host Anchor Splash with Delta Gamma Sorority. Anchor Splash is the second largest philanthropy at Purdue, it brings the community together for a friendly swim meet style competition, with the fundraising from the event benefiting the Service for Sight foundation in its efforts to improve the lives of the visually impaired.
>
> **Recent Philanthropic Activities:**
> - Fall 2018 – raised $21,690 huge shout out to Brother Eric Johnson for all his effort
> - Fall 2014 most philanthropy dollars raised ($17,457)
> - First annual Big Digs Sorority Volleyball Tournament raised over $800
> - Re-instituted Paddy Murphy Week in Spring 2015
>   - A week long philanthropy consisting of community service and other fundraising events
>   - Raised over $12,000 for Wounded Warrior Project
> - Top 3 of 40+ Fraternities with over 400 community service hours for fall 2014
>
> To learn more about Sigma Alpha Epsilon's philanthropic involvement, contact philanthropy chair Sebastian Bell '21 by email at philanthropy@saepurdue.com.
>
> For more information on Paddy Murphy Week, please contact us a paddymurphy@saepurdue.com.

*Notes:* Sebastian Bell '21 is stale → `[TODO: current philanthropy chair]`, keep philanthropy@saepurdue.com. "Paddy Murphy" is a traditional SAE theme whose mock-funeral framing has drawn risk-management scrutiny; present it only as the philanthropy week (service + fundraising) with no mock-funeral/"wake" imagery. Flag to confirm with nationals (see §3).
### Athletics — /athletics/

> Indiana Beta has enjoyed much success in this fall's intramural season. As seen below, we have won 3 championships and were runner-ups to 4 championships as well. We also had multiple teams in the same sport do equally well and win the championship and runner-up, such as our floor hockey teams who played each other in the finals. Indiana Beta continues its storied past as an athletic powerhouse amongst fraternities at Purdue University, and we look forward to a promising Fall 2017 semester.
>
> - Overall Intramural Record: 90-72-2
> - Playoff Record: 53-33
> - Championships: Sand Volleyball, Floor Hockey, and Indoor Volleyball
> - Runner-Ups: Sand Volleyball, Floor Hockey, 2-Man Golf Scramble, and Cornhole
> - Final Fours: Flag Football, Cornhole, Sports Trivia
> - 65 of 79 (82%) of in-house brothers participated in at least 1 intramural sport
> - 29 of 42 (69%) of out-of-house brothers on-campus participated in at least 1 intramural sport
> - 94 of 121 (78%) of active brothers at Purdue participated in at least 1 intramural sport
>
> *(Unlabeled season block A)* 26 Teams · 53 Total Victories · Greek Week Volleyball Champions · Sand Volleyball Quarterfinals · Basketball Champions · Water Polo Runner-ups
>
> *(Unlabeled season block B)* 25 Teams · 41 Total Victories · Floor Hockey Champions · Sand Volleyball Champions · Walleyball Runner-Up · 5v5 Basketball Invitational Runner-Up

*Notes:* The main block is Spring 2017 (it anticipates "Fall 2017"). The two trailing blocks have no season label on the live page → keep them with `season: "[TODO: which season?]"`. Brochure (2024) adds IM titles (see §2.4 brochure).
### Campus Involvement — /campus-involvement/

> Brothers of Sigma Alpha Epsilon are constantly involved in other organizations on campus. Here at Indiana Beta, we develop our men into gentlemen and encourage them to take their knowledge and apply them to other Purdue clubs and organizations to better the Purdue Community as a whole.
>
> - Purdue University Greek Week Winners – 2010, 2011, 2012, and 2013
> - Purdue University Career Greek Week Winners – 2014
> - Brothers are involved with 135+ clubs and organizations at Purdue University
>
> **Interfraternity Council (IFC)**
> - Scott Campbell '16 – Spring 2016 Vice President of Administration and Chief Justice of the Fraternal Judicial Board & Fall 2016 Vice President of Programming & Education
> - Sam Rice '19 – 2016 Associate Vice President of Programming & Education
> - Patrick Sullivan '16 – 2015 Vice President of Administration and Chief Justice of the Fraternal Judicial Board
> - Nick Saggese '17 – 2015V ice President of Operations
> - Zack Fernandez '18 – 2015 Associate Vice President of Operations
> - Sam Gillen '18 – 2015 Associate Vice President of Membership.
> - Neil Schaefer '15 – 2014 President
>
> **Order of Omega** (an honorary Greek leadership and scholarship society)
> - Scott Campbell '16 – Fall 2016 President
> - Patrick Sullivan '16 – Spring 2016 President & 2015 Director of Recruitment and Membership Development
> - Cole Manschot '16 – 2015 President
> - Derek Foresman '17, Daniel Romano '16, & Neil Schaefer '15 – Members
>
> **Gimlet Leadership Honorary** (an honorary Greek leadership society and Purdue Athletic booster club)
> - Neil Schaefer '15, Jacob Azriel '16, Cole Manschot '16, and Patrick Sullivan '16 – Member
>
> **Mortar Board**
> - Scott Campbell '16
>
> **Homecoming Court**
> - Patrick Sullivan '16 was named to the Fall 2015 Homecoming Court
> - Neil Schaefer '15 was named to the Fall 2014 Homecoming Court

*Notes:* "2015V ice" typo → "2015 Vice". The "Homecoming Court" subheading is added by us for structure.
### Scholastic Awards & Honors — /scholastic-awards-honors/

> Each year Indiana Beta awards over $10,000 in academic scholarships at the annual Founder's Day Gala to brothers demonstrating exceptional commitment to academic excellence. Awards recognizing brothers for their academic achievements for 2014 will be presented at the 2015 Founders' Day Gala on Saturday, May 2, 2015. We encourage and welcome all alumni to attend the event to recognize the accomplishments of Indiana Beta. To learn more about ΣAE academics & scholarships email scholarship chairman George Townsend '17 at gtownsen7@gmail.com.
>
> Congratulations to the following brothers for their academic achievement this past year!

**2014 Scholastic Award Winners — Spring 2014**
- Highest Senior GPA – Michael Kurfess '15
- Highest Junior GPA – Scott Campbell '16
- Highest Sophomore GPA – Robert Minturn '17
- Most Improved Senior GPA – Iain McNair '15
- Most Improved Junior GPA – Patrick Sullivan '16
- Most Improved Sophomore GPA – Brenden McKeon '17
- 4.0 Awards – Nathan Barrett '15, Jacob Azriel '16 & Cole Manschot '16

**Fall 2014**
- Highest Senior GPA – Michael Kurfess '15
- Highest Junior GPA – Scott Campbell '16
- Highest Sophomore GPA – Ryan Justus '16
- Highest Freshman GPA – Cameron Brucker '18
- Most Improved Senior GPA – Travis Johnson '15
- Most Improved Junior GPA – Austin Kanarr '16
- Most Improved Sophomore GPA – DJ Sternasty '17
- 4.0 Awards – Cole Manschot '16, Robert Minturn '17 & James Cimino '18

**2013 Scholastic Award Winners — Spring 2013**
- Highest Senior GPA – Derrek Staley '15
- Highest Junior GPA – Daniel Romano '16
- Highest Sophomore GPA – Cole Manschot '16
- Most Improved Senior GPA – Stephen Wisehart '15
- Most Improved Junior GPA – Alex Sauser '15
- Most Improved Sophomore GPA – Keenan Feller '16
- Devoted Scholar Award – Calvin Dumer '15 & Scott Campbell '16

**Fall 2013**
- Highest Senior GPA – Herminio Garcia '15
- Highest Junior GPA – Nick DeNardo '14
- Highest Sophomore GPA – Scott Campbell '16
- Highest Freshman GPA – Mitch Bouma '17
- Most Improved Senior GPA – Shawn Allen '14
- Most Improved Junior GPA – Eric Kluge '15
- Most Improved Sophomore GPA – Devlin Bertha '16
- Devoted Scholar Award – Cole Manschot '15 & Andrew Staley '16

*Notes:* The intro paragraph is time-bound (2015 gala) and names a stale chair with a personal Gmail. New site keeps the "$10,000+ a year at Founders' Day" fact, drops the dated sentence and personal email, and routes to `[TODO: scholarship chair email, e.g. scholarship@saepurdue.com]`. Keep all winner lists as an archive.
### GPA Above 3.0 — /gpa-above-3-0/

> Congratulations to the following 76 brothers for their academic achievement for the Fall 2014 semester!

Name | Class | Also
---|---|---
Shawn Allen | '14 | Semester Honors
Ryan Alves | '17 |
Chadd Arnold | '15 | Semester Honors
Jacob Azriel | '16 | Dean's List
Peter Banas | '14 |
Nathan Barrett | '15 | Dean's List
Griffin Bellwoar | '17 |
Christian Brown | '17 |
Ashton Bruce | '15 | Semester Honors
Cameron Brucker | '18 | Dean's List & Semester Honors
Justin Brzowski | '15 |
Scott Campbell | '16 | Dean's List & Semester Honors
Avery Carlson | '16 |
Jim Cimino | '18 | 4.0, Dean's List & Semester Honors
Michael Cody | '15 | Semester Honors
Robert Econs | '17 | Dean's List
Derek Foresman | '17 | Semester Honors
Jeff Freibert | '15 |
Jon Gaide | '18 | Dean's List & Semester Honors
Herminio Garcia | '15 | Dean's List & Semester Honors
Chris Giunta | '15 |
Austin Gregor | '18 |
Cameron Gurtner | '18 |
Micah Harner | '16 |
Greg Hempenius | '18 |
Brett Hickey | '17 |
Jeffery Hickey | '16 |
Alex Hilton *(live page: "lex Hilton" — typo)* | '17 | Semester Honors
Lance Hilton | '17 |
Glenn Hoyer | '15 | Dean's List
Travis Johnson | '15 | Semester Honors
Ryan Justus | '16 | Semester Honors
Austin Kanarr | '16 | Semester Honors
Jacob Kane | '17 | Dean's List & Semester Honors
Jesse Kellar | '16 |
Greg Kenter | '16 |
Adam Killeen | '18 | Dean's List & Semester Honors
Eric Kluge | '15 |
Michael Kurfess | '15 | Semester Honors
Iain McNair | '15 | Semester Honors
Cole Manschot | '16 | 4.0, Dean's List & Semester Honors
Austin Mattingly | '17 |
Ryan McCormack | '17 |
Cameron McGraw | '18 |
Brenden McKeon | '17 |
Gabe McAteer | '17 | Dean's List & Semester Honors
Isaac Mendoza | '17 |
Grant Metersky | '18 | Dean's List & Semester Honors
Peter Mickiewicz | '15 |
Kent Miiller | '17 |
John Milazewski | '18 | Dean's List & Semester Honors
Brock Miller | '14 |
Robert Minturn | '17 | 4.0, Dean's List & Semester Honors
Joe Murphy | '16 |
Ryan Nash | '18 | Dean's List & Semester Honors
Nick Naspinski | '16 |
Sam Nazmy | '17 |
William O'Neal | '17 |
Jordan Petty | '18 |
Jason Ransegnola | '16 | Dean's List & Semester Honors
Kyle Ratner | '18 |
Luke Richter | '16 |
Nick Roberts | '18 | Dean's List & Semester Honors
Alex Sauser | '15 |
Neil Schaefer | '15 |
Ben Stallings | '18 |
Ryan Stemme | '16 |
DJ Sternasty | '17 | Semester Honors
Dan Suicu | '17 |
Patrick Sullivan | '16 | Semester Honors
Jonathan Suzuki | '18 |
Austin Townsend | '17 |
George Townsend | '17 |
Phil Treely | '16 |
Phil Whalen | '17 |
Von Wiltman | '16 |

*Notes:* Count on page is 76 (claimed 76). Spellings kept as on live site (e.g. "Milazewski" here vs "Milaszewski" on Past Officers; "Kent Miiller"); class years for some names differ between lists (Jacob Kane '17 vs '18; Adam Killeen '18 vs '17; Michael Kurfess '15 vs '17) — preserve as-is, flag `[TODO: confirm]` in handoff rather than silently "fixing".
### Semester Honors — /semester-honors/

> Purdue awards Semester Honors to those students earning a 3.5 or better term GPA. Congratulations to the following 27 brothers for their academic achievement this past semester!

*(Semester not stated on page; it matches Fall 2014 from the GPA Above 3.0 list.)*

- Shawn Allen '14 — Building Construction Management
- Chadd Arnold '15 — Electrical & Computer Engineering – Concentration: Power Distribution & Automation
- Ashton Bruce '15 — Aviation Management & Management
- Cameron Brucker '18 — Neurobiology & Physiology
- Scott Campbell '16 — Honors Mechanical Engineering – Minor: Global Engineering Study & Entrepreneurship
- Jim Cimino '18 — Engineering
- Michael Cody '15 — Accounting & Management
- Derek Foresman '17 — Building Construction Management – Concentration: Building Information Modeling (BIM)
- Jon Gaide '18 — Engineering
- Alex Hilton '17 — Biology – Minor: Nutrition Science
- Travis Johnson '15 — Professional Flight Technology – Minor: Organizational Leadership & Supervision
- Ryan Justus '16 — Agriculture Business – Concentration: Commodity Marketing – Minor: Crop Science
- Austin Kanarr '16 — Computer and Information Technology – Concentration: Networking
- Jacob Kane '18 — Engineering – Minor: Spanish
- Adam Killeen '17 — Engineering
- Michael Kurfess '17 — Agribusiness – Concentration: Management – Minors: Political Science & Entrepreneurship
- Cole Manschot '16 — Honors Theoretical Mathematics, Mathematical Statistics & Operational Research – Minors: Economics, Spanish & Textiles
- Gabe McAteer '17 — Political Science & Corporate Communications
- Iain McNair '15 — Mechanical Engineering – Minor: Psychology
- Grant Metersky '18 — Engineering
- John Milazewski '18 — Engineering
- Robert Minturn '17 — Management – Minor: Biology
- Ryan Nash '18 — Management
- Jason Ransegnola '16 — Aviation Management – Minor: Management
- Nick Roberts '18 — Engineering
- DJ Sternasty '17 — Industrial Management
- Patrick Sullivan '16 — Finance, Accounting, Management & Industrial Management – Concentration: Science, Technology, Engineering & Technology (STEM) – Minor: History
### Dean's List — /deans-list/

> Purdue designates Dean's List Scholars as those students possessing a cumulative GPA above 3.5. Congratulations to the following 19 brothers for their academic achievement this past semester!

*(Semester not stated; matches Fall 2014.)*

- Jacob Azriel '16 — Industrial Engineering – Minor: Entrepreneurship
- Nathan Barrett '15 — Actuarial Science – Minors: Economics & Management
- Cameron Brucker '18 — Neurobiology & Physiology
- Scott Campbell '16 — Honors Mechanical Engineering – Minors: Global Engineering Study & Entrepreneurship
- Jim Cimino '18 — Engineering
- Robert Econs '17 — Chemical Engineering – Minor: Economics
- Jon Gaide '18 — Engineering
- Herminio Garcia '15 — Mechanical Engineering
- Glenn Hoyer '15 — Accounting
- Jacob Kane '18 — Engineering – Minor: Spanish
- Adam Killeen '17 — Engineering
- Cole Manschot '16 — Honors Theoretical Mathematics, Mathematical Statistics & Operational Research – Minors: Economics, Spanish & Textiles
- Gabe McAteer '17 — Political Science & Corporate Communications
- Grant Metersky '18 — Engineering
- John Milazewski '18 — Engineering
- Robert Minturn '17 — Management – Minor: Biology
- Ryan Nash '18 — Management
- Jason Ransegnola '16 — Aviation Management – Minor: Management
- Nick Roberts '18 — Engineering

*Note:* Purdue's own definitions of Dean's List / Semester Honors have specific credit-hour and GPA rules; the live copy is kept verbatim as historical text. The new site's explainer sentence should be `[TODO: confirm current Purdue Dean's List / Semester Honors criteria]` or link to Purdue's registrar page.
### Donor List — /donor-list/

> Our sincerest thank-you goes to the following generous donors whose commitment to A Tradition of Excellence: The Campaign for Indiana Beta is making a difference. Your generosity demonstrates a sense of gratitude for your personal experience. All supporters of the project pledging $5,000 and above will be recognized on a prominently displayed plaque in our renovated chapter house, once the campaign is complete. We apologize if there's an error in recording your gift or your name. Please advise our campaign coordinator at (785) 843-1661 to make any corrections. Thank you for your support!

Entries kept exactly as listed, in order. "In memory of / In honor of" lines attach to the donor line above them (engineer: model as `{ name, tribute? }`).

**Phoenix Rising Society ($250,000 and above)**
- Anonymous
- William P. Madar Jr. '61
- Roger B. Gatewood '68
- Indiana Beta Actives

**Lion's Legacy Society ($100,000 to $249,999)**
- William N. Vinovich '62
- Norman P. Blake Jr. '64
- Philip Wagner '64 — In memory of Tom Bauman '61
- William D. Schmicker '65
- Randal A. Sergesketter '80

**Phi Alpha Society ($50,000 to $99,999)**
- Lewis G. Green Jr. '60
- E. Brian Smith '60
- Keith A. Johnson '63
- Jared Heindel '64
- William R. Litzler '64
- Wayne F. McIntyre '64
- Mark S. Hopkins '79
- Karen and Bill Frederick '82
- Geoff Cubitt '91

**406 Littleton Society ($25,000 to $49,999)**
- David A. Bigler '58
- Charles W. Ashing III '59
- Edward F. Chouinard '63
- John Eugene "Jack" McCoy '63 — In honor of Andy Hammer '64
- Lynn R. Coy '64
- Jack R. Harris '64
- William S. Toth '65
- Dr. Michael Stillabower '66
- Michael B. Veon '66
- Andrew E. Cummins Jr. '67
- Thomas A. Irmscher '67
- Thomas D. Wilson Jr. '67
- Robert W. Rush '70
- Barry R. Smith '77
- Margiotta Family Gift — Sean M. Margiotta '87, Drake M. Margiotta '89
- Brian A. Demkowicz '88
- Brian J. Thomeczek '00

**Purple and Gold Society ($15,000 to $24,999)**
- Charles H. Alexander '64
- Michael J. Rowley '91
- C. Charles Dauk Jr. '96

**Indiana Beta Society ($10,000 to $14,999)**
- Anonymous — In memory of Larry Guffin '65 and Steve Norcross '65
- John S. Castell '56
- Charles Kehrt '59
- Paul A. May, D.V.M. '60
- Gary E. Mitchell '60
- John C. Coulson '61
- Robert H. Frushour II '63
- Robert L. Parrin '72
- Maurice D. Galey Jr. '85
- Kevin M. Dolen '91
- Jason Beer '95
- Ashish P. Bhagwanjee '97

**Founder's Society ($5,000 to $9,999)**
- Robert S. Sternberger '42
- James W. Love '49
- Neal B. Royer '51
- James A. Whitmer '52 — In memory of Robert D. Whitmer '49
- A. Russell Quilhot '55
- George M. Scalise '56
- Ray H. Spiess '58
- Robert E. Gotschall '59
- Leonard W. Busse '60
- Thomas F. Hanshaw '60 — In memory of Matthew and Dewhurst Hanshaw
- Charles H. Schroeder '60
- Dick Glass '61
- Larry G. Salsbury '62
- William S. Anderson '63
- Reid Brodie III '63
- Stephen E. Egger '63
- Bruce T. Cundiff Jr. '65
- Robert E. Petersen '65
- James H. Rogers '65 — In memory of Ronald D. Fell '64
- William Bultman '67
- Stephen A. Lochmoeller '67 — In memory of William D. Cutshall '67
- James E. Kane Jr. '68 and William M. Stover '68 — In memory of Ross R. Ritchey '68
- James C. Fisher '70
- Norman L. Roelke '71
- Charles J. Weber '72
- Dr. David Morgan '73
- Timothy J. Racke '73
- Duane C. Runnels '75 — In memory of Jim Ruby '50 and Steve Stackhouse '78
- John M. Speicher '75
- William J. McConnell '80
- Kyle D. Johnson '83 — In memory of Gary L. Bullard '83
- Jonathan F. Staub '83
- Jeffrey S. Hughart '86
- Todd A. Heemsoth '87
- Donald Myers '87
- David A. Owens '88
- James Prough '89
- Christopher W. Haas '90
- Laura and Gregory O'Daniel '90
- Tony Page '91
- James T. O'Shaughnessy '92
- Mark D. Mochel '93
- Richard M. Ellery '94
- Norman F. Weiberg '94
- Gregory J. Vogelman '96
- Thor Benson '97
- Joe Tambling '97
- Jason Tuscher '97

**Boilermaker Society ($2,500 to $4,999)**
- Richard W. Butler '53
- James H. Lowe '53 — In memory of Paul Campbell '54
- Richard O. Dudley '55
- Donald H. Morton '57
- Thomas E. Wurster Sr. '57
- Donald G. Halliday '58
- H. Bailey Terry Jr. '58
- Robert L. Christen '59 — In memory of Fred Christen '52
- Ron Martin '60
- Charles M. Jensen '63
- Ken Schaefer '63
- David W. Arnett '64
- Michael Leahy '64
- Tom Recktenwall '66 — In memory of Bill Deputy '67
- Bill Cupp '67
- Donald S. Meck '71
- Thomas B. Poole '83
- Theodore R. Clemens '84
- Roy Heimbrock Jr. '84
- David A. Boss '85
- Mark Dilts '85 — In memory of The Dilts Boys
- James A. Skurner '95
- Anthony Roberts '98
- Chris King '08
- Kevin M. Finley '15

**Friends Society (Up to $2,499)**
- Anonymous
- Kathleen Borlik — In memory of Thomas E. Wurster '57
- Roz Redman Dick — In memory of Thomas E. Wurster '57 and Robert M. Redman '57
- Nancy Liber — In memory of Jack Liber '60, who valued the lifelong friendships of Charlie Kehrt '59 and Bob Butler '60
- Elaine Van Lue — In memory of William J. Van Lue '56
- James R. Wiltman
- Philip N. Clark '51
- Donald L. Trimmer '52
- A. Thomas Sprich III '53
- Thomas W. Bloodgood '55 — In memory of Don Bloodgood '50
- Virgil G. Burkhardt '55
- Edward B. Brant '56
- Robert F. Lark '56
- Donn B. Whitmer '56
- L. Craig Woodhouse '56
- Herman R. Menck '57
- Jon A. Nuss '57
- John H. Hager '58
- Lawrence O. Beck '59
- Lloyd C. Cooper '59
- Russell A. Nippert '59
- Bill Kayser '60 — In honor of Fred Richter '60
- John P. Kester '60
- Richard A. Mayoras '60
- Robert D. McIlroy '60
- Frederick Richter '60
- Anthony J. Manlove '61
- Peter H. Schueler '61
- Dr. Ronald R. Clark '62
- Roger Heuck '62
- Herb McGuire '62
- Gregory S. Smith '63
- Richard A. Hess '64
- Thomas A. Hubner '64
- Wayne F. McIntyre '64 — In memory of Harold "Butch" Hartman '63 and Francis "Frank" Clark '64
- Carl C. Allison Jr. '66
- Louis M. Culbertson Jr. '67
- H. Robert Erwin Jr. '67
- Emerson L. Foote Jr. '67
- Stephen P. Freiherr '67
- Ralph E. Roper Jr. '68
- Donald L. Fatzinger '69
- Drew S. Freeman '69
- Kent Hannon '69
- Robert R. Johnson '69
- Terry K. Ryker '69 — In memory of Richard L. Ratliff '67
- Cliff Sondgerath '69
- Robert A. Altenkirch '70 — In memory of Erich Altenkirch, Cornell '95
- John B. Fillion '71
- Mike Kensill '71
- David E. Labelle '71
- James W. Marks '71
- George P. Nichol '73
- Donald J. Haerer '76
- Robert M. Freeman '77 — In memory of Jim Hoskins '77
- Robert B. Gregg '77
- Charles B. MacLeod '77
- Frederick W. Tillotson '79
- Edward Vaughn '79 — In memory of the Cave
- Mark R. Beaver '80
- Patrick K. Harrington '80
- Frederick C. Fritz, DePauw '81
- Steven D. Nash '81
- Robert R. Detardo '82
- Thomas Roseberry '82
- Brian Ferrell '84
- Ford Ginter '84
- David P. Buntin '85 — In memory of Steve Dunkerly '86
- David A. Boss '86 — In memory of Steven L. Dunkerly '86
- Steven M. Evans '86
- Michael K. Keen '86
- Scott Siebers '87
- Jeff Fisher '88
- William C. Meirink '89
- John Dillon '90
- P. Michael Simpson '90 — In memory of Michael Madden '89
- Tony L. Zimmerer '90
- Michael C. Conner '91 — In honor of Richard Neal Metzger '91
- Stephen J. Hack '91
- John B. Holmes '91
- David A. Manko '91
- Brian A. Tucker '92
- Brad Benhart '93
- Todd M. Montabana '93
- Craig A. Heiss '94
- Patrick Lehman '95
- Carl Markovich '95
- Alan M. Page '95
- Ned R. Grady '96
- Grant Durham '00
- Chris Cleland '05
- Alexander C. Lane '06
- Tom Sak '06
- Drew Anspach '07
- Michael D. Laird '07
- Nick Tenhundfeld '07
- Stephen Van Pelt '08
- Daniel Byles-Smith '09
- Jeffrey A. Fisher '09
- Nick W. Gibson '09
- Adam McArdle '09
- Mark Saksa '10
- Sean Conley '12
- Charlie Dilts '12
- Andrew Vasquez '13
- Scott Campbell '16
- Patrick K. Sullivan '16

*Notes:* The campaign-coordinator phone (785) 843-1661 is an outside fundraising firm's line from the capital campaign; keep it in the content file but route corrections to alumni@saepurdue.com by default `[TODO: confirm corrections contact]`. Roger Heuck '62 (Friends Society) is the painter of the house painting in the photo folder.
### The Phi Alpha Explorer — /the-phi-alpha-explorer/

> The Phi Alpha Explorer is comprehensive search tool for Indiana Beta alumni and actives. Use this ΣAE search engine by first name or last name to reconnect with any of our Chapter's 1400+ members. There is also an option to search by pledge class year. In addition, the Phi Alpha Explorer can be used as a networking tool to find brothers in a similar profession or even a geographical area.
>
> Click Here To Use Phi Alpha Explorer *(→ https://locatorservices.org/locator.html — the live link carries a chapter query string; engineer should copy the exact href from the live page into `content/links.json` before the old site goes down)*

*Notes:* "is comprehensive" → "is a comprehensive". "pledge class" → use "new member class" in new copy (SAE terminology); keep the verbatim original in the archive only if needed.

### Update Your Information — /update-your-information/

Form only (no intro text). Fields on the live form:
1. Name
2. Initiation Year
3. Graduation Year
4. New Address Type (select: Home / Business / Seasonal)
5. New Address, City, State, Zip
6. New Mobile
7. New Home Phone
8. New Business Phone
9. New Personal Email
10. New Business Email
11. "Please include other miscellaneous information about yourself that needs to be changed or updated below (i.e. spouse name, children's names, remove home phone, etc.)"
— Submit

*New form (data-minimised):* Name, Grad year, Email, Mobile (optional), Mailing address (optional), Employer/role (optional), "Anything else?" (optional). Initiation year optional.

### House Corporation Board — /house-corporation-board/

| Name | Role | Email on live site |
|---|---|---|
| Fred Richter '60 | President | freddierichter@gmail.com |
| Wayne McIntyre '64 | Vice President | wayne.mcintyre@yahoo.com |
| Charles Ashing '59 | | ashing@fuse.net |
| Tom Hanshaw '60 | | tn2104wb@comcast.net |
| Jim Helm '60 | | jandwhelm@ameritech.net |
| Roger Heuck '62 | | bigrogh@fuse.net |
| Bill Vinovich '62 | | vinovich@sbcglobal.net |
| Bob Parrin '72 | Treasurer/Recorder | bobparrin@aol.com |
| Norm Blake '64 | | norm.blake@att.net |
| Kevin Dolan '91 | | kdolen@yahoo.com |
| Mike Alexander '05 | | michael.alexander@braunlife.com |
| Paul Copeland '08 | | paul@franklincigar.com |
| Andrew Vasquez '13 | | andrew.vasquez10@gmail.com |

*Notes:* Names + roles are kept on the new site. The 13 personal/work emails are **not** published on the new site (privacy decision): one contact route (alumni@saepurdue.com, or `[TODO: housecorp@saepurdue.com]`) replaces them. "Kevin Dolan" vs donor list "Kevin M. Dolen" and email "kdolen" — likely "Dolen"; flag `[TODO: confirm spelling]`. Board roster currency unknown → `[TODO: confirm current House Corporation Board]`.

### The Lion's Tale — /the-lions-tale/

> **The Lion's Tail** *(sic — page H1 misspells "Tale")*
> Below are the links to issues of the Lion's Tale by the Indiana Beta Chapter.

Issues (all PDFs under `https://saepurdue.com/wp-content/uploads/`):

| Issue | Path |
|---|---|
| Spring 2025 | 2025/10/spring-2025-newsletter.pdf |
| Spring 2022 | 2025/10/spring-2022-newsletter.pdf |
| Fall 2021 | 2025/10/fall-2021-newsletter.pdf |
| Spring 2021 | 2025/10/spring-2021-newsletter.pdf |
| Fall 2020 | 2025/10/fall-2020-newsletter.pdf |
| Spring 2020 | 2025/10/spring-2020-newsletter.pdf |
| Fall 2019 | 2025/10/fall-2019-newsletter.pdf |
| Spring 2019 | 2025/10/spring-2019-newsletter.pdf |
| Fall 2018 | 2025/10/fall-2018-newsletter-2.pdf (also an ePageFlip version: https://www.epageflip.net/i/1031330-fall-2018-newsletter) |
| Summer 2018 | 2025/10/summer-2018-newsletter.pdf |
| Spring 2018 | 2025/10/spring-2018-newsletter.pdf |
| Fall 2017 | 2025/10/fall-2017-newsletter.pdf |
| Spring 2017 | 2025/10/spring-2017-newsletter.pdf |
| Fall 2016 | 2025/10/fall-2016-newsletter.pdf |
| Spring 2016 | 2025/10/spring-2016-newsletter.pdf |
| Fall 2015 | 2025/10/fall-2015-newsletter.pdf |
| Spring 2015 | 2025/10/spring-2015-newsletter.pdf |
| Fall 2014 | 2025/10/fall-2014-newsletter.pdf |
| Spring 2014 | 2025/10/spring-2014-newsletter-1.pdf |
| Fall 2013 | 2025/10/fall-2013-newsletter.pdf |
| Spring 2013 | 2023/10/SAE-Purdue-S13-final.pdf |
| Fall 2012 | 2023/10/SAE-Purdue-F12-FINAL.pdf |

**Critical:** these 22 PDFs (plus `2026/06/RushBrochure_Fall2026_600.pdf`) live on the WordPress host. Our sandbox could not download them (network policy). Before the old site is switched off, someone must download every PDF into `public/files/lions-tale/` (README must include this step) — otherwise the archive is lost. Until then, content JSON links to the existing absolute URLs.

### Alumni Events — /alumni-events/

> No events scheduled at this time.

### Global
- Page `<title>` pattern: "{Page} | Sigma Alpha Epsilon at Purdue University". No meta description on any page.
- Footer: "Sigma Alpha Epsilon at Purdue University © 2026 | Powered by Pennington & Company" + Facebook / X (twitter.com/saepurdue) / Instagram icons.
- Live site is WordPress (Divi theme) hosted on WP Engine, managed by Pennington & Company (fundraising firm; the "(785) 843-1661 campaign coordinator" number is theirs — Lawrence, KS area code).
- Embedded recruitment video: StreamHoster (`https://c.streamhoster.com/embed/media/WVsBvr/iWHMYVEIsmB/iqQNXKs02bq_1`), titled "SAE… The One for You".
- Registration form: ChapterBuilder `https://app.chapterbuilder.com/forms/16096/view/` (the live link has a query string — copy exact href from live page).
- Emails seen anywhere on the site: alumni@saepurdue.com, recruitment@saepurdue.com, philanthropy@saepurdue.com, paddymurphy@saepurdue.com, SAEatPurdue@gmail.com, gtownsen7@gmail.com (stale personal), + 13 House Corp personal emails.
- Phones seen: Patrick Baird (317) 397-6698, Ethan Pride (618) 367-6317, Brady Coffman 317-665-0066, Steven Olvany 203-822-8803, campaign coordinator (785) 843-1661, Johnny Cerutti (925-788-…, cut off in brochure image).

---

### Appendix B — 2024 recruitment brochure (image `images/2024-Recruitment-Brochure-1.webp`)

Transcribed from the photo-composite. Pages overlap, so some lines are cut off; cut text is marked "…". Use these facts in copy only with the label "as of 2024 brochure".

**Page 1 — cover**
> *[Photo of the Lodge, caption:]* Huge, fully air-conditioned, renovated Lodge set on 3+ acres at 406 Littleton
>
> ΣΑΕ has what you want
> Academics · Athletics · Campus activities · Diversity · Friendship for life · Involvement · Largest chapter · Leadership · Mentoring · Networking · Recognition everywhere · Service · Social connections · True Gentleman values
>
> Be an ΣΑΕ True Gentleman!

**Page 2 — ΣΑΕ Leads at Purdue**
> Greek Week Champions 2010-13, then IFC dropped the event.
> Champions: Football in 4 years: 4 indoor, 4 outdoor, 2 coed · Ultimate Frisbee 3 of last 4 years · Inner tube water polo · Cornhole, Coed handball · Floor hockey (4 consecutive years) · Sand & Indoor Volleyball, Softball · Basketball last 4 years
> Finals: Frisbee golf
> Final 4: Handball
> Roger Gatewood Mech. Engineering Bldg. named for an ΣΑΕ
> Terry Dischinger inducted in to College BB Hall of Fame
> IFC awards: Best chapter · Best president · Scholar of the year · Philanthropist of the year · Outstanding fraternity man · Outstanding leader · Best recruitment · Best new member development · Best alumni relations, best chapter pride
> …ponsor a mental health professional who presents to fellow Greeks … Stewart Center. We support meaningful, not feel-good, events.
> …re than $10,000 in scholarships awarded to ΣΑΕ brothers
> …e in Interfraternity Council leadership, Homecoming Court, Gimlet …astic honorary, ΣΑΕ Leadership School, Big Brothers/Big Sisters, …ortarboard, Purdue Dance Marathon, Ski & Snowboard Club, Best …ineering Student Council, College Mentors for Kids.
> …hail from 20+ states and several foreign countries.
> …Football Buddies with a top sorority · …itional Paddy Murphy party week · …ht Road-trip Formal to Nashville, TN · …g Grand Prix Buddies with another top sorority · …theme parties & socials with top sororities *(not carried over)*

**Page 3 — True Gentleman Creed / The Place for You**
> True Gentleman Creed — *(partial; use the full creed from sae.net)*
> The Place for You
> *Nationally:* …nded ΣΑΕ, and now ΣΑΕ counts more than 370,000 … fraternity. ΣΑΕ excels everywhere, not just on a … is proud ΣΑΕs. …anned. We seek quality True Gentlemen to join our … brothers into ΣΑΕ life. …30, and it outshines all fraternities with its majestic … and it's the largest and most successful of all. It …
> *At Purdue:* …oldest. Unlike nearly all others, we've thrived … ΣΑΕ enjoys a 3.1 GPA. …ruitment ends. We maintain close bonds with … best of any fraternity in the U.S.. We enjoy 3 …olleyball courts plus sledding on our front hill. …storic Places. The Lodge offers brothers 39 sleep/study … areas, and several huge social rooms. … great eats. …parable option at Purdue.

**Page 4 — Recruitment**
> Recruitment
> Spring 2024 classes begin. Watch our video …ister to get started with ΣΑΕ.
> REGISTER *[QR code — stale]*
> …s and learn about Purdue's leading fraternity. …hip at Purdue has thrived without interruption
> *[Photo: bronze lion statue at the Lodge]*
> …ent Directors Johnny Cerutti (925-788-… *(cut off; not published)*

*Notes:* "…storic Places" suggests the Lodge is on the National Register of Historic Places — `[TODO: confirm]` before using. "sledding on our front hill" and "3 volleyball courts" are good, specific, safe details for Parents/Recruitment once confirmed. The current Fall 2026 brochure PDF (linked from the live homepage) supersedes this one; read it when downloaded.
