# Redesign brief (round 2) — 2026-12-17

Written after Shane reviewed the first build on a 2560px-wide desktop screen. This brief is the prompt given to the builder. It changes the look and layout; it does not loosen any content rule from `docs/design.md` (never invent facts, nothing unfinished on the live site, SAE risk rules, anti-slop rules).

## 1. What Shane asked for (his words, summarised)

- The layout is "way off center" and "looks bad".
- "Weird spacing everywhere."
- "Lose the cream theme."
- Take information from sae.net.
- Home page hero: the house with ΣΑΕ behind it, so the Sigma is clipped behind the house.

## 2. Why the first build looks off center (root causes)

1. **Mixed widths.** Text sits in a centered 80rem (1280px) column, but the home hero and every `.split` photo bleed to the screen edge with `calc((100vw - var(--max)) / 2)` math. On a 2560px screen the text block starts at ~640px from the left while the photo fills the right ~60% of the screen, so the page reads as shoved right. The home hero copy column (`5fr`) is also padded by that same calc, so the headline sits in a narrow strip.
2. **Ghost "1893" overlaps the headline.** The outlined 1893 sits at `left: 38%` and collides with "At Purdue" at wide widths.
3. **12-column offsets leave voids.** Sections place a heading in columns 1–5 and text in columns 7–12 (or 8–12), so at 1280px there is a ~300px empty gutter between them, and on wide screens the heading floats far from its text ("Who we are" vs its paragraph).
4. **Pull quote pushed right.** `.pullquote` uses `margin-left: auto` with `max-width: 52rem`, so it hangs off the right side with a large empty left side.
5. **Spacing scale too big and inconsistent.** `--section` grows to 8rem, plus `.split .body { padding-top: 6rem }`, masthead padding, `section--tight`, inline `margin-top` styles and `rule-top` borders all stack differently per section.
6. **Cream paper colors** (`--paper #f6f1e7`, `--paper-2 #efe7d8`) read as dated/beige.

## 3. What sae.net does (read 2026-12-17; sources for any copy taken)

- Hero headline "The True Gentleman Starts Here." with three CTAs (Join ΣAE, Volunteer, Support ΣAE). Dark header, white and gold logo variants.
- Intro: "The world needs more true gentlemen." / "This is where you become one." / "Since 1856, Sigma Alpha Epsilon has forged men into leaders on campus, in their communities, and for life."
- "Built to Last" / "More Than a Membership" / "This brotherhood lasts for life."
- Banner line "RISE. LEAD. BELONG."
- National stats band (as listed on sae.net, December 2026): 14,000+ collegian members; 207 chapters across the United States; 258,000+ living alumni members; 375,000+ total initiates; 1,600+ active volunteers.
- History page: founded March 9, 1856, at the University of Alabama in Tuscaloosa, by Noble Leslie DeVotie and seven others. Levere Memorial Temple dedicated December 28, 1930, in Evanston, Illinois.
- Parent Resources page: Minerva's Shield is SAE's health and safety guide; zero-tolerance policy for behavior that breaks SAE's rules; Good Samaritan Policy (members can speak up without fear); Amnesty Policy (a chapter can raise issues, especially emergencies, without fear of retribution); "We do not believe in or support hazing of any kind."; contacts: Education Team education@sae.net, central office (847) 475-1856, hazing line (888) NOT-HAZE, incident report https://sae.guardianconduct.com/incident-reporting. Membership expectation: "financially current or on an approved payment plan."
- Phoenix Member Education page: every chapter follows the Phoenix Member Education Program (member onboarding and brother-to-brother lessons); bid to initiation is 96 hours; each chapter completes at least 18 lessons a year.
- Style: confident, direct, second person; photography of brothers; strong dark bands with white and gold.

Use these as content only where it fits a chapter site and always attribute national numbers to SAE ("Sigma Alpha Epsilon nationally") with "as of December 2026". Do not copy sae.net's layout or imagery; this is the chapter's own site.

## 4. New visual direction

**Palette (no cream anywhere).**
- `--bg #ffffff` (page), `--bg-alt #f4f2f7` (a cool, faintly violet grey for alternating sections), `--ink #16101c`, `--muted #5a5463` (check ≥4.5:1 on both backgrounds), `--line #e3dfe9`.
- `--purple-deep #1f1230` (dark bands, header-on-dark, footer, hero sky field), `--purple #5b3a86`, `--purple-ink #4a2f6e`.
- `--gold #f2b81b` (on dark only, and as button fill), `--gold-ink #7a5800` (gold text on white only).
- Remove `--paper`, `--paper-2` and every use of them, including inline styles and `.paper-2`.

**Type.** Keep Fraunces (display) + Public Sans (text) + Literata for Greek. Tighten the display scale a step so headlines don't wrap into three huge lines on desktop.

**One container, centered.** Every section's content lives in `.wrap` (max 76rem, centered, gutter padding). No element may break out of the container with `100vw` calc math except deliberate full-bleed backgrounds (section background color or a full-width photo band that spans edge to edge on both sides). Remove the `.split .media` negative-margin bleed: media sits inside the container.

**Grid.** Replace 12-column offset placements (`grid-column: 7 / span 6`, `8 / span 5` etc.) with a simple 2-column layout: `.cols { display:grid; gap: clamp(2rem, 4vw, 4rem); }` and at ≥900px `grid-template-columns: minmax(0, 5fr) minmax(0, 7fr)` (heading/intro left, content right) with `align-items: start`. A section's heading and its text must be visually adjacent. Delete inline `style="grid-column…"` from pages.

**Spacing scale.** One section rhythm: `--section: clamp(3.5rem, 2.5rem + 4vw, 6rem)`. Consecutive sections with the same background use a 1px `--line` rule between them instead of extra padding. Remove `padding-top: 6rem` on split bodies and other one-off margins; use a `.stack` gap system (`> * + * { margin-top: var(--flow, 1rem) }`).

**Asymmetry kept, but intentional.** Off-center compositions are fine inside the container (5/7 split, image left/right alternating). Nothing should look accidentally shoved to one side at 1280, 1440, 1920 or 2560px.

## 5. Home hero: ΣΑΕ behind the house

- Full-width dark band (`--purple-deep`), house cutout `assets/hero/lodge-cutout.webp` (1632×685, transparent sky) anchored to the bottom, spanning the full band width up to a max of ~1800px and centered.
- Behind the house (lower z-index), giant gold **ΣΑΕ** set in the display/Greek face, real Greek code points (Σ U+03A3, Α U+0391, Ε U+0395), centered horizontally, sized so the letters' bottom third disappears behind the roofline and trees. In the cutout, the roof and tree line sit at roughly 35–45% of the image height in the middle and right, and the big tree covers the left; the Σ should be the letter that is most clipped by the tree/roof. Size the letters relative to the image width (e.g. container-query units or a wrapper with `aspect-ratio: 1632/685` and letters sized in % / `cqw`) so the overlap stays right at every width.
- Letters are decorative: `aria-hidden="true"`. The real H1 sits above the house in the sky area or below the house on a dark strip: "At Purdue since 1893." or a sae.net-style line in the chapter's voice such as "The True Gentleman starts here. At Purdue since 1893." (use only one; keep it short). Lead line and the two CTAs (gold "Join SAE" data-cta, and the parents link) below.
- Mobile (360–430px): letters still behind the roofline (they scale with the image); H1, lead and CTAs stack below the image on the dark band, left-aligned, full-width primary button. No text over the photo.
- Motion: on load the house rises a few pixels and the letters fade/slide up behind it (≤700ms), disabled under `prefers-reduced-motion`.
- Remove the old stone photo hero and ghost "1893" from Home. The stone photo (`lodge-stone.jpg`) moves to the "Who we are" section as a large framed photo beside the text (it shows the carved Indiana Beta stone).
- The Recruitment page currently uses the cutout with "1893" behind it; change that page to a simpler dark masthead with the stone photo, so the ΣΑΕ-behind-the-house image belongs to Home.

## 6. Section-by-section notes

- **Header:** white background, 1px bottom line; logo + "ΣΑΕ Purdue"; nav right; gold Join button. Content aligned to the same container as the page.
- **Home order:** Hero → Who we are (stone photo + text + creed line) → numbers (chapter numbers with their terms; add a smaller "Sigma Alpha Epsilon nationally" row from sae.net with "as of December 2026") → Why join (cutout no longer here; use typographic numbered list in 2 columns) → philanthropy dark band → Lately (if any) → Around the Lodge → links.
- **Who we are / pull quote:** pull quote centered in the container, max ~44rem, left-aligned text, gold quote mark.
- **Parents:** add the sourced sae.net points: Good Samaritan Policy, Amnesty Policy, zero tolerance, Phoenix Member Education (96 hours bid to initiation, 18 lessons a year), and the national contacts (Education Team education@sae.net, central office (847) 475-1856). Attribute to SAE.
- **About/history:** add "Sigma Alpha Epsilon was founded on March 9, 1856, at the University of Alabama in Tuscaloosa, by Noble Leslie DeVotie and seven others." to the timeline if missing.
- Remove `.paper-2` cream alternation everywhere; alternate white and `--bg-alt`.
- Footer stays deep purple, aligned to the container.

## 7. Must still hold

- Every content rule in `docs/design.md` §2 and the build check (`npm run build` must pass; no [TODO]/coming soon/old-site notes on the live site).
- WCAG 2.1 AA: text ≥4.5:1 (large ≥3:1) on every background including dark bands; focus ring visible on every background (gold on dark, purple on light); 44px tap targets; reduced motion honored.
- Anti-slop list: no purple-blue gradients, glowing blobs, glassmorphism, "Welcome to" hero, emoji/icon-in-circle rows, three identical cards, everything centered, hover effects everywhere, parallax, filler copy.
- Check at 360, 390, 430, 768, 1280, 1440, 1920 and 2560px by reasoning about the CSS (no browser is available here): nothing off-center, no overlaps, no horizontal scroll.
- Update `docs/design.md` (visual direction, palette, sources from sae.net), `docs/qa-report.md` (new contrast table, findings) and `docs/handoff.md` (decisions) to match.
