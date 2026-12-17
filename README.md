# saepurdue.com

The website of Indiana Beta of Sigma Alpha Epsilon at Purdue. A static site built with [Astro](https://astro.build). Every word on it lives in plain JSON files in `/content`; every photo lives in `/assets`.

- Design decisions and the full inventory of the old site: [`docs/design.md`](docs/design.md)
- What still needs filling in, and how to set up forms, Instagram and hosting: [`docs/handoff.md`](docs/handoff.md)
- Test results: [`docs/qa-report.md`](docs/qa-report.md)

## Run it on your computer

You need [Node.js](https://nodejs.org) 22 or newer.

```bash
npm install
npm run dev        # preview at http://localhost:4321, updates as you edit
npm run build      # builds the finished site into /dist and checks it
npm run preview    # serves the built site from /dist
npm run contrast   # prints the colour contrast of every text/background pair (after changing colours)
```

`npm run build` fails on purpose if the finished site contains a `[TODO]` placeholder, the words "coming soon" or "lorem ipsum", a link to the old WordPress site, a missing image description, or a link to a page or file that doesn't exist.

## Edit content

Open the file in `/content`, change the text, save. Each file starts with a `_help` line explaining it.

| To change… | Edit |
|---|---|
| Rush button, rush banner, rush dates | `content/config/season.json` |
| Forms (rush sign-up, recommendation, alumni update, newsletter, mentorship) | `content/config/forms.json` |
| Instagram feed | `content/config/instagram.json` |
| Members links (dues, bylaws, minutes…) | `content/config/members.json` |
| Address, emails, social links | `content/config/site.json` |
| Executive board | `content/officers.json` (set `"visible": true` once the board is filled in) |
| Recruitment and Parents contacts | `content/contacts.json` |
| Brother composite (names and majors only) | `content/brothers.json` |
| Events (rush, philanthropy, alumni, parents) | `content/events.json` — past events disappear by themselves |
| News on Home and Chapter Life | `content/news.json` |
| Photos for the gallery and Instagram fallback | put the file in `assets/photos/`, then list it in `content/gallery.json` |
| Headline numbers | `content/stats.json`, `content/philanthropy.json` |
| Honors lists, awards, past officers, donors | `honors.json`, `awards.json`, `past-officers.json`, `donors.json` |
| The Lion's Tale | put the PDF in `public/files/lions-tale/`, add a line at the top of `content/lions-tale.json` |

**Placeholders.** Anything written as `[TODO: …]` counts as missing and is never shown. A section whose content is a placeholder stays hidden until you fill it in. To list every placeholder left:

```bash
npm run placeholders
```

**Photos.** Before adding a photo, check it against SAE's rules: no alcohol anywhere in frame (cups and cans included), nothing that looks like hazing, no ritual items, no party photos, and the letters and coat of arms used unaltered. Give every photo an `alt` line that says what's in it.

**Dates** are written `YYYY-MM-DD` and read in Indiana time.

## Each semester

1. **Rush:** in `season.json`, set the two `ctas` windows, a `rushBanners` line, and `rushDates` (term, end date and one line per event). The button and banner switch on and off by themselves on those dates.
2. **Officers:** move the outgoing board into `past-officers.json` (newest at the top), then fill in `officers.json` with the new board, its `term`, majors, short bios and photos (`assets/officers/…`).
3. **Contacts:** update `contacts.json`, especially the Recruitment Chairman and Health and Safety Director.
4. **Numbers:** update `stats.json` (brothers this semester, chapter GPA with its term) and the philanthropy total in `philanthropy.json`. Every number shows the semester it's from, so never delete the term.
5. **Honors:** add the new Dean's List, Semester Honors and scholarship winners at the top of each list in `honors.json`.
6. **Brothers:** replace `brothers.json` with the current roster and its term.
7. **Lion's Tale:** add the new issue's PDF and its line.
8. **Photos:** add new photos from the semester (see the rules above).
9. Run `npm run placeholders` and `npm run build`, then push. The site redeploys on its own.

## Deploy

The site is set up for **Netlify** (free plan). Settings live in `netlify.toml`; old-site redirects in `public/_redirects`; security headers in `public/_headers`.

1. In Netlify: **Add new site → Import an existing project → GitHub →** pick this repository. Netlify reads the build settings from `netlify.toml`.
2. **Domain:** Site configuration → Domain management → add `saepurdue.com`, then point the domain's DNS at Netlify as it instructs (or move the domain's nameservers to Netlify). HTTPS turns on by itself.
3. **Daily rebuild (recommended):** so the rush button and banner switch on their start dates without a push, create a build hook in Netlify (Site configuration → Build & deploy → Build hooks), and save its URL as a repository secret named `NETLIFY_BUILD_HOOK` (GitHub → Settings → Secrets and variables → Actions). `.github/workflows/daily-rebuild.yml` then rebuilds every morning.

**Cloudflare Pages works too:** build command `npm run build`, output folder `dist`, environment variable `NODE_VERSION=22`. `_redirects` and `_headers` work the same. Netlify Forms (`"provider": "netlify"`) only work on Netlify; use Tally, Google Forms or Formspree on Cloudflare.

## Before the old site is switched off

The Lion's Tale issues and the recruitment brochures still live on the old WordPress host. On your own computer, run:

```bash
npm run fetch-legacy
```

It copies them into `public/files/`. Commit those files and push. Each one appears on the site as soon as it's there.

## Project layout

```
assets/            photos, the house cutout and the shield (processed into responsive images at build)
content/           all text and settings, as JSON
public/            files served as-is: PDFs, icons, redirects, robots.txt
src/pages/         one file per page
src/components/    header, footer, forms, Instagram feed, gallery
src/styles/        global.css: colours, type, layout
scripts/           build check, placeholder list, contrast check, legacy download, icon generator
docs/              design doc, QA report, handoff
```
