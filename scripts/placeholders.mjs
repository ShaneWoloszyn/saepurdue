// Lists every [TODO: ...] placeholder left in /content, by file, so you know what still needs filling in.
// Run with: npm run placeholders
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const found = [];
(function walk(dir) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (p.endsWith('.json') || p.endsWith('.md')) {
      readFileSync(p, 'utf8').split('\n').forEach((line, i) => {
        if (line.includes('"_help"')) return;
        for (const m of line.matchAll(/\[TODO[^\]]*\]/g)) found.push(`${p}:${i + 1}  ${m[0]}`);
      });
    }
  }
})('content');
console.log(found.length ? found.join('\n') : 'No placeholders left.');
console.log(`\n${found.length} placeholder(s). Sections with a placeholder stay hidden on the site until it is filled in.`);
