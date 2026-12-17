// Removes the leftover sky-blue fringe from the Home hero cutout.
// Run once with `node scripts/defringe.mjs` after replacing assets/hero/lodge-cutout.webp;
// it writes assets/hero/lodge-cutout-clean.webp (the original is kept) and prints before/after counts.
//
// What it does, in the sky part of the photo only (rows above y = 300, outside the white
// dormer of the house, whose shaded trim is bluish too):
//  1. Every pixel where blue dominates (b > r + 25, b > g, b > 150) is sky that the cut missed
//     (tree edges and holes in the canopy): it becomes transparent.
//  2. Within 2 px of the (new) transparent area, any remaining blue cast is neutralised
//     (b is capped at max(r, g)), so half-transparent edge pixels stop glowing blue.
//  3. The alpha there is eroded by 1 px, which trims the last one-pixel halo.
import sharp from 'sharp';

const src = process.argv[2] ?? 'assets/hero/lodge-cutout.webp';
const out = process.argv[3] ?? 'assets/hero/lodge-cutout-clean.webp';

const SKY_ROWS = 300; // the sky never reaches below this row (roofline is at 235–305)
const house = { x0: 860, x1: 1120, y0: 240 }; // the white dormer and its roof
const EDGE = 2;

const { data, info } = await sharp(src).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const { width: W, height: H } = info;
const px = (x, y) => (y * W + x) * 4;
const inSky = (x, y) => y < SKY_ROWS && !(y >= house.y0 && x >= house.x0 && x < house.x1);
const isBlue = (i) => data[i + 2] > data[i] + 25 && data[i + 2] > data[i + 1] && data[i + 2] > 150;

function countBlue() {
  let all = 0, sky = 0;
  for (let y = 0; y < SKY_ROWS; y++) for (let x = 0; x < W; x++) {
    const i = px(x, y);
    if (data[i + 3] >= 128 && isBlue(i)) { all++; if (inSky(x, y)) sky++; }
  }
  return `${all} (${sky} outside the dormer)`;
}

const before = countBlue();

// 1. Blue-dominant sky pixels become transparent.
for (let y = 0; y < SKY_ROWS; y++) for (let x = 0; x < W; x++) {
  const i = px(x, y);
  if (data[i + 3] > 0 && inSky(x, y) && isBlue(i)) data[i + 3] = 0;
}

// Distance (in px, chessboard) to the nearest mostly transparent pixel, up to EDGE.
const transparent = new Uint8Array(W * H);
for (let p = 0; p < W * H; p++) transparent[p] = data[p * 4 + 3] < 128 ? 1 : 0;
function nearTransparent(x, y, r) {
  for (let dy = -r; dy <= r; dy++) {
    const yy = y + dy;
    if (yy < 0 || yy >= H) continue;
    for (let dx = -r; dx <= r; dx++) {
      const xx = x + dx;
      if (xx >= 0 && xx < W && transparent[yy * W + xx]) return true;
    }
  }
  return false;
}

// 2 and 3. Neutralise blue and erode alpha by 1 px along the sky edge.
const alpha = new Uint8Array(W * H);
for (let p = 0; p < W * H; p++) alpha[p] = data[p * 4 + 3];
for (let y = 0; y < SKY_ROWS + EDGE; y++) for (let x = 0; x < W; x++) {
  if (!inSky(x, Math.min(y, SKY_ROWS - 1)) || data[px(x, y) + 3] === 0) continue;
  if (!nearTransparent(x, y, EDGE)) continue;
  const i = px(x, y);
  const cap = Math.max(data[i], data[i + 1]);
  if (data[i + 2] > cap) data[i + 2] = cap;
  let m = 255;
  for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
    const xx = x + dx, yy = y + dy;
    if (xx >= 0 && xx < W && yy >= 0 && yy < H) m = Math.min(m, alpha[yy * W + xx]);
  }
  data[i + 3] = m;
}

const after = countBlue();
await sharp(data, { raw: { width: W, height: H, channels: 4 } }).webp({ quality: 88, alphaQuality: 100, effort: 6 }).toFile(out);
console.log(`${out}: ${W}×${H}. Blue-dominant opaque pixels in the top ${SKY_ROWS} rows: ${before} before, ${after} after.`);
