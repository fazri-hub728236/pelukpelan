// The 1200x630 preview image, taken from the hug scene. node alat/sampul.mjs <url>
import { chromium } from 'playwright-core'; import sharp from 'sharp';
const b = await chromium.launch({ channel: 'chrome' }), p = await b.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 2 });
await p.goto(process.argv[2]); await p.waitForTimeout(800);
await p.evaluate(() => scrollTo(0, document.querySelector('#peluk').offsetTop + 128)); await p.waitForTimeout(1200);
await p.addStyleTag({ content: '#suara,#peluk .isi,.bulan,#partikel,#peluk .lapis:has(.gantung),#peluk .lapis:nth-last-child(3){display:none!important}#peluk .orang,#peluk .pijar{translate:215px 0}.sp{position:fixed;left:84px;top:120px;z-index:9;color:#fff6ea;font:700 84px/1 Quicksand}.sp small{display:block;margin-top:22px;font:400 31px/1.35 Atkinson;width:430px}' });
await p.evaluate(() => { const s = document.createElement('div'); s.className = 'sp'; s.innerHTML = 'Peluk Pelan<small>Pelukan pelan buat hati yang lagi capek.</small>'; document.body.append(s); document.querySelector('#hati').dispatchEvent(new MouseEvent('click', { detail: 0 })); });
await p.waitForTimeout(9500); const q = await p.screenshot(); await b.close();
await sharp(q).resize(1200, 630).jpeg({ quality: 84, mozjpeg: true }).toFile('public/sampul.jpg');
