// Runs after `astro build`. Fails the build if the finished site breaks the content rules:
// no [TODO] placeholders, "coming soon", lorem ipsum, links to the old WordPress site,
// or internal links/files that don't exist.
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';

const dist = 'dist';
const banned = [
  [/\[TODO/i, 'placeholder [TODO]'],
  [/coming soon/i, '"coming soon"'],
  [/lorem ipsum/i, 'lorem ipsum'],
  [/under construction/i, '"under construction"'],
  [/wp-content/i, 'link to the old WordPress uploads'],
  [/wpengine/i, 'link to the old WordPress host'],
  [/password/i, 'the word "password"'],
  [/old site|old website|site was rebuilt|migrat/i, 'a note about the old site or the migration'],
];
const files = [];
(function walk(dir) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (p.endsWith('.html')) files.push(p);
  }
})(dist);

const problems = [];
for (const file of files) {
  const html = readFileSync(file, 'utf8');
  const text = html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '');
  for (const [re, what] of banned) if (re.test(text)) problems.push(`${file}: contains ${what}`);
  // SAE has no pledging: the word may only appear in statements that say so.
  const pledgeFree = text.replace(/\b(no pledging|no pledge period|doesn(?:'|’|&#39;|&#x27;)t have pledging)\b/gi, '');
  if (/pledg/i.test(pledgeFree)) problems.push(`${file}: uses "pledge" outside a no-pledging statement`);
  for (const m of html.matchAll(/\s(?:href|src)="(\/[^"#?]*)(?:[#?][^"]*)?"/g)) {
    const path = decodeURIComponent(m[1]);
    const target = join(dist, path);
    const ok = existsSync(target) && (statSync(target).isFile() || existsSync(join(target, 'index.html')));
    if (!ok) problems.push(`${file}: broken internal link ${m[1]}`);
  }
  if (!/<html lang="en">/.test(html)) problems.push(`${file}: missing lang`);
  if ((html.match(/<h1[\s>]/g) || []).length !== 1) problems.push(`${file}: should have exactly one <h1>`);
  for (const m of html.matchAll(/<img\b[^>]*>/g)) if (!/\balt(=|\s|>)/.test(m[0])) problems.push(`${file}: image without alt`);
}

if (problems.length) {
  console.error(`\nSite check failed (${problems.length}):\n` + [...new Set(problems)].map((p) => `  - ${p}`).join('\n'));
  process.exit(1);
}
console.log(`Site check passed: ${files.length} pages, no placeholders, no broken internal links.`);
