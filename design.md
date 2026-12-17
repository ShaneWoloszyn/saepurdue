# saepurdue.com rebuild — Design spec

**Role:** UX Designer (step 1 of 3). **Readers:** the Software Engineer (builds from this) and QA (tests against this).
**Status:** Complete for build. Last updated 2026-12-13.
**Site:** Sigma Alpha Epsilon, Indiana Beta chapter, Purdue University. Established May 18, 1893. 406 Littleton St., West Lafayette, IN.

This document is self-contained. Section 10 (Appendix A) holds the **full verbatim content inventory** of every page on the current saepurdue.com, captured 2026-12-13. Nothing in it may be dropped; Section 8 maps every item to its new home.

Contents
1. Research: SAE brand and risk-management rules
2. Photo review (with flagged photos and the photo gap)
3. Audiences and design principles
4. Sitemap and navigation
5. Page-by-page wireframes (mobile first, then desktop)
6. Visual direction (type, palette, spacing, image treatment, motion, components)
7. Content model, config and placeholder rules (for the engineer)
8. Map of old content to new pages
9. Decisions made on Shane's behalf, and open questions for nationals
10. Appendix A: verbatim content inventory of the current site
11. Appendix B: transcription of the 2024 recruitment brochure image

---

## 1. Research: SAE brand and risk-management rules

### 1.1 What we could verify
- **Colors:** SAE's colors are royal purple and old gold. The chapter's own 1893 history uses the phrase "royal purple and old gold" (Appendix A, History of SAE Purdue). The shield file in the repo (`images/Shield_Purple-and-Gold_White-Icons.webp`) samples to **purple #6B4A90** and **gold #F4BE1D**. We treat these as the brand values. *Confirm exact values with nationals' brand guidelines.*
- **Brand guidelines:** SAE national publishes "SAE Brand Guidelines" (2023) on Issuu (https://issuu.com/sigmaalphaepsilon/docs/brand_guidelines_2023). The flipbook content is not machine-readable, so exact typefaces, Pantone values and logo clear-space rules could not be extracted. **Action for Shane:** download the PDF from Issuu or request it from the national office, and confirm items in §9.2.
- **Marks:** SAE's letters (ΣΑΕ), coat of arms, badge, and the four-quadrant shield (three crosses, lamp, fleur-de-lis, phoenix) are trademarks of the national fraternity. Chapters may use them on chapter materials, but must not alter them (no recoloring, stretching, adding effects, cropping the shield, or overlaying text). The full coat of arms carries ritual significance; we do **not** use it as decoration.
- **Risk management ("Minerva's Shield", SAE's health and safety rules):** source https://saeusf.com/images/education/SAE---Minervas-Shield-compressed.pdf and https://issuu.com/sigmaalphaepsilon/docs/minerva_s_shield_2018. Points that affect the website:
  - "Hazing in any form is not acceptable." Hazing is defined broadly (anything that causes embarrassment, harassment or ridicule, or risks emotional or physical harm, regardless of willingness).
  - "There is no membership classification known as 'pledge' in SAE." Since 2014 SAE replaced pledging with the **True Gentleman Experience**: new members are initiated quickly (the rules reference a 96-hour bid-to-initiation window) and member education continues as full members. **The site must never use "pledge", "pledge class" or "pledging".** Use "new member" and "new member class". (The old Phi Alpha Explorer copy says "pledge class year"; reword it.)
  - All new-member and recruitment activities must be dry. Advertising events by promoting alcohol is prohibited. No alcohol at philanthropy events.
  - Event themes may not be alcohol-based or ridicule any group, and must be consistent with The True Gentleman.
  - Publicly posting event information can make it a chapter event; open parties are not allowed. **So the site lists recruitment, philanthropy, alumni and brotherhood events only, never socials or parties.**

### 1.2 Imagery and copy rules we design within (QA checks every one)
1. No alcohol, alcohol containers, cups at parties, bars, beer pong, or drinking games in any photo, including in the background.
2. No hazing-adjacent imagery: blindfolds, paddles, line-ups of new members, kneeling or "wall" poses, people in degrading costumes, physical-endurance "challenges", sleep-deprivation jokes, or shaved heads/body writing.
3. No ritual items or ritual spaces (badge in close-up is fine; ritual equipment, robes and chapter-room ceremonies are not).
4. No weapons, including airsoft/BB guns, and no boxing events.
5. No identifiable minors without consent, and no personal contact details in photos.
6. No social-event marketing on the site: no "theme parties", "formals" as recruitment selling points, "date party" listings, or sorority-mixer emphasis. Social life can be mentioned generically ("brotherhood events, formals") but is never the headline.
7. Mock-funeral imagery tied to "Paddy Murphy" is out. Paddy Murphy Week can be named only as the chapter's service and fundraising week (as the current site does), pending nationals' confirmation (§9.2).
8. The coat of arms and shield are used unaltered, small, and on plain backgrounds only.
9. Copy: no "pledge"; no claims we can't support. "Largest fraternity in the nation" and "largest membership on campus" are on the current site and in the brochure, so they can stay, but must be stored with a source and a `[TODO: confirm still true]` flag.

---

## 2. Photo review

### 2.1 Where the photos are
"The linked folder" resolved to the repo's `images/` folder (5 files, ~750 KB). Shane's computer and Google Drive were not linked to this thread, so nothing else was reviewed. **This is a thin set: there are no current photos of brothers.** The site is designed so it looks finished with these few photos and gets better as real photos are added (see §2.4).

### 2.2 Photo list

| # | File | Size | What it shows | Verdict | Use |
|---|---|---|---|---|---|
| P1 | `Sigma-Alpha-Epsilon-Purdue-House.jpeg` | 1632×1224, 346 KB | The Lodge from the lawn on a sunny early-fall day; carved stone marker in the foreground reading "ΣΑΕ · INDIANA BETA · FOUNDED MAY 18, 1893" with yellow and magenta mums. | **OK.** No people, no risk issues. Best photo in the set. Note: the stone partly crops "FOUNDED" to "UNDED" in this frame; the 1893 date is fully legible. | Home hero, OG image, Parents and Alumni accents. Crops: 4:5 mobile hero centered on the stone; 16:9 desktop showing house + stone. |
| P2 | `Roger-Heuck-Painting.jpeg` | 600×483, 25 KB | Oil painting of the Lodge in autumn, signed "Heuck '62" (Roger Heuck '62 is on the donor list and House Corporation Board). Has a baked-in yellow border. | **OK**, but low resolution: never show wider than ~480 CSS px. Crop off the yellow border. Credit "Painting by Roger Heuck '62". Confirm permission. | About > History, Alumni page. |
| P3 | `Shield_Purple-and-Gold_White-Icons.webp` | 1752×1944, 32 KB | SAE four-quadrant shield, purple and gold with white charges. | **OK (trademark).** Use unaltered. | Favicon/app icon source, footer mark, small brand moments. Not a hero element. |
| P4 | `Shield_Purple-and-Gold_White-Icons (1).webp` | identical | Byte-for-byte duplicate of P3 (same MD5). | **Delete duplicate.** | none |
| P5 | `2024-Recruitment-Brochure-1.webp` | 1408×883, 308 KB | Photo-composite of four fanned brochure pages: "ΣΑΕ has what you want", "ΣΑΕ Leads at Purdue", "True Gentleman Creed / The Place for You", "Recruitment" (QR code, lion statue photo). | **FLAG: do not use as an image on the site.** (a) Its text is unreadable at phone size and not accessible. (b) It promotes "Paddy Murphy party week", "theme parties & socials with top sororities" and a "Road-trip Formal to Nashville", which fall under rule 6. (c) It contains a stale Spring 2024 registration QR code and a partly visible personal phone number. | Source text only. Its facts are transcribed in Appendix B and reused in copy. The lion statue in it is a good subject to re-shoot. |

### 2.3 Photos on the current live site (not in the folder)
The live site also shows: "Members of Indiana Beta from the 1890s", "Sigma Alpha Epsilon at Purdue in 1948", "Brothers celebrate the 2014 Intramural Basketball Championship", "The Levere Memorial Temple in Evanston, Illinois" and "Brother Patrick Sullivan '16 receiving the 2015 John Wooden Leader of the Year Award". Our sandbox couldn't download them. **The engineer/Shane should save these from the live site into `src/assets/photos/legacy/`** before it is turned off. The 1890s and 1948 group photos are strong heritage images for About > History. QA must review the 2014 IM photo against §1.2 before it is used.

### 2.4 Photos still needed (placeholders until supplied)
Priority order, because the design leans on large photography:
1. **Brothers, current year, 6–10 candid photos**: chapter on the Lodge steps or lawn (composite-style group), study scenes, intramurals, philanthropy events (Big Digs, Anchor Splash), Purdue game days in daylight. Landscape and portrait.
2. **Exec board headshots**, one per officer, consistent framing (shoulders up, plain background, 4:5).
3. **The Lodge lion statue** (seen in the brochure) close up: a heritage image for About and the 404 page.
4. **Interior**: study rooms, a living room, a bedroom, the dining room. Parents and recruits ask about these.
5. **Bid Day / new member class photo** (daylight, outdoors, no line-ups).
6. **Alumni at Homecoming/Founders' Day.**

Rules for submitted photos: at least 2000 px on the long edge, JPEG or HEIC, nothing that breaks §1.2. Until supplied, layouts fall back to P1, P2 and a typographic panel (never a grey box or stock photo).

---

## 3. Audiences and design principles

**Audiences, in priority order:** (1) recruits, almost all on phones; (2) parents; (3) alumni; (4) current brothers.

What each needs in under 10 seconds:
- **Recruit:** Is this a real, active chapter? What's it like? When is rush and how do I sign up? → Home hero CTA + Recruitment page.
- **Parent:** Is my son safe? What does it cost and require? Who do I call? → Parents page (safety, hazing statement, contacts, housing).
- **Alumni:** Update my info, read The Lion's Tale, give, see who's on the House Corp board. → Alumni page.
- **Brothers:** Links to dues, bylaws, calendar. → Members (footer link).

**Principles**
1. **Phone first, thumb first.** The primary CTA is reachable in the bottom third of a 390 px screen, and always visible in the header on scroll.
2. **Proof over claims.** Real dates, real names, real numbers from the chapter's own record (1893; 1,400+ members on the Phi Alpha Explorer; Greek Week champions 2010–13; $10,000+ in scholarships a year). No adjectives without a fact.
3. **Editorial, not template.** Each page uses 2–4 different section structures (see §6.6); no section repeats the "three identical cards" pattern.
4. **Heritage through type and dates, not clip-art.** 1893, the carved stone, the creed, and the lion are expressed through big numerals, quotes and photography.
5. **Unfinished content never shows.** Any section with a `[TODO…]` value auto-hides in production (§7.3).
6. **Plain-spoken copy.** Short sentences, second person for recruits, first person plural for the chapter. Banned: "Welcome to…", "more than just a fraternity", "empowering tomorrow's leaders", "brotherhood like no other", lorem ipsum.

---

## 4. Sitemap and navigation

### 4.1 Sitemap

```
/                       Home
/about/                 About (who we are, history, creed, exec board, brothers, awards)
/about/history/         Full history: SAE national + Indiana Beta (long-form)
/about/past-officers/   Past chapter officers archive
/recruitment/           Recruitment (dates, sign-up, why join, week/semester, FAQ, contact)
/recruitment/recommend/ Recruitment recommendation form (for alumni/parents/friends)
/academics/             Academics (GPA, programs, scholarships, honors lists)
/academics/honors/      Honors archive: Scholastic Awards, GPA above 3.0, Semester Honors, Dean's List
/chapter-life/          Chapter Life (philanthropy, athletics, campus involvement, news, gallery)
/alumni/                Alumni (update info, newsletter, Lion's Tale, Phi Alpha Explorer, House Corp, events, mentorship, give)
/alumni/lions-tale/     The Lion's Tale archive (all issues)
/alumni/donors/         Donor list (A Tradition of Excellence campaign)
/parents/               Parents (safety & risk management, contacts, housing, parents' weekend)
/members/               Members link-out page (footer only, noindex)
/404                    Not found (lion photo + links)
```

Why separate sub-pages for history, past officers, honors, Lion's Tale and donors: these are long archives. Keeping them off the main pages keeps those pages fast and scannable on phones, while every word of the old site survives.

### 4.2 Primary navigation
Order: **Recruitment · About · Chapter Life · Academics · Alumni · Parents**, plus the seasonal CTA button.

- Recruitment is first because recruits are the first audience.
- **Mobile (<768 px):** sticky header 56 px tall: shield mark + "ΣΑΕ Purdue" wordmark left; seasonal CTA (compact) + "Menu" button right. Menu opens a full-screen sheet (slide down 240 ms, no blur/glass) listing the six links in display type at 32 px, with sub-links in small caps under each, then footer quick links. Focus is trapped while open; Esc closes; the toggle has `aria-expanded`.
- **Desktop (≥1024 px):** single row: wordmark left, six links center-right, CTA button far right. Header hides on scroll down and reappears on scroll up (transform only). No mega-menus; sub-pages are linked from within each page.
- Current page link gets a 2 px gold underline.
- "Skip to content" link is the first focusable element.

### 4.3 Footer (every page)
Three columns on desktop, stacked on mobile, on deep purple (#2A1A3D):
1. **Address + contact:** Sigma Alpha Epsilon — Indiana Beta, 406 Littleton St., West Lafayette, IN 47906 `[TODO: confirm ZIP]`. Emails: recruitment@saepurdue.com, alumni@saepurdue.com (keep), philanthropy@saepurdue.com, `[TODO: general/chapter email]`.
2. **Quick links:** Rush SAE, Recommend a Recruit, Update Your Info, The Lion's Tale, Give, Parents, Members.
3. **Social:** Instagram (instagram.com/saepurdue), Facebook (facebook.com/saepurdue), X (x.com/saepurdue; old link was twitter.com/saepurdue). Text labels next to icons.
Bottom line: "Indiana Beta of Sigma Alpha Epsilon · Founded at Purdue May 18, 1893 · © {current year}". Small line: "Sigma Alpha Epsilon and its marks are trademarks of Sigma Alpha Epsilon Fraternity." Links to sae.net and Purdue FSCL `[TODO: confirm FSCL URL]`.

---

## 5. Page-by-page wireframes

Breakpoints: **base (360–767)**, **md (768–1023)**, **lg (≥1024)**, max content width 1240 px, text measure 62–68 ch. All wireframes are mobile first; "Desktop" notes say what changes.

Notation: `[S#]` section number; **bold** = component name from §6.7.

### 5.1 Home `/`

Goal: a recruit understands "real, old, active chapter; rush is now; tap here" within one screen.

**[S1] Hero — "Stone" hero**
- Mobile: full-bleed P1 cropped 4:5 around the carved stone (100svh max, min 560 px). Dark gradient only at the bottom 40% (purple-black, 0→80% opacity) for text legibility. Overlaid at bottom-left:
  - Eyebrow (small caps, gold): "Indiana Beta · Purdue University"
  - H1 (display, 44–52 px, 2–3 lines): "On Littleton Street since 1893."
  - One line of body (paper color): "The largest fraternity at Purdue, and one of its oldest. Come see the Lodge." *(source: brochure + recruitment page; flagged `confirm still true`)*
  - **Seasonal CTA** (gold button, ink text, full width on mobile): label from config, e.g. "Rush SAE" → /recruitment/#sign-up; off-season "Get Involved" or "Support the Chapter".
  - Secondary text link: "Parents: safety & housing →".
- Desktop: photo fills right 60% (16:9 crop, house + stone), left 40% is paper with H1 at 72–88 px set across the seam (the "1893" numeral overlaps the photo edge). Asymmetric, not centered.
- Hero moment (motion §6.5): photo starts at scale 1.06 and settles to 1.0 over 1.2 s; H1 lines rise 24 px with a mask reveal, staggered 80 ms. Reduced-motion: static.

**[S2] Rush banner (conditional)** — **RushBanner** strip directly under the hero when `rush.banner.active` and today ≤ end date: "Fall rush: [dates]. Sign up →". Auto-hidden after end date (§7.2).

**[S3] Who we are — "Numbers rail"**
- Mobile: short intro paragraph (≤45 words) then a horizontal scroll-snap rail of 4 big-numeral stats: **1893** "Founded at Purdue, May 18" · **1,400+** "Indiana Beta men on the Phi Alpha Explorer" · **$10,000+** "In chapter scholarships every year" · **[TODO: current members]** "Brothers this year" (hidden until filled).
- Desktop: two columns: paragraph left (5 cols), stats as a 2×2 numeral grid right (7 cols), numerals in display face at 96 px, gold rule above each.
- Copy draft (from site facts): "Indiana Beta has been part of Purdue since six men wore the royal purple and old gold to class on June 2, 1893. Today we're a big chapter that runs on a simple standard: be a True Gentleman, make your grades, and show up for each other."

**[S4] Why join teaser — "Split feature"**
- Mobile: P1/secondary photo (or brothers photo when available) 3:2, then H2 "Why guys pick SAE", then 4 short lines as a **NumberedList** (not icon cards): 01 Grades come first (3.1 chapter GPA, Spring 2021) · 02 You'll actually play (82% of in-house brothers in IM sports, Spring 2017) · 03 A network that picks up the phone (1,400+ alumni) · 04 The Lodge (renovated, 3+ acres, 406 Littleton). Each stat shows its term in small text so nothing old reads as current. Link: "Why join →" /recruitment/#why.
- Desktop: photo left bleeding off-canvas, list right, offset 80 px down (asymmetry).

**[S5] Latest highlights — "Ledger"**
- A simple dated list (not cards): date in mono-ish tabular numerals, one-line headline, optional link. 3–5 items from `content/news/*.md`. Hidden if none are filled. Desktop: list in 7 columns, single feature photo in 5 columns.

**[S6] Philanthropy impact — "Big number band"**
- Full-width deep-purple band; one giant gold numeral, e.g. **$21,690** "raised in Fall 2018 for Children's Miracle Network, Service for Sight and more" *(from site; replace with current total when filled: `[TODO: latest semester total]`)*. Link "Philanthropy →".
- Desktop: numeral at 160 px left, caption and link right.

**[S7] Instagram — "Feed strip"**
- Heading "@saepurdue" + "Follow" link. Mobile: 2-column grid of 6 posts (square). Desktop: 6 across. Each tile links to its post; alt text from caption (first 100 chars). Fallback when no token/widget: same grid filled from `src/assets/photos/` (P1, P2, plus any added photos) with a "See more on Instagram →" tile in purple.

**[S8] Closing CTA — "Creed line"**
- Paper background, a single line from The True Gentleman in large italic display ("…whose deed follows his word…"), then seasonal CTA again and "Recommend a recruit" link.

### 5.2 About `/about/`

Section anchors in a small sticky sub-nav (horizontal scroll chips on mobile): Who we are · History · Creed · Exec board · Brothers · Awards.

**[S1] Page intro — "Masthead"**: H1 "About Indiana Beta", one-sentence dek, P2 painting (≤480 px, framed with a 1 px gold keyline, credit line).

**[S2] Who we are**: 2–3 short paragraphs `[TODO: chapter-written who-we-are, 80–120 words]`; until filled, show a fact-based default built from inventory: founded 1893, 406 Littleton St., largest chapter on campus (flagged), scholarship program.

**[S3] History — "Timeline"**: vertical timeline (left rail with years, gold dots). Entries drawn from inventory: 1856 SAE founded at Alabama · 1883 first northern chapter · 1893 Indiana Beta founded May 18 (Wallace, German, Rust initiated); June 1 goes public with six men · 1930 Levere Memorial Temple dedicated · 1935 first Leadership School · 1948 photo · 2010–13 Greek Week champions · 2014 SAE ends pledging (True Gentleman Experience) · `[TODO: Lodge renovation year]`. "Read the full history →" /about/history/.
Desktop: timeline offset right, 1890s group photo sticky on the left as you scroll.

**[S4] The True Gentleman — "Pull quote"**: full creed (public domain, John Walter Wayland, 1899) set in display italic at 28–36 px on paper, gold opening quote mark at 160 px, attribution. Engineer: source the exact creed text from sae.net; QA verifies it word-for-word.

**[S5] Exec board — "Roster grid"**: Mobile: 2-column grid, photo 4:5, name, position, major, class year; tap opens a short bio (details/summary, no modal). Desktop: 4 columns, Eminent Archon gets a larger 2×2 tile (varied rhythm). Data: `content/officers.json`. Missing headshot → monogram tile (initials in display face on purple), never a stock silhouette. Hidden in production while names are TODO. Link to "Past officers →".

**[S6] Brothers — "Composite list"**: alphabetical, grouped by class year, name + major only. Mobile: accordion per class year. Desktop: 4-column text list. Search box (client-side filter) when >60 names. **No emails, phones, hometowns or social handles**, enforced by the JSON schema (only `name`, `major`, `classYear`). Hidden until roster filled.

**[S7] Awards — "Two-column ledger"**: National Awards / Purdue University Awards, each a dated list (year in tabular numerals left, award + recipient right), verbatim from inventory plus `[TODO: awards since 2016]`. The Patrick Sullivan photo (legacy) as the one image.

**/about/history/** long-form reading page: both history texts verbatim (with typo fixes listed in Appendix A notes), the "Members of Indiana Beta from the 1890s" and Levere Temple photos, measure 66 ch, drop cap on first paragraph.

**/about/past-officers/**: one section per year (2016 → 2013, plus the '25 board when replaced), Spring/Fall as two columns on desktop, stacked on mobile; jump links by year.

### 5.3 Recruitment `/recruitment/`

**[S1] Hero — "Ticket"**: Mobile: H1 "Rush SAE" (or off-season "Thinking about SAE?"), dek with this season's line, then a **DateCard** listing rush dates/events from `content/config/rush.json` (date, time, place). Below: two buttons: "Sign up" (interest form) and "Text/Email the recruitment chair". Desktop: photo right, ticket card overlapping the photo edge.
Off-season or no dates: the DateCard is replaced by "Dates for [next term] are coming. Sign up and we'll text you when they're set." (The sign-up form still works year-round.)

**[S2] Sign up `#sign-up`**: embedded interest form (Tally or Google Form, URL from `content/config/forms.json`) with a plain link fallback "Open the form in a new tab". Fields: name, phone, email, expected grad year, intended major, hometown (optional), how you heard about us (optional). Nothing else.

**[S3] Why join `#why` — "Four-up text blocks with one photo"**: Brotherhood · Leadership · Professional network · The Lodge. Each 40–70 words, tied to a fact (IFC officers, Order of Omega, Gimlet, Mortar Board; 1,400+ alumni; 39 sleep/study rooms per brochure). Layout: on desktop, a 2×2 text grid beside one tall photo; on mobile, stacked with gold numerals, not icons.

**[S4] A typical week / a semester — "Schedule strip"**: a 7-day horizontal strip (Mon–Sun) on desktop, vertical list on mobile, e.g. "Mon chapter meeting · Tue study hours · Wed IM games · …" `[TODO: real weekly rhythm]`; then a semester timeline (Aug rush → Sept Big Digs → Oct Homecoming → Spring Anchor Splash → May Founders' Day Gala). Hidden until filled.

**[S5] FAQ — "Accordion"**: native `<details>` elements, one open at a time not enforced. Questions (answers in content file, TODO where unknown):
1. How much time does it take? `[TODO]`
2. What happens after I get a bid? Answer draft: "SAE doesn't have pledging. You're initiated soon after accepting a bid and then go through the True Gentleman Experience as a full member. [TODO: local new member education details]"
3. **Does SAE haze? (always visible, never a TODO):** "No. Hazing is against SAE's rules, Purdue policy and Indiana law, and it has no place here. If you ever see or experience it, tell the chapter's Health & Safety Director, Purdue's Office of the Dean of Students, or SAE's national office. [links]" `[TODO: confirm reporting links; national hotline]`
4. Do I have to live in the house? `[TODO: live-in requirement]`
5. What does it cost? `[TODO: dues and housing cost range]`
6. Is the house dry? / Are recruitment events alcohol-free? "Yes. All recruitment and new member events are alcohol-free." (per SAE rules)
7. What GPA do I need? `[TODO]`

**[S6] Contact — "Contact card"**: Recruitment chair name, phone, email from `content/people/contacts.json`; `recruitment@saepurdue.com` always shows even when names are TODO. Recruitment video (StreamHoster embed, lazy, click-to-load poster to save data) and "Download the brochure (PDF)" link.

**[S7] Recommend a recruit**: one line + button to /recruitment/recommend/.

**/recruitment/recommend/**: verbatim intro ("Alumni, we appreciate your recommendation of prospective new members. To submit a recommendation, please complete the form below or email the recruitment chairman at recruitment@saepurdue.com."), then embedded form. Fields (reduced from the old form): recruit's name, recruit's email or phone, high school / hometown, intended major (optional), fraternity relatives (optional), anything we should know (optional), your name, your email, your relationship (alum/parent/friend). Dropped: recruit's full street address (not necessary).

### 5.4 Academics `/academics/`

**[S1] Masthead + stat**: H1 "Academics", big numeral **[TODO: chapter GPA, term]**; until filled shows "3.1 — Chapter GPA, Spring 2021, above the all-fraternity and all-men's averages" with the term visible.
**[S2] Study programs**: short text `[TODO: study hours, tutoring, academic mentors]`. Hidden until filled.
**[S3] Scholarships — "Split feature"**: "Each year we award over $10,000 in chapter scholarships at the Founders' Day Gala, for the highest GPAs, the most improved, and outstanding involvement." List of award categories (Highest GPA by class, Most Improved by class, 4.0 Award, Devoted Scholar Award). Scholarships won by brothers `[TODO]`. Contact: scholarship chair `[TODO: email]`.
**[S4] Honors — "Tabbed archive"**: four tabs (button group, ARIA tabs pattern): Scholastic Awards & Honors · GPA above 3.0 · Semester Honors · Dean's List. Each shows the latest term first, older terms collapsed. Full archive also at /academics/honors/ (static, crawlable, no JS needed).

### 5.5 Chapter Life `/chapter-life/`

Sub-nav chips: Philanthropy · Athletics · Campus · News · Photos.

**[S1] Philanthropy — "Big number + two causes"**: numeral band (latest total, `[TODO]`; fallback Fall 2018 $21,690). Two causes as a side-by-side **SplitFeature** (not cards): **Big Digs** sorority volleyball tournament (fall, benefits Children's Miracle Network) and **Anchor Splash** with Delta Gamma (spring, benefits Service for Sight). Paddy Murphy Week described as service + fundraising (e.g. "raised over $12,000 for Wounded Warrior Project, Spring 2015"). Record list (verbatim) as a ledger. Hours served `[TODO]`. Upcoming events from `content/events.json` (type: philanthropy). Contacts: philanthropy@saepurdue.com, paddymurphy@saepurdue.com.
**[S2] Athletics — "Scoreboard"**: a dark band styled like a scoreboard (tabular numerals, gold on deep purple): Record 90-72-2 · Playoffs 53-33 · 82% / 69% / 78% participation (Spring 2017). Then championships list, and brochure titles (Football 4 years: 4 indoor, 4 outdoor, 2 coed; Ultimate Frisbee 3 of last 4 years; Floor hockey 4 consecutive years; etc., labeled "as of 2024 brochure"). `[TODO: current season]`.
**[S3] Campus involvement — "Ledger by organization"**: IFC, Order of Omega, Gimlet, Mortar Board, Homecoming Court; the verbatim names. Plus "Brothers are involved with 135+ clubs and organizations" and brochure list (IFC leadership, Homecoming Court, Gimlet, Ski & Snowboard Club, Purdue Dance Marathon, Big Brothers/Big Sisters, College Mentors for Kids, etc.).
**[S4] News & highlights — "Ledger"**: same component as Home S5, full list; categories: internships, IM wins, campus leadership. Hidden until any item exists.
**[S5] Photos — "Masonry-lite gallery"**: CSS grid with 2 sizes (span 1 or 2 rows), photos from `src/assets/photos/gallery/`, lightbox via `<dialog>`; then the Instagram strip.

### 5.6 Alumni `/alumni/`

**[S1] Masthead**: H1 "Alumni", dek "Stay in touch with 1,400+ Indiana Beta men." Painting P2 small.
**[S2] Quick actions — "Action list"**: four full-width rows on mobile (large tap targets, arrow right), 2×2 on desktop: Update your info · Get the newsletter · Mentor a brother · Give.
**[S3] Update your info**: embedded form (fields in Appendix A note).
**[S4] The Lion's Tale — "Issue shelf"**: latest issue as a large tile (cover thumbnail `[TODO: cover images]` or typographic cover: "The Lion's Tale / Spring 2025"); older issues in a year-grouped list. Full list at /alumni/lions-tale/. Newsletter signup form (email + grad year).
**[S5] Phi Alpha Explorer**: verbatim description (with "pledge class" → "new member class") + button to the locator.
**[S6] Events — Homecoming, Founders' Day Gala, reunions**: from `content/events.json` (type: alumni). Empty state: "No alumni events scheduled right now. We'll post Homecoming and Founders' Day details here and in The Lion's Tale." (keeps the old page's meaning).
**[S7] Mentorship / career network**: short pitch + signup form (name, grad year, employer, industry, city, how you can help: résumé review / mock interview / internship leads / shadowing). `[TODO: program owner]`.
**[S8] House Corporation Board — "Roster list"**: names, class years and roles only (no personal emails, D8), plus "Contact the board: [alias]".
**[S9] Give — "Split feature"**: verbatim Giving Back text; three funds (House fund, Scholarships, Philanthropy) as a list with one sentence each; primary button "Give on CauseVox" → https://saepurdue.causevox.com/. Link "See the donor list →".

**/alumni/lions-tale/**: all 22 issues, grouped by year, each a PDF link with file size `[TODO]`.
**/alumni/donors/**: verbatim intro + all societies; mobile: each society is a collapsible section with its range; desktop: 3-column text list. Tributes ("In memory of …") render in italic under the donor.

### 5.7 Parents `/parents/`

**[S1] Masthead**: H1 "For parents", dek: "What your son is joining, who's responsible for his safety, and who to call." Photo P1 (house).
**[S2] Safety & risk management**: plain-language summary: SAE's health and safety rules (Minerva's Shield); no pledging (True Gentleman Experience); hazing statement (same text as Recruitment FAQ #3); alcohol-free recruitment and new member activities; Health & Safety Director role; `[TODO: house safety: fire inspections, live-in adviser/house director, security]`.
**[S3] Housing — "Facts list"**: from brochure: renovated, air-conditioned Lodge on 3+ acres; 39 sleep/study rooms; large social rooms; volleyball courts; "great eats" → rewrite "a meal plan cooked in-house" `[TODO: confirm meal plan details]`; cost `[TODO]`.
**[S4] Key contacts — "Contact grid"**: Eminent Archon, Health & Safety Director, Chapter Advisor, House Corporation President, Purdue FSCL office, SAE national office. Names TODO; role emails preferred.
**[S5] Parents' weekend**: date and plan `[TODO]`, hidden until filled.
**[S6] Support the chapter**: one line → Alumni Give section.

### 5.8 Members `/members/` (footer link, `noindex`)
Plain list of large link rows, all from `content/config/members.json`: Pay dues · Bylaws · Meeting minutes · Forms · Chapter calendar. Each opens the shared Google Drive/Notion link. Note at top: "Links open the chapter's shared Drive and require a chapter account." No password field on the site.

### 5.9 404
Lion statue photo (when supplied; P1 until then), "This page isn't here." + links to Home, Recruitment, Alumni.

---

## 6. Visual direction

### 6.1 Concept: "Carved stone, printed program"
Reference points: the carved ΣΑΕ stone on the lawn, the 1893 catalogue entry, and a well-set printed event program. Large serif headlines, generous paper-colored space, gold used sparingly as a rule or a numeral, deep purple as the "night" color for bands and the footer. Photography is big and edge-to-edge.

### 6.2 Typography
| Role | Face | Notes |
|---|---|---|
| Display (H1–H3, numerals, pull quotes) | **Instrument Serif** (Google Fonts, OFL), Regular + Italic | Condensed, high-contrast serif: confident and editorial without looking "luxury brand". Tight tracking at large sizes (−0.01em). Italic used for creed quotes and one-word emphasis. |
| Text, UI, labels | **Instrument Sans** (Google Fonts, OFL), variable 400–700 | Clean grotesque designed to pair with the serif. Labels/eyebrows: 12–13 px, 600, uppercase, +0.08em tracking. |
| Greek letters | Instrument Serif supports Greek? → **verify**; if not, use **Noto Serif Display** subset for "ΣΑΕ" only | Greek letters must be real Greek code points (Σ U+03A3, Α U+0391, Ε U+0395), not Latin "SAE". |
| Numerals in tables/ledgers | Instrument Sans with `font-variant-numeric: tabular-nums` | |

Self-host with `@fontsource`, subset to Latin (+ Greek glyphs for ΣΑΕ), `font-display: swap`, preload only the display Regular. Budget: ≤90 KB total fonts.

**Type scale (fluid, clamp):**
| Token | Mobile | Desktop | Use |
|---|---|---|---|
| `--step-6` | 52 px | 96 px | Hero H1, giant numerals (numerals can go to 160 px via `--numeral-xl`) |
| `--step-5` | 40 | 64 | Page H1 |
| `--step-4` | 32 | 44 | H2 |
| `--step-3` | 24 | 30 | H3, pull quote |
| `--step-2` | 20 | 22 | Lead paragraph |
| `--step-1` | 17 | 18 | Body |
| `--step-0` | 15 | 15 | Small, captions |
| `--step--1` | 13 | 13 | Eyebrow/labels |
Line-height: display 1.0–1.05; body 1.55. Body text never below 16 px.

### 6.3 Palette
Built on the brand purple and gold (sampled from the shield). Contrast ratios checked (WCAG 2.1).

| Token | Hex | Use | Contrast notes |
|---|---|---|---|
| `--purple` | #6B4A90 | Brand purple: links, buttons (with white text), accents | white on purple 6.98:1 ✓; purple on paper 6.2:1 ✓ |
| `--purple-deep` | #2A1A3D | Night bands, footer, scoreboard | paper on deep 14.2:1 ✓ |
| `--ink` | #1E1428 | Body text, headings | ink on paper 15.7:1 ✓ |
| `--gold` | #F4BE1D | CTA button fill, numerals on dark, rules, focus ring on dark | gold on deep 9.3:1 ✓; ink on gold 10.3:1 ✓; **gold on purple 4.07:1: large text (≥24 px) only**; **never gold text on paper/white** |
| `--gold-text` | #8A6400 | Gold-colored small text on paper (eyebrows) | 4.78:1 on paper ✓ |
| `--paper` | #F6F1E7 | Page background (warm off-white) | |
| `--white` | #FFFFFF | Cards on paper, form fields | |
| `--muted` | #5C5566 | Secondary text, captions | 6.33:1 on paper ✓ |
| `--line` | #E3DACB | Hairlines, dividers | decorative only |
| `--focus` | #6B4A90 on light / #F4BE1D on dark | 3 px focus outline, 2 px offset | |

Rules: purple is the voice, gold is the punctuation (≤10% of any screen). **No gradients** except the bottom legibility scrim on hero photos. No glows, no glass, no blue.

### 6.4 Spacing, grid and shape
- 4 px base. Scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128 (`--space-1` … `--space-10`).
- Section vertical padding: 64 px mobile, 96–128 px desktop. Vary it: not every section the same height.
- Grid: 4 columns mobile (16 px gutters, 20 px side margins), 8 columns tablet, 12 columns desktop (24 px gutters, max 1240 px).
- Shape: square corners on photos; 2 px radius on buttons and inputs only. Hairline (1 px `--line`) and gold 2 px rules instead of shadows. No drop shadows except the open mobile menu (none needed).
- Buttons: min height 48 px; primary = gold fill + ink text; secondary = purple outline + purple text; on dark: gold outline.
- Tap targets ≥ 44×44 px.

### 6.5 Motion principles
1. **One hero moment per page**, everything else is quiet. Home hero: image scale 1.06→1 (1200 ms, `cubic-bezier(.2,.7,.2,1)`), H1 line mask-reveal (600 ms, 80 ms stagger).
2. **Scroll reveals**: elements fade up 16 px over 500 ms when 15% visible, once only, via one shared IntersectionObserver. Applied to section headings, numerals and photos, not to every paragraph.
3. **Numerals** in stat sections count up once (≤900 ms) only if the number is ≤5 digits; otherwise just fade.
4. **Page transitions**: Astro View Transitions cross-fade (200 ms) where supported; nothing where not.
5. **Hover**: only on links (underline thickens), buttons (background shift), and gallery tiles (photo scale 1.03). Nothing else animates on hover.
6. **Performance**: animate only `transform` and `opacity`; no scroll-linked JS per frame; no parallax; total motion JS < 3 KB.
7. **`prefers-reduced-motion: reduce`**: all of the above disabled; content appears in final state; View Transitions off; count-ups show final value. QA tests this explicitly.

### 6.6 Image treatment
- Photos full-bleed or bleeding off one edge; never inside rounded cards.
- Consistent warm grade is not applied in CSS; photos are shown as shot. Optional: a 1 px gold keyline frame for archival images (painting, 1890s, 1948) with a caption in small italic.
- Archival photos get a caption with year; current photos get short captions only when they add a fact.
- Responsive images via Astro `<Image>`/`<Picture>`: AVIF + WebP + JPEG fallback, widths 480/768/1080/1600/2000, `sizes` set per layout, `loading="lazy"` except the hero (`fetchpriority="high"`). Hero ≤ 180 KB at 1080 w AVIF.
- Every image needs meaningful alt text in the content file (e.g. "The SAE Lodge on Littleton Street behind the carved Indiana Beta stone, founded May 18, 1893"). Decorative shield = `alt=""`.
- OG image: 1200×630 crop of P1 with "ΣΑΕ · Indiana Beta · Purdue · 1893" set in Instrument Serif on a purple band (generated at build).
- Favicon: shield (P3) simplified to SVG + 32 px PNG + 180 px apple-touch-icon; maskable 512 px icon.

### 6.7 Component list (engineer builds these once, reuses everywhere)
| Component | Description |
|---|---|
| **Header** / **MobileMenu** | §4.2 |
| **SeasonalCTA** | Button reading config; variants: hero (large), header (compact) |
| **RushBanner** | Thin gold strip; dates + link; auto-hides after end date |
| **Hero** variants | `stone` (home), `masthead` (inner pages: H1 + dek + optional photo), `ticket` (recruitment) |
| **StatRail** / **NumeralGrid** | Big numerals with caption and term; hides items with TODO values |
| **SplitFeature** | Photo + text, `photoSide` left/right, optional offset; the default "two things side by side" layout instead of cards |
| **NumberedList** | 01/02/03 items with display numerals |
| **Ledger** | Dated list (year/date column + text), used for news, awards, records |
| **Timeline** | Vertical years list |
| **PullQuote** | Creed/large quote |
| **RosterGrid** | People with photo/monogram |
| **CompositeList** | Names + majors by class year, optional filter |
| **Scoreboard** | Dark band with tabular stats |
| **Accordion** | `<details>`-based FAQ/collapsibles |
| **Tabs** | ARIA tabs for honors |
| **FormEmbed** | Iframe/embed + fallback link + privacy note ("We only use this to contact you about SAE.") |
| **InstagramStrip** | Feed or fallback grid |
| **Gallery** + **Lightbox** | `<dialog>` lightbox, keyboard navigable |
| **ActionList** | Large tappable rows with arrow |
| **ContactCard** | Role, name, email/phone |
| **Footer** | §4.3 |

Section-structure variety is required: on any page, no two adjacent sections use the same component.

---

## 7. Content model, config and placeholder rules (for the engineer)

### 7.1 Stack recommendation
**Astro** (static output) + plain CSS (custom properties, no Tailwind needed) + content collections for JSON/Markdown. Deploy to **GitHub Pages** via GitHub Actions (repo already on GitHub; free), with Netlify as an equal alternative. Forms via **Tally** or **Google Forms** (free; no backend). This keeps every editable thing in `content/`.

### 7.2 Suggested content structure
```
content/
  config/
    site.json         # name, address, emails, social links, FSCL/sae.net links, analytics: none
    season.json       # seasonal CTA + rush banner (see below)
    forms.json        # interest, recommendation, alumniUpdate, newsletter, mentorship: { url, embed: true|false }
    instagram.json    # { mode: "fallback"|"widget"|"api", widgetId, profileUrl }
    members.json      # dues, bylaws, minutes, forms, calendar links
    giving.json       # causevoxUrl, funds[]
  pages/              # one Markdown/JSON per page for intro copy, FAQ, why-join, etc.
  people/
    officers.json     # current exec: name, position, major, classYear, bio, photo, alt
    past-officers.json
    brothers.json     # name, major, classYear ONLY (schema rejects other keys)
    house-corp.json   # name, classYear, role (no emails)
    contacts.json     # role-based contacts for recruitment, parents page
  archives/
    awards.json, honors-*.json, donors.json, lions-tale.json, athletics.json, philanthropy.json, campus.json
  events.json         # { title, date, endDate?, type: recruitment|philanthropy|alumni|parents, location, link }
  news/*.md           # dated highlights
  stats.json          # every headline number with { value, label, term, source }
```
`season.json` example:
```json
{
  "cta": [
    { "label": "Rush SAE", "href": "/recruitment/#sign-up", "start": "2027-07-15", "end": "2027-09-10" },
    { "label": "Support the Chapter", "href": "/alumni/#give", "start": "2027-09-11", "end": "2028-01-05" }
  ],
  "defaultCta": { "label": "Get Involved", "href": "/recruitment/" },
  "rushBanner": { "text": "[TODO: Fall 2027 rush dates]", "href": "/recruitment/", "start": "2027-07-15", "end": "2027-09-10" }
}
```
Dates are evaluated **at build time and again in the browser** (tiny inline script) so a stale build can't keep showing an expired banner; a scheduled GitHub Action rebuilds daily so the CTA rotates without anyone touching it.

### 7.3 Placeholder and hide rules
- Placeholders look like `[TODO: description]` and exist **only in `content/`**, never in templates.
- Every section component takes its data; if any required field contains `[TODO`, or the section's `"visible": false` is set, the section **does not render**, in production or in `npm run dev` (changed Dec 2026: placeholders never render anywhere; `npm run placeholders` lists what's missing).
- A build script prints a "Placeholders report" (file, key, text) for the handoff doc and fails the build if a `[TODO` string would appear in production HTML.
- Stats carry a `term` (e.g. "Spring 2021") that is shown next to the number, so old facts never read as current.

### 7.4 Instagram (research for the engineer to confirm)
Meta retired the Instagram Basic Display API in December 2024. Current supported routes: (a) the **Instagram API with Instagram Login** for a professional (Business/Creator) account, which needs a long-lived token; on a static site the token must stay server-side, so fetch posts in a scheduled GitHub Action at build time and commit/cache the JSON + images; or (b) a reputable widget (e.g. Behold, LightWidget, Elfsight) where Shane only pastes a widget ID. The engineer should verify current terms and pick one; the fallback grid (§5.1 S7) ships regardless.

### 7.5 Privacy and data minimisation
- Brother directory: name, major, class year only (schema-enforced).
- No personal cell numbers on the site by default. Recruitment chair phone is shown only if `contacts.json` sets `"publishPhone": true` (decision D7).
- House Corp: no personal emails (D8).
- Forms collect only fields listed in §5; each form shows a one-line privacy note.
- No analytics or third-party trackers by default (optional: privacy-friendly analytics later).

### 7.6 SEO and accessibility requirements (QA checks)
- Unique `<title>` ("{Page} · ΣΑΕ Purdue — Indiana Beta of Sigma Alpha Epsilon") and meta description per page (write from page dek), canonical URL, OG/Twitter tags, `Organization` JSON-LD with address and sameAs social links.
- **301 redirects** from every old URL to its new home (list in §8) via `public/_redirects` (Netlify) or static redirect pages (GitHub Pages: Astro `redirects` config emits meta-refresh pages; acceptable).
- Semantic landmarks, one H1 per page, logical heading order, visible focus, `lang="en"`, Greek letters wrapped in `<span lang="el">` where used as text, with an `aria-label="Sigma Alpha Epsilon"` on the wordmark.
- Lighthouse ≥90 in Performance, Accessibility, Best Practices and SEO on mobile.

---

## 8. Map of old content to new pages

Every item in Appendix A has a home. "Verbatim" = text kept word-for-word (typo fixes listed in Appendix A notes). "Data" = moved into a JSON archive and rendered in full.

| Old URL | Old content | New home | Treatment |
|---|---|---|---|
| `/` | Hero line "Welcome to SAE Purdue, the leader at Purdue." | — | Retired (generic "Welcome" hero banned by brief); idea kept in new hero copy |
| `/` | "SAE offers you…" list | Recruitment > Why join; Home S4 | Rewritten into specifics; every item covered |
| `/` | Video "SAE… The One for You" | Recruitment S6 | Same StreamHoster embed, click-to-load |
| `/` | Register link (ChapterBuilder form 16096), QR | Recruitment S2 (`forms.json.interest`) | Keep ChapterBuilder URL as the default until Shane switches to Tally/Google Forms |
| `/` | Summer Zoom / Aug 22 in-person / IG schedule / 406 Littleton | `season.json` rush banner + Recruitment S1 | Date is stale → `[TODO: Fall 2027 rush dates]` |
| `/` | Fall 2026 brochure PDF | Recruitment S6 download link | Download PDF into `public/files/` |
| `/` | About blurb (est. May 18, 1893) | About S2, Home S3 | Verbatim fact |
| `/` | SAE Purdue Today blurb; 2014 IM basketball photo caption | Chapter Life intro; gallery | Verbatim caption |
| `/` | Alumni blurb | Alumni S1 | Rewritten, same links |
| `/` | Scholarship paragraph ($10,000+) | Academics S3; Home S3 | Verbatim on Academics |
| `/` | Photo Gallery → Instagram | Chapter Life S5 + Instagram strip | |
| `/` | Giving Back text + causevox + alumni@ + thank-you | Alumni S9 | Verbatim |
| `/history-of-sigma-alpha-epsilon/` | Full national history + Levere Temple photo | /about/history/ (full), About S3 timeline (summary) | Verbatim |
| `/history-of-sae-purdue/` | 1893 catalogue excerpt, Recorders credit, 1890s photo | /about/history/ (full), About S3 | Verbatim |
| `/chapter-officers/` | Current officers ('25/'26) | About S5 (`officers.json`) | Seed data, flagged stale; phones per D7 |
| `/past-chapter-officers/` | 2013–2016 boards | /about/past-officers/ (`past-officers.json`) | Data, complete |
| `/recruitment-information/` | Register, schedule, contacts, video, brochure, "130 years" | Recruitment page | Stale contacts → `contacts.json` TODO; SAEatPurdue@gmail.com kept as `[TODO: confirm still monitored]`; years computed |
| `/recruitment-recommendation/` | Intro + 8-field form | /recruitment/recommend/ | Intro verbatim; form reduced (§5.3) |
| `/membership-academics/` | Membership & academics stats; 1948 photo | Home S3/S4, Academics S1, About history | Data with terms |
| `/awards/` | National + Purdue awards; Sullivan photo | About S7 (`awards.json`) | Data, complete |
| `/philanthropy/` | Causes, records, contacts | Chapter Life S1 | Verbatim/data; chair → TODO |
| `/athletics/` | IM records, two unlabeled season blocks | Chapter Life S2 (`athletics.json`) | Data; season labels TODO |
| `/campus-involvement/` | Greek Week, 135+ clubs, IFC, Order of Omega, Gimlet, Mortar Board, Homecoming | Chapter Life S3 (`campus.json`) | Data, complete |
| `/scholastic-awards-honors/` | Intro + 2013/2014 winners | Academics S3/S4, /academics/honors/ | Data; dated intro sentence retired (fact kept) |
| `/gpa-above-3-0/` | 76 names Fall 2014 | Academics S4 tab, /academics/honors/ | Data |
| `/semester-honors/` | 27 names + majors | Academics S4 tab, /academics/honors/ | Data |
| `/deans-list/` | 19 names + majors | Academics S4 tab, /academics/honors/ | Data |
| `/donor-list/` | Campaign intro, 9 giving societies | /alumni/donors/ (`donors.json`) | Verbatim intro, complete data |
| `/the-phi-alpha-explorer/` | Description + locator link | Alumni S5 | Verbatim except "pledge class" → "new member class" |
| `/update-your-information/` | 11-field form | Alumni S3 | Form reduced (Appendix A note) |
| `/house-corporation-board/` | 13 members + emails | Alumni S8 (`house-corp.json`) | Names/roles kept; emails not published (D8) |
| `/the-lions-tale/` | 22 issue PDFs | Alumni S4, /alumni/lions-tale/ | All links; PDFs to be downloaded into repo |
| `/alumni-events/` | "No events scheduled at this time." | Alumni S6 empty state | Meaning kept |
| Global | Social links, footer, title pattern | Footer, SEO | X link updated to x.com |
| `images/` brochure | Facts (IM titles, IFC awards, Lodge, creed, campus roles) | Chapter Life, Recruitment, Parents | Transcribed, Appendix B |

Old URL aliases that also need redirects: `/about/history/`, `/about/chapter-officers/`, `/about/past-chapter-officers/`, `/alumni/the-phi-alpha-explorer/`, `/indiana_beta_today/awards/`, `/indiana_beta_today/philanthropy/`, `/indiana_beta_today/athletics/`, `/indiana_beta_today/campus-involvement/`, `/scholarship/semester_honors/` (these appear as internal links on the live homepage).

---

## 9. Decisions and open questions

### 9.1 Decisions made on Shane's behalf
- **D1 Photo folder** = repo `images/` (no Drive/computer was linked). Duplicate shield file to be deleted.
- **D2 Brochure image** is not displayed (unreadable on phones, promotes social events, stale QR, partial phone number); its facts are transcribed.
- **D3 Nav order** puts Recruitment first; "Indiana Beta Today", "Scholarship", "Photos" and "Giving Back" menus are merged into Chapter Life, Academics and Alumni.
- **D4 Archives on sub-pages** (history, past officers, honors, Lion's Tale, donors) to keep main pages short on phones.
- **D5 Typefaces**: Instrument Serif + Instrument Sans (free, OFL, self-hosted).
- **D6 Palette** sampled from the repo shield (#6B4A90 / #F4BE1D) pending national brand values.
- **D7 No personal cell numbers published by default**; recruitment@saepurdue.com is the always-on contact; a chair's phone appears only when the content file opts in.
- **D8 House Corporation Board personal emails are not republished**; one contact alias instead.
- **D9 "Pledge" removed** from all copy, per SAE rules.
- **D10 Stale facts are shown with their term** (e.g. "3.1 GPA, Spring 2021") rather than deleted or presented as current.
- **D11 Social events are not marketed** on the site (brochure's party/formal items not carried over).
- **D12 Old typos fixed** in rendered copy ("bothers", "two years late", "2015V ice", "lex Hilton", "The Lion's Tail", "is comprehensive"); name spelling conflicts are preserved and flagged, not guessed.
- **D13 Forms**: keep the existing ChapterBuilder registration link as the live interest form until a replacement is configured.
- **D14 Stack**: Astro on GitHub Pages; forms Tally/Google Forms; Instagram via build-time fetch or widget, fallback grid by default.

### 9.2 Confirm with nationals / Shane
1. Exact brand colors (Pantone/hex), approved fonts, and rules for using the shield and ΣΑΕ letters on a chapter website.
2. Whether the coat of arms may appear at all on the site (we don't use it).
3. Whether "Paddy Murphy Week" may be named publicly, and how (service week only).
4. Claims: "largest fraternity in the nation", "largest membership at Purdue", "more than 370,000 initiated" (brochure) vs "325,000" (old history page).
5. Hazing reporting links (SAE national, Purdue) and whether to list the national anti-hazing hotline.
6. Permission to use Roger Heuck '62's painting.
7. Whether SAEatPurdue@gmail.com is still monitored; which @saepurdue.com addresses are active.
8. Current House Corporation Board roster and Kevin Dolan/Dolen spelling.

### 9.3 Things that could not be done in this pass
- saepurdue.com was read in a browser; the PDFs (Lion's Tale issues, Fall 2026 brochure) and live-site photos could not be downloaded from this sandbox. The engineer or Shane must download them before the old site is retired.
- SAE's 2023 brand guidelines are an Issuu flipbook whose contents couldn't be extracted.

---

## 10. Appendix A — Verbatim content inventory of the current site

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

*Conflict:* the Recruitment Information page names different recruitment contacts (Brady Coffman, Steven Olvany) and the 2024 brochure names Johnny Cerutti. Do not publish any of these personal cell numbers by default; see design decision D7.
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

*Notes:* Names + roles are kept on the new site. The 13 personal/work emails are **not** published on the new site (decision D8): one contact route (alumni@saepurdue.com, or `[TODO: housecorp@saepurdue.com]`) replaces them. "Kevin Dolan" vs donor list "Kevin M. Dolen" and email "kdolen" — likely "Dolen"; flag `[TODO: confirm spelling]`. Board roster currency unknown → `[TODO: confirm current House Corporation Board]`.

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

## 11. Appendix B — 2024 recruitment brochure (image `images/2024-Recruitment-Brochure-1.webp`)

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
> …Football Buddies with a top sorority · …itional Paddy Murphy party week · …ht Road-trip Formal to Nashville, TN · …g Grand Prix Buddies with another top sorority · …theme parties & socials with top sororities *(not carried over: D11)*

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
