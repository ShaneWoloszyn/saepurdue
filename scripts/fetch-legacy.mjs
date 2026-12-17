// Copies the Lion's Tale issues and recruitment brochures from the old WordPress site into /public,
// so they keep working after the old site is switched off. Run on your own computer:
//   npm run fetch-legacy
// Then commit the new files in public/files/. Each file appears on the site automatically once it exists.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';

const lines = readFileSync('scripts/legacy-files.txt', 'utf8').split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#'));
let got = 0, skipped = 0, failed = 0;
for (const line of lines) {
  const [url, rel] = line.split(/\s+/);
  const dest = join('public', rel);
  if (existsSync(dest)) { skipped++; continue; }
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const buf = Buffer.from(await res.arrayBuffer());
    if (!buf.subarray(0, 5).toString().startsWith('%PDF')) throw new Error('not a PDF');
    mkdirSync(dirname(dest), { recursive: true });
    writeFileSync(dest, buf);
    got++;
    console.log(`saved  ${dest}`);
  } catch (e) {
    failed++;
    console.error(`FAILED ${url}: ${e.message}`);
  }
}
console.log(`\n${got} downloaded, ${skipped} already here, ${failed} failed.`);
if (failed) process.exitCode = 1;
