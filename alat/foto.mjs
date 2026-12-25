// Screenshots for checking. node alat/foto.mjs <url> <outdir> <WxH> <step,step,...>
import { chromium } from 'playwright-core';
const [, , url, out, uk, langkah] = process.argv, [w, h] = uk.split('x').map(Number);
const b = await chromium.launch({ channel: 'chrome' }), hp = w < 700;
const c = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: hp ? 2 : 1, isMobile: hp, hasTouch: hp, reducedMotion: process.env.TENANG ? 'reduce' : 'no-preference' }), p = await c.newPage(); p.setDefaultTimeout(5000);
p.on('console', (m) => ['error', 'warning'].includes(m.type()) && console.log(m.type(), m.text())); p.on('pageerror', (e) => console.log('ERR', e.message));
await p.goto(url, { waitUntil: 'load' }); await p.waitForTimeout(900);
const ke = async (s, a = 0) => { await p.evaluate(([s, a]) => { const e = document.querySelector(s).getBoundingClientRect(); scrollTo(0, scrollY + e.top + a * innerHeight); }, [s, a]); await p.waitForTimeout(900); }, foto = (n) => p.screenshot({ path: `${out}/${uk}-${n}.png` });
const L = {
  gelap: async () => foto('1a-gelap'),
  lampu: async () => { await p.click('#lampu'); await p.waitForTimeout(3500); await foto('1b-lampu'); },
  peluk: async () => { await ke('#peluk'); await foto('2a-tunggu'); const q = await p.locator('#hati').boundingBox(), x = q.x + q.width / 2, y = q.y + q.height / 2; await p.mouse.move(x, y); await p.mouse.down(); await p.waitForTimeout(1200); await foto('2b-tahan'); await p.waitForTimeout(1600); await p.mouse.up(); await p.waitForTimeout(3500); await foto('2c-peluk'); },
  lepas: async () => { await ke('#lepas'); await foto('3a-tulis'); await p.fill('#pikiran', 'Kenapa aku diam saja waktu itu? Harusnya aku bilang yang sebenarnya, tapi mungkin memang belum waktunya.'); await p.click('#lepaskan'); for (const [n, ms] of [['3b-lipat', 1500], ['3c-lipat', 1100], ['3d-lipat', 1100], ['3e-burung', 1300], ['3f-terbang', 1500], ['3g-sudah', 4500]]) { await p.waitForTimeout(ms); await foto(n); } },
  video: async () => { await ke('#video'); await foto('4a'); await ke('#video', 0.75); await foto('4b'); await ke('#cerita', -0.9); await foto('4c'); },
  cerita: async () => { await ke('#cerita'); await p.waitForTimeout(3000); await foto('5a'); await ke('#cerita', 0.4); await foto('5b'); },
  pagi: async () => { await ke('#pagi', -0.3); await foto('6a'); await p.evaluate(() => scrollTo(0, 1e6)); await p.waitForTimeout(3000); await foto('6b'); },
};
for (const s of langkah.split(',')) await L[s]();
console.log('lebar', await p.evaluate(() => [document.documentElement.scrollWidth, innerWidth]));
await b.close();
