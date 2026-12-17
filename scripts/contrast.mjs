// Prints the WCAG contrast ratio of every text/background pair the site uses, reading the
// colour tokens straight from src/styles/global.css. Run: node scripts/contrast.mjs
// Exits with an error if any pair falls below its minimum.
import { readFileSync } from 'node:fs';

const css = readFileSync('src/styles/global.css', 'utf8');
const tokens = Object.fromEntries([...css.matchAll(/--([\w-]+):\s*(#[0-9a-f]{6})\b/gi)].map((m) => [m[1], m[2].toLowerCase()]));
const extra = { field: '#8f8696' }; // form field border, set inline in .field rules

const hex = (name) => tokens[name] ?? extra[name] ?? (() => { throw new Error(`No colour token --${name}`); })();
const lum = (h) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

// [what, text token, background token, minimum]. 4.5 = normal text, 3 = large text or non-text (focus rings, borders).
const pairs = [
  ['Body text on white', 'ink', 'bg', 4.5],
  ['Body text on violet-grey sections', 'ink', 'bg-alt', 4.5],
  ['Muted text on white', 'muted', 'bg', 4.5],
  ['Muted text on violet-grey', 'muted', 'bg-alt', 4.5],
  ['Gold-ink eyebrows and labels on white', 'gold-ink', 'bg', 4.5],
  ['Gold-ink eyebrows and labels on violet-grey', 'gold-ink', 'bg-alt', 4.5],
  ['Purple-ink links, ledger dates, national figures on white', 'purple-ink', 'bg', 4.5],
  ['Purple-ink on violet-grey', 'purple-ink', 'bg-alt', 4.5],
  ['Purple timeline years and list numbers (24px+) on white', 'purple', 'bg', 3],
  ['Purple timeline years and list numbers on violet-grey', 'purple', 'bg-alt', 3],
  ['White on purple (button, Instagram tile, issue tile, monogram)', 'white', 'purple', 4.5],
  ['White on purple-ink (hover)', 'white', 'purple-ink', 4.5],
  ['Ink on gold (Join button, rush banner)', 'ink', 'gold', 4.5],
  ['Ink on gold hover', 'ink', 'gold-hover', 4.5],
  ['Light text on deep purple (hero, bands, footer, menu)', 'on-dark', 'purple-deep', 4.5],
  ['Muted light text on deep purple', 'on-dark-muted', 'purple-deep', 4.5],
  ['Gold on deep purple (eyebrows, figures, ledger dates)', 'gold', 'purple-deep', 4.5],
  ['Deep purple on light (outline button hover on dark)', 'purple-deep', 'on-dark', 4.5],
  ['White on ink (skip link, jump-link hover)', 'white', 'ink', 4.5],
  ['Gold eyebrow on the purple Lion\'s Tale tile', 'gold', 'purple', 4.5],
  ['Focus ring, purple on white (non-text)', 'purple', 'bg', 3],
  ['Focus ring, purple on violet-grey (non-text)', 'purple', 'bg-alt', 3],
  ['Focus ring, gold on deep purple (non-text)', 'gold', 'purple-deep', 3],
  ['Form field border on white (non-text)', 'field', 'bg', 3],
  ['Hero ΣΑΕ letters, gold on deep purple (decorative, aria-hidden)', 'gold', 'purple-deep', 3],
];

let failed = 0;
console.log('| Text / background | Colours | Ratio | Needs | Result |\n|---|---|---|---|---|');
for (const [what, fg, bg, min] of pairs) {
  const r = ratio(hex(fg), hex(bg));
  if (r < min) failed++;
  console.log(`| ${what} | ${hex(fg)} on ${hex(bg)} | ${r.toFixed(2)} | ${min} | ${r >= min ? 'Pass' : 'FAIL'} |`);
}
if (failed) { console.error(`${failed} pair(s) below the minimum`); process.exit(1); }
