// The sky is one night long. "waktu" runs from 0 (dark room) to 5 (morning) with the scroll position.
import { acak, cl, f1, sm, svg } from './alat';

export let waktu = 0;
const L = [0, 1, 2, 3, 4, 5].map((i) => document.querySelector<HTMLElement>(`.langit .l${i}`)!);
const bintang = document.querySelector<HTMLElement>('.bintang')!, bulan = document.querySelector<HTMLElement>('.bulan')!;
let jangkar: number[] = [], tinggi = 1;

export function siapkanLangit() {
  const r = acak(5), g = ['', ''];
  for (let i = 0; i < 120; i++) { const s = 0.5 + 1.5 * r() ** 3; g[i % 2] += `<circle cx="${f1(r() * 1600)}" cy="${f1(r() ** 1.3 * 900)}" r="${f1(s)}" fill="${i % 5 ? '#eef0ff' : '#ffe9c4'}"/>`; }
  bintang.innerHTML = g.map((q, i) => `<svg class="kelip${i ? ' dua' : ''}" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${q}</svg>`).join('');
  bulan.innerHTML = svg(200, 200, `<defs><radialGradient id="bh"><stop stop-color="#fff1d0" stop-opacity=".6"/><stop offset=".45" stop-color="#d9d0ff" stop-opacity=".2"/><stop offset="1" stop-color="#d9d0ff" stop-opacity="0"/></radialGradient><radialGradient id="bm" cx=".4" cy=".35" r=".75"><stop stop-color="#fffaf0"/><stop offset="1" stop-color="#e6d3da"/></radialGradient></defs><circle cx="100" cy="100" r="100" fill="url(#bh)"/><circle cx="100" cy="100" r="36" fill="url(#bm)" stroke="#b9a6cf" stroke-width="1.4"/><g fill="#cbb6cc" fill-opacity=".45"><ellipse cx="88" cy="92" rx="9" ry="7"/><ellipse cx="112" cy="110" rx="11" ry="8"/><ellipse cx="108" cy="84" rx="5" ry="4"/></g>`);
}
export function ukur() {
  tinggi = innerHeight; const y0 = scrollY;
  jangkar = [...document.querySelectorAll('.adegan')].map((s) => { const b = s.getBoundingClientRect(); return b.top + y0 + b.height / 2; });
  const max = document.documentElement.scrollHeight - tinggi / 2;
  jangkar[0] = Math.min(jangkar[0], tinggi / 2); jangkar[5] = Math.min(jangkar[5], max - 4);
}
const LANGIT = [0, 0.75, 1.6, 2.7, 3.42, 4.6]; // when each sky is fully there
export function gerakkan() {
  const y = scrollY + tinggi / 2; let i = 0; while (i < 4 && y > jangkar[i + 1]) i++;
  waktu = cl(i + (y - jangkar[i]) / Math.max(1, jangkar[i + 1] - jangkar[i]), 0, 5);
  // each later sky fades in over the earlier one
  for (let k = 0; k < 6; k++) { const a = k ? sm((waktu - LANGIT[k - 1] - 0.1) / (LANGIT[k] - LANGIT[k - 1] - 0.1)) : 1, next = k < 5 ? sm((waktu - LANGIT[k] - 0.1) / (LANGIT[k + 1] - LANGIT[k] - 0.1)) : 0; L[k].style.opacity = String(a); L[k].style.visibility = a <= 0 || next >= 1 ? 'hidden' : 'visible'; }
  const b = 1 - sm((waktu - 2.4) / 1); bintang.style.opacity = String(b); bintang.style.visibility = b > 0 ? 'visible' : 'hidden';
  const m = cl((waktu - 0.6) / 1.1), a = sm((waktu - 0.5) / 0.3) * (1 - sm((waktu - 1.3) / 0.35));
  bulan.style.opacity = String(a); bulan.style.transform = `translate3d(${f1(-m * 40)}px,${f1(tinggi * (0.2 + 0.64 * m))}px,0)`;
}
