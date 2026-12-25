// 4. The night city. Every video is a lit window; the other windows go out one by one while the friends walk home.
import { acak, awan, cl, cuci, f1, kabur, lapis, lg, rumput, sm, svg, tenang } from '../alat';
import { waktu } from '../langit';
import { berdiri, berjalan, campur, kedip, LANGKAH, muka, Tokoh } from '../tokoh';
import type { Adegan } from '../main';

const TINTA = '#1a1540', st = `stroke="${TINTA}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"`;
/** a row of houses; lit windows get the class lampu-kota */
function deret(seed: number, tinggi: number, dasar: number, c: [string, string], lampu: number, garis = false): string {
  const r = acak(seed), g = lg([[0, c[0]], [1, c[1]]]); let s = `<defs>${g[0]}</defs>`, x = -30;
  while (x < 1620) {
    const w = 74 + r() * 80, h = tinggi * (0.5 + 0.5 * r()), y = dasar - h, q = r(); s += `<path d="${q < 0.35 ? `M${f1(x)} ${dasar}V${f1(y)}L${f1(x + w / 2)} ${f1(y - 34)}L${f1(x + w)} ${f1(y)}V${dasar}Z` : q < 0.6 ? `M${f1(x)} ${dasar}V${f1(y)}H${f1(x + w * 0.3)}V${f1(y - 18)}H${f1(x + w * 0.62)}V${f1(y)}H${f1(x + w)}V${dasar}Z` : `M${f1(x)} ${dasar}V${f1(y)}H${f1(x + w)}V${dasar}Z`}" fill="${g[1]}" ${garis ? st + ' stroke-opacity=".55"' : ''}/>`;
    const n = Math.floor((w - 16) / 24); for (let j = 0; j < Math.floor(h / 40); j++) for (let i = 0; i < n; i++) { const X = f1(x + 12 + i * ((w - 14) / n)), Y = f1(y + 16 + j * 38), nyala = r() < lampu; s += `<rect x="${X}" y="${Y}" width="11" height="16" rx="1.5" fill="${nyala ? (r() < 0.75 ? '#ffd08f' : '#ffb0a8') : TINTA}" ${nyala ? 'class="lampu-kota"' : 'fill-opacity=".28"'}/>`; }
    x += w + (r() < 0.3 ? 8 : 0);
  }
  return s;
}
function atap(): string {
  const g = lg([[0, '#7b4662'], [1, '#55345c']]); let s = `<defs>${g[0]}</defs><path d="M700 40V-26H748V30" fill="#4a315c" ${st}/><path d="M694-26H754V-14H694Z" fill="#6a4166" ${st}/><path d="M-26 112L70 20H990L1086 112Z" fill="${g[1]}" ${st}/><g fill="none" stroke="${TINTA}" stroke-opacity=".32" stroke-width="2">`;
  for (let j = 0; j < 4; j++) { const y = 38 + j * 21; let d = `M${f1(52 - j * 22)} ${y}`; for (let x = 52 - j * 22; x < 1010 + j * 22; x += 26) d += 'q13 11 26 0'; s += `<path d="${d}"/>`; }
  s += `</g><path d="M-34 106H1094V118H-34Z" fill="#8d5470" ${st}/>`;
  // a cat on the ridge looks at the moon
  return s + `<g transform="translate(560 20)" fill="#2a2152"><path d="M-22 0Q-26-26-8-30Q-10-46 0-48L2-56L9-49Q20-48 20-36Q18-26 12-22Q20-10 16 0Z"/><path d="M-20-3Q-44-2-42-20" fill="none" stroke="#2a2152" stroke-width="6" stroke-linecap="round"/></g>`;
}
const pot = (x: number, w: string) => `<g transform="translate(${x} 0)"><path d="M0-26Q-19-40-15-58Q0-50 0-26Q2-60 11-66Q18-46 0-26Q14-46 25-42Q22-28 0-26Q-16-38-26-34Q-18-24 0-26Z" fill="#5f8a76" ${st} stroke-width="1.6"/><path d="M-13-28H13L10-2H-10Z" fill="${w}" ${st} stroke-width="2"/></g>`;

export const kota: Adegan = (el) => {
  const seni = el.querySelector<HTMLElement>('.seni')!, ged = el.querySelector<HTMLElement>('.gedung')!, J = lg([[0, '#4c3a70'], [1, '#33285c']]);
  seni.innerHTML = lapis(deret(12, 330, 560, ['#6a4f94', '#54428a'], 0.42), 1600, 560, { y: 130, p: 60 })
    + lapis(deret(29, 380, 620, ['#4a3a80', '#392f70'], 0.5, true), 1600, 620, { y: 200, p: 26 })
    + `<div class="lapis" style="left:0;right:0;top:calc(var(--u)*800);bottom:0;background:linear-gradient(#392f70,#2f2862)"></div>`
    + lapis(`<defs>${J[0]}</defs><path d="M0 60H1600V300H0Z" fill="${J[1]}"/><path d="M0 60H1600V76H0Z" fill="#7a5a86" ${st}/><g stroke="${TINTA}" stroke-opacity=".3" stroke-width="2">${Array.from({ length: 21 }, (_, i) => `<path d="M${i * 80} 78L${f1(i * 80 + (i * 80 - 800) * 0.35)} 300"/>`).join('')}<path d="M0 130H1600M0 200H1600"/></g>${cuci(1600, 260, 5, ['#c98aa0', '#1e1846'], 0.2, 9)}${rumput(60, 1600, () => 58, 6, ['#5f7a80', '#4a5f78'], 9, 22)}${[250, 800 - 330, 1130, 1420].map((x) => `${kabur(x, 150, 150, 34, '#ffce8a', 0.4)}`).join('')}`, 1600, 300, { b: 20 })
    + lapis([250, 470, 1130, 1420].map((x) => `${kabur(x + 34, 66, 90, 90, '#ffd08a', 0.6)}<path d="M${x} 330V40Q${x} 18 ${x + 34} 26" fill="none" stroke="${TINTA}" stroke-width="9" stroke-linecap="round"/><path d="M${x} 330V40Q${x} 18 ${x + 34} 26" fill="none" stroke="#6a4f80" stroke-width="5" stroke-linecap="round"/><path d="M${x + 16} 44Q${x + 34} 14 ${x + 52} 44Z" fill="#8d5470" ${st}/><circle cx="${x + 34}" cy="50" r="8" fill="#fff0c0"/>`).join(''), 1600, 340, { b: 150 })
    + lapis('<g id="kot-tokoh"></g>', 1600, 240, { b: 78, kelas: 'orang' })
    + lapis(awan(1600, 260, 44, '#d79aa9', '#e6b2b4'), 1600, 340, { b: -230, p: 10 });
  // details of the house front
  ged.insertAdjacentHTML('afterbegin', `<div class="atap" aria-hidden="true">${svg(1060, 110, atap())}</div><div class="bata" aria-hidden="true"><svg width="100%" height="100%"><defs><pattern id="bt" width="420" height="520" patternUnits="userSpaceOnUse"><g fill="none" stroke="#8a6aa8" stroke-opacity=".3" stroke-width="2"><path d="M22 60h34M40 72h30M330 190h36M350 202h26M60 330h30M44 342h36M300 440h34M318 452h30M200 120h20M214 270h26"/></g></pattern></defs><rect width="100%" height="100%" fill="url(#bt)"/></svg></div>`);
  const hias = (s: string, w: number, h: number, gaya: string) => `<span class="hias" style="width:${w}px;height:${h}px;${gaya}">${svg(w, h, s)}</span>`;
  const [j1, j2, j3] = Array.from(el.querySelectorAll('.jendela .kusen'));
  j1.insertAdjacentHTML('beforeend', '<span class="ambang"></span>' + hias(`<g transform="translate(0 78)">${pot(30, '#c8705c')}</g>`, 60, 80, 'right:-16px;bottom:-12px'));
  j2.insertAdjacentHTML('beforeend', '<span class="ambang"></span>' + hias(`<g transform="translate(34 60)"><path d="M-24 0Q-28-26-10-31L-12-46L-3-39H7L15-46L15-28Q26-16 22 0Z" fill="#b9a6c4" ${st} stroke-width="2"/><path d="M-6-27q3 3 6 0M5-27q3 3 6 0" fill="none" ${st} stroke-width="1.6"/><path d="M22-3Q38 0 36 16" fill="none" stroke="#8f7da6" stroke-width="7" stroke-linecap="round"/></g>`, 80, 84, 'left:0;bottom:-34px'));
  // the round attic window: the two friends look out, more small pictures behind them
  j3.innerHTML = `${svg(240, 240, `<path d="M0 0Q34 60 22 150Q18 200 0 236Z" fill="#c86d74" ${st}/><path d="M240 0Q206 60 218 150Q222 200 240 236Z" fill="#c86d74" ${st}/><path d="M40 62Q120 92 200 60" fill="none" ${st} stroke-width="1.6"/>${[[70, 74, -4], [120, 82, 2], [170, 74, 5]].map(([x, y, q]) => `<g transform="translate(${x} ${y}) rotate(${q})"><rect x="-19" y="0" width="38" height="28" rx="2" fill="#fff3dc" ${st} stroke-width="1.8"/><path d="M-6 7L8 14L-6 21Z" fill="#e0708f"/></g>`).join('')}<g id="kot-dua"></g>`, '', 'position:absolute;inset:0;overflow:hidden;border-radius:inherit')}<span class="ambang"></span>`;
  const dua = j3.querySelector('#kot-dua') as SVGGElement, A = new Tokoh(dua, { S: 142 }), B = new Tokoh(dua, { S: 122, kelas: 'kuning' }); for (const g of dua.children) g.classList.add('terang'); A.x = 94; A.y = 372; B.x = 160; B.y = 346; B.d = -1;
  const g = seni.querySelector('#kot-tokoh') as SVGGElement; g.innerHTML = `<g>${kabur(0, 226, 58, 9, '#15113a', 0.6)}</g><g>${kabur(0, 230, 50, 8, '#15113a', 0.6)}</g>`; const [ba, bb] = Array.from(g.children), W = new Tokoh(g, { S: 130 }), K = new Tokoh(g, { S: 111, kelas: 'kuning' }); W.y = 226; K.y = 230;
  const L = Array.from(seni.querySelectorAll('.lampu-kota')), r = acak(77), urut = L.map((e) => [r(), e] as const).sort((a, b) => a[0] - b[0]).map((q) => q[1]); let padam = -1, x = 700, ph = 0, v = 0;
  const jalan = g.closest('.lapis')!, tampak = (e: Element) => { const b = e.getBoundingClientRect(); return b.bottom > -40 && b.top < innerHeight + 40; }; let giliran = 0;
  return (t, dt) => {
    const n = Math.floor(cl((waktu - 2.35) / 1.25) * urut.length); if (n !== padam) { urut.forEach((e, i) => { if (i < n !== e.classList.contains('padam')) e.classList.toggle('padam', i < n); }); padam = n; }
    // the visitor's scrolling is their way home
    const tuju = 690 + 230 * cl((waktu - 2.95) / 0.75), lama = x; x += tenang ? tuju - x : cl((tuju - x) * 1.6, -62, 62) * dt; const d = x - lama; if (Math.abs(d) > 0.02) W.d = K.d = d > 0 ? 1 : -1; ph += Math.abs(d) / (LANGKAH * 1.3); v += (cl(Math.abs(d) / Math.max(dt, 0.001) / 22) - v) * (1 - Math.exp(-dt * 7));
    W.x = x; K.x = x + 70; ba.setAttribute('transform', `translate(${f1(x)} 0)`); bb.setAttribute('transform', `translate(${f1(x + 70)} 0)`);
    if (tampak(jalan)) { W.set(campur(berdiri(t, { muka: muka({ yaw: 0.3, buka: 1 - kedip(t), senyum: 0.7 }) }), berjalan(ph, t, { muka: muka({ yaw: 0.45, buka: 1 - kedip(t), senyum: 0.7 }) }), sm(v)));
    K.set(campur(berdiri(t + 1, { muka: muka({ yaw: 0.2, buka: 1 - kedip(t, 1.4), senyum: 0.8 }) }), berjalan(ph * (130 / 111) + 0.3, t, { muka: muka({ yaw: 0.2, buka: 1 - kedip(t, 1.4), senyum: 0.8 }) }), sm(v))); }
    if (!tampak(j3) || (giliran = (giliran + 1) % 2)) return;
    A.set(berdiri(t, { ht: 0.1, muka: muka({ yaw: 0.05, buka: 1 - kedip(t, 0.7), senyum: 0.9, merah: 0.9 }) })); B.set(berdiri(t + 2, { ht: 0.1, muka: muka({ yaw: 0.05, buka: 1 - kedip(t, 2.2), senyum: 0.9, merah: 0.9 }) }));
  };
};
