# Handoff

Everything someone needs to finish and run saepurdue.com. Start with section 1: until those items are filled in, the matching parts of the site stay hidden (nothing broken or "coming soon" shows).

## 1. Placeholders, by file

Run `npm run placeholders` for the live list with line numbers. As of this handoff (86 placeholders):

| File | What's missing | What shows until it's filled |
|---|---|---|
| `content/config/season.json` | Spring and Fall 2027 rush start/end dates; rush banner line and dates; rush term, end date and events | Button reads "Join SAE"; no banner; no dates section |
| `content/config/forms.json` | Links for the rush sign-up, recommendation, alumni update, newsletter and mentorship forms | Rush sign-up, recommendation and alumni update fall back to an email button; newsletter and mentorship are hidden |
| `content/config/instagram.json` | Behold feed ID or LightWidget widget ID | Chapter photos with a link to @saepurdue |
| `content/config/members.json` | Dues, bylaws, minutes, forms and calendar links | No Members page or footer link |
| `content/config/site.json` | Lodge ZIP code; scholarship chairman email | Address without ZIP; no scholarship email line |
| `content/officers.json` | Current board's term, majors and bios (board is set to hidden) | "Past executive councils" link only |
| `content/contacts.json` | Recruitment Chairman; Health and Safety Director; Eminent Archon; chapter advisor; House Manager (names and emails) | recruitment@ and alumni@ emails |
| `content/brothers.json` | Current roster and term | No composite |
| `content/stats.json` | Number of brothers this semester and term | That number is left out on Home |
| `content/pages.json` | Academic programs (study hours, tutoring, mentors); Phi Alpha Explorer link; parents' weekend | Programs and parents' weekend hidden; Explorer offers "email us for the link" |
| `content/recruitment.json` | FAQ answers on live-in, cost, minimum GPA, time commitment | Those four questions hidden (the hazing answer always shows) |
| `content/philanthropy.json` | Service hours, latest semester | Hidden |
| `content/campus.json` | Current count of clubs brothers are in (old site said 135+, undated) | That line is hidden |

## 2. Setup

**Hosting and domain.** Follow "Deploy" in the README: connect the repo to Netlify, add `saepurdue.com` under Domain management, then change the DNS where the domain is registered. Add the `NETLIFY_BUILD_HOOK` secret so the site rebuilds daily. Keep the old WordPress site up until step 3 below is done.

**Forms.** Pick one service per form and set it in `content/config/forms.json`:
- *Tally* (free, recommended): build the form, copy its share link (`https://tally.so/r/…`) into `url`, set `provider` to `tally`. It is embedded on the page.
- *Google Forms*: share link into `url`, `provider` `google`.
- *Formspree*: create a form, paste its endpoint (`https://formspree.io/f/…`), `provider` `formspree`. The site draws the fields itself.
- *Netlify Forms*: set `provider` to `netlify`; submissions appear under Forms in Netlify. Turn on email notifications there.
- *ChapterBuilder or any other link*: `provider` `url` shows a button. The old rush form was ChapterBuilder form 16096 (`https://app.chapterbuilder.com/forms/16096/view/`). I couldn't check from here whether it still works (the page needs JavaScript), so the site doesn't show it. If the chapter still uses it, paste that link into `url` and set `provider` to `url`.
Collect only what each form needs; the fields the site uses are listed in `src/lib/form-fields.ts` (rush sign-up: name, email, optional phone, graduation year).

**Instagram.** Sign up at behold.so (free tier) or lightwidget.com, connect @saepurdue, copy the feed or widget ID into `content/config/instagram.json` and set `provider`. Until then the site shows chapter photos and a link.

**Members links.** Paste the real links (dues portal, a shared Drive folder for bylaws, minutes and forms, a Google Calendar) into `content/config/members.json`. Each link should open a tool that asks brothers to sign in there. Never put passwords in this file.

**Donations.** The Give buttons go to `https://saepurdue.causevox.com/` (set in `content/config/giving.json`). Check the CauseVox campaign is still active before launch.

## 3. Copy files from the old site (before switching it off)

Run `npm run fetch-legacy` on your own computer, then commit `public/files/`. It downloads the 22 Lion's Tale issues and both recruitment brochures listed in `scripts/legacy-files.txt`. Until a file is in the repo, its link does not appear. The old site's photos also need saving by hand (see section 5).

## 4. Confirm with SAE nationals

- Brand: purple and gold values used here (round 2: `#5B3A86`, deep `#1F1230`, gold `#F2B81B`) and the Fraunces / Public Sans pairing; whether a chapter site may use the coat of arms file in `assets/brand/shield.webp` as the site logo and favicon.
- "Paddy Murphy Week": confirm the name and event fit current SAE guidance.
- The creed text on About matches sae.net word for word.
- The national figures on Home and the initiated count on History come from sae.net as of December 2026 (14,000+ collegians, 207 chapters, 258,000+ living alumni, 375,000+ initiates, 1,600+ volunteers). Re-check sae.net once a year and update `national` in `content/stats.json` with its new `asOf`.
- The Parents page's SAE contacts (education@sae.net, central office (847) 475-1856) and policy wording come from sae.net's Parent Resources and Phoenix Member Education pages; confirm they are current before launch.
- The incident form address `https://sae.guardianconduct.com/incident-reporting` and hotline 1-888-NOT-HAZE are current.
- Permission from Roger Heuck '62, or his family, to show his painting of the Lodge.

Also confirm with the chapter (not nationals):
- House Corporation Board members are current (the list on Alumni says "last checked December 2026").
- Kevin Dolan '91 or Kevin M. Dolen '91: the old site spells it both ways (House Corporation Board vs donor list).
- Class years that differ between old lists: Jacob Kane ('17 on the honors list, '18 elsewhere), Adam Killeen ('18 on the honors list, '17 elsewhere), Michael Kurfess ('15 on the honors and scholarship lists, '17 on the brothers list). Kept as each list had them.
- Whether the Lodge is on the National Register of Historic Places (the 2024 brochure hints at it). Not used on the site until confirmed.
- Purdue's current Semester Honors and Dean's List rules. The site describes the rules "when these lists were kept".

## 5. Photos still needed

The repo has no photos of brothers. Priority list, each checked against SAE's rules (no alcohol in frame, nothing hazing-like, no ritual items, no party photos):
1. Brothers in front of the Lodge (for Home and Recruitment).
2. Executive board headshots, one per officer, same background (`assets/officers/`).
3. Big Digs and Anchor Splash, at the event.
4. Intramural teams with trophies.
5. Founders' Day Gala scholarship winners.
6. Homecoming with alumni.
7. Study space or library in the Lodge (Academics).
8. A better sky cut of the Lodge for the Home hero would still help. The blue fringe of `assets/hero/lodge-cutout.webp` is now removed by `node scripts/defringe.mjs`, which writes `assets/hero/lodge-cutout-clean.webp` (the file the hero uses); a few light edge pixels remain on the tree. If you replace the cutout, keep the 1632×685 framing so the ΣΑΕ numbers still fit (or re-measure, see `docs/design.md` §7.8), then re-run the script.
9. From the old site, save before it goes: the 1890s and 1948 chapter photos, the 2014 intramural basketball championship, the Sullivan award photo, the alumni home photo, the SAE Purdue Florida photo, the Fall Lodge photo, and the recruitment video still. Check each against the rules above.
Four or more photos in `content/gallery.json` turn on the Chapter Life gallery.

## 6. Stale information on the old site

These were found on saepurdue.com and deliberately not shown as current:
- Executive board listed with class years '25 and '26 (2025–26 board): kept in `officers.json` but hidden.
- Membership and GPA figures from 2017–2021 (170+ brothers, 60 new brothers, 80+ living in, 3.1 GPA): shown on About and Academics with their term next to them.
- Philanthropy record ends Fall 2018; intramural record ends Spring 2017; awards and campus leadership end 2016; honors lists end 2014–15; past officers end 2016.
- Recruitment text about summer Zoom recruiting and an August 22 start (no year): removed.
- Contacts with personal cell numbers: not published.
- House Corporation Board list (13 names) had no date: shown with "List last checked December 2026" (`asOf` in `house-corp.json`).
- The old site's SAE chapter count ("over 245 chapters and colonies") and SAE's initiated count (325,000): not shown, since both are out of date. sae.net's December 2026 figures (207 chapters, 375,000+ initiates) are shown instead, dated.
- Philanthropy chair Sebastian Bell '21 as the contact: retired; philanthropy@saepurdue.com is used.
- SAEatPurdue@gmail.com and the recruitment directors' cell numbers: retired for recruitment@saepurdue.com (a personal-account address and personal phones shouldn't be on a public page).
- The rush QR code: not carried over (it pointed at the old sign-up form).

## 7. Semester update checklist

1. **Rush:** in `season.json`, set the two `ctas` windows, a `rushBanners` line, and `rushDates` (term, end date and one line per event). The button and banner switch on and off by themselves on those dates.
2. **Officers:** move the outgoing board into `past-officers.json` (newest at the top), then fill in `officers.json` with the new board, its `term`, majors, short bios and photos (`assets/officers/…`).
3. **Contacts:** update `contacts.json`, especially the Recruitment Chairman and Health and Safety Director.
4. **Numbers:** update `stats.json` (brothers this semester, chapter GPA with its term) and the philanthropy total in `philanthropy.json`. Every number shows the semester it's from, so never delete the term.
5. **Honors:** add the new Dean's List, Semester Honors and scholarship winners at the top of each list in `honors.json`.
6. **Brothers:** replace `brothers.json` with the current roster and its term.
7. **Lion's Tale:** add the new issue's PDF and its line.
8. **Photos:** add new photos from the semester (see the rules above).
9. Run `npm run placeholders` and `npm run build`, then push. The site redeploys on its own.
10. Check that the House Corporation Board list is current and update `asOf` in `house-corp.json`.
11. Check that the Give link (CauseVox) and the Members links still work.

## 8. Decisions made

- **No placeholder ever reaches the live site.** `[TODO]` values hide their section, and the build fails if one slips through.
- **"Pledge" is not used.** SAE has no pledge period; the old Phi Alpha Explorer text said "pledge class" and now says "initiation class".
- **No party or social events listed;** brochure lines about socials were not carried over.
- **Personal phone numbers and personal emails** (officers, House Corporation Board) are not published. Contacts use role emails; a phone appears only if `publishPhone` is true.
- **Donor corrections go to alumni@saepurdue.com,** not the old fundraising firm's phone number.
- **Old numbers keep their dates** so nothing stale reads as current.
- **Recruitment button and banner run on dates,** checked at build and again in the visitor's browser, so an expired banner never shows even if the site hasn't rebuilt.
- **Forms are hidden until connected;** each form page has an email fallback where one makes sense.
- **Photos used large:** the Lodge with the carved Indiana Beta stone (Home "Who we are", Recruitment hero, Parents), the house cutout (Home hero only, as the defringed `lodge-cutout-clean.webp`), and the Heuck painting (About). They are the only photos in `/assets`; none show brothers yet.
- **Round 2 redesign (2026-12-17, `docs/redesign-brief.md`):** cream theme removed (white and violet-grey, deep purple bands, icons on white); one centred 76rem container and one 5/7 two-column grid replace the 12-column offsets and edge-bleeding photos; one section spacing value with hairlines between same-coloured sections.
- **Home hero technique:** the giant ΣΑΕ is SVG text drawn in the cutout's own 1632×685 pixel grid (`viewBox`), behind the photo, so it scales and stays clipped the same way at every width. Exact numbers are in `docs/design.md` §7.8; change them there and in `src/pages/index.astro` together. The headline and buttons never sit on the photo: above the art on desktop, below it on phones.
- **sae.net facts** (national figures, parent policies and contacts, founding line) are used with "as of December 2026" and attributed to SAE. sae.net's slogans and layout are not copied; the chapter keeps its own headline.
- **SAE's office phone** is now shown on Parents: round 1 cut it for lack of a source; sae.net's Parent Resources page lists it.
- **Recruitment** uses a dark masthead with the stone photo; the ΣΑΕ-behind-the-house image belongs to Home only. The 404 page uses the same dark masthead.
- **Theme colour** for browsers and the app manifest is white, to match the white header.
- **The old site's "Welcome to SAE Purdue, the leader at Purdue" line was retired** for a fact-based headline.
- **Hosting:** Netlify, with Cloudflare Pages as a drop-in alternative.
- **Old URLs** redirect to their new pages (`public/_redirects`). Old PDF links redirect file by file to their copies in `public/files/` (one rule per line of `scripts/legacy-files.txt`), so run `npm run fetch-legacy` before switching domains.
- **Facts the site states come from the old site, the brochures or SAE's and Purdue's own pages,** listed in `docs/design.md`. Anything else was cut (for example, the creed's author). SAE's office phone was cut in round 1 and restored in round 2 once sae.net was read as a source.
- **The rush sign-up link stays hidden** until the chapter confirms it (see Forms above).
