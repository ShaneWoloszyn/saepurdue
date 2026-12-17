// Builds the favicon, touch icon and app icons from assets/brand/shield.webp.
// Run once with `node scripts/make-icons.mjs` after changing the shield; the outputs are committed in /public.
import sharp from 'sharp';
import { writeFileSync } from 'node:fs';

const src = 'assets/brand/shield.webp';
const paper = { r: 246, g: 241, b: 231, alpha: 1 };

async function square(size, pad = 0.1, bg = paper) {
  const inner = Math.round(size * (1 - pad * 2));
  const shield = await sharp(src).resize(inner, inner, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
  return sharp({ create: { width: size, height: size, channels: 4, background: bg } })
    .composite([{ input: shield, gravity: 'center' }])
    .png()
    .toBuffer();
}

writeFileSync('public/apple-touch-icon.png', await square(180, 0.1));
writeFileSync('public/icon-192.png', await square(192, 0.12));
writeFileSync('public/icon-512.png', await square(512, 0.12));

// favicon.ico holding a single 32px PNG (supported by every current browser).
const png32 = await square(32, 0.03, { r: 0, g: 0, b: 0, alpha: 0 });
const header = Buffer.alloc(22);
header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(1, 4);
header.writeUInt8(32, 6); header.writeUInt8(32, 7); header.writeUInt8(0, 8); header.writeUInt8(0, 9);
header.writeUInt16LE(1, 10); header.writeUInt16LE(32, 12); header.writeUInt32LE(png32.length, 14); header.writeUInt32LE(22, 18);
writeFileSync('public/favicon.ico', Buffer.concat([header, png32]));

writeFileSync('public/site.webmanifest', JSON.stringify({
  name: 'SAE Purdue',
  short_name: 'SAE Purdue',
  icons: [
    { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
    { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
  ],
  theme_color: '#24152f',
  background_color: '#f6f1e7',
  display: 'browser',
}, null, 2) + '\n');
console.log('Icons written to /public');
