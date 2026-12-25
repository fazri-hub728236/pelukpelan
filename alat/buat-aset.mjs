// Thumbnails, paper grain and icons. Usage: node alat/buat-aset.mjs <folder with th-<id>.jpg>
import sharp from 'sharp'; import fs from 'node:fs';
const d = process.argv[2];
if (d) for (const [id, n] of [['vKvvd-20xbw', 'rumah'], ['h7FoW8gqoQg', 'semuanya']]) await sharp(`${d}/th-${id}.jpg`).resize(640, 360).webp({ quality: 74 }).toFile(`src/aset/video-${n}.webp`);
// grain: fine noise plus short paper fibres, dark and light, seamless
const N = 220, px = Buffer.alloc(N * N * 4); let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
for (let i = 0; i < N * N; i++) { const v = r() + r() - 1, c = v > 0 ? 255 : 30; px.set([c, c * 0.97, c * 0.93, Math.min(255, Math.abs(v) ** 1.5 * 46)], i * 4); }
for (let k = 0; k < 260; k++) { let x = r() * N, y = r() * N, a = r() * 6.28; const c = k % 2 ? 255 : 40; for (let j = 0; j < 14; j++) { x += Math.cos(a); y += Math.sin(a); a += (r() - 0.5) * 0.3; const i = (((y + N) | 0) % N) * N + (((x + N) | 0) % N); px.set([c, c, c, 22], i * 4); } }
await sharp(px, { raw: { width: N, height: N, channels: 4 } }).webp({ quality: 50, alphaQuality: 60 }).toFile('src/aset/serat.webp');
const H = 'M0 34C-11 25-36 6-36-13C-36-27-26-35-17-35C-9-35-3-31 0-24C3-31 9-35 17-35C26-35 36-27 36-13C36 6 11 25 0 34Z';
const ikon = (kotak) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-50 -50 100 100"><defs><linearGradient id="a" x2="0" y2="1"><stop stop-color="#ffb0c8"/><stop offset="1" stop-color="#f4568a"/></linearGradient><radialGradient id="b"><stop stop-color="#ff7aa2" stop-opacity=".7"/><stop offset="1" stop-color="#ff7aa2" stop-opacity="0"/></radialGradient></defs>${kotak ? '<rect x="-50" y="-50" width="100" height="100" fill="#141a45"/><circle r="50" fill="url(#b)"/>' : ''}<g transform="scale(${kotak ? 0.8 : 1.3})"><path d="${H}" fill="url(#a)"/><ellipse cx="-17" cy="-15" rx="7" ry="4.6" transform="rotate(-34 -17 -15)" fill="#fff" fill-opacity=".6"/></g></svg>`;
fs.writeFileSync('public/favicon.svg', ikon(false));
await sharp(Buffer.from(ikon(false)), { density: 200 }).resize(48, 48).png().toFile('public/favicon-48.png');
await sharp(Buffer.from(ikon(true)), { density: 200 }).resize(180, 180).png({ palette: true }).toFile('public/ikon-180.png');
