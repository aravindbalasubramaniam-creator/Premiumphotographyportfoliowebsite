// Generates neutral grey placeholder photos so the layout can be reviewed
// before real sessions exist. Safe to delete once real images are in.
// Usage: node scripts/make-placeholders.mjs
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';

const tones = ['#8f8f8c', '#a9a9a6', '#767674', '#bdbdba', '#636361', '#9c9c99'];

async function placeholder(file, w, h, label, tone) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
    <rect width="100%" height="100%" fill="${tone}"/>
    <rect x="${Math.round(w * 0.04)}" y="${h - Math.round(h * 0.04) - 64}" width="${label.length * 22 + 40}" height="64" fill="#f3f3f1"/>
    <text x="${Math.round(w * 0.04) + 20}" y="${h - Math.round(h * 0.04) - 20}" font-family="sans-serif" font-size="32" letter-spacing="2" fill="#111110">${label.toUpperCase()}</text>
  </svg>`;
  await mkdir(path.dirname(file), { recursive: true });
  await sharp(Buffer.from(svg)).jpeg({ quality: 80 }).toFile(file);
}

const sessions = [
  { slug: 'placeholder-one', count: 12 },
  { slug: 'placeholder-two', count: 15 },
  { slug: 'placeholder-three', count: 8 },
  { slug: 'placeholder-four', count: 10 },
];

for (const [si, s] of sessions.entries()) {
  for (let i = 1; i <= s.count; i++) {
    const n = String(i).padStart(2, '0');
    // Mix of landscape (3:2) and portrait (4:5) frames, like a real shoot.
    const landscape = i % 3 === 1;
    const [w, h] = landscape ? [2400, 1600] : [1600, 2000];
    await placeholder(`src/content/sessions/${s.slug}/${n}.jpg`, w, h, `Image ${n} placeholder`, tones[(i + si) % tones.length]);
  }
}
await placeholder('src/assets/hero.jpg', 2400, 1600, 'Hero image placeholder', '#6b6b69');
await placeholder('src/assets/about.jpg', 1600, 2000, 'Portrait of Aravind placeholder', '#8f8f8c');
console.log('Placeholders written');
