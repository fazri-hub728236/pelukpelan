// 1. A dark room, rain on the window, a sleeping cat, a small lamp. A tap turns the light on.
import { acak, cuci, f1, kabur, lapis, lerp, lg, rg, sm, svg, tenang } from '../alat';
import { cahayaNaik, keadaan } from '../partikel';
import { klik } from '../suara';
import { duduk, kedip, muka, Tokoh } from '../tokoh';
import type { Adegan } from '../main';

interface Warna { d: string[]; l: string[]; g: string; k: string[]; t: string[]; kain: string[]; rug: string[]; cuci: [string, string]; hijau: string[]; kertas: string }
const DINGIN: Warna = { d: ['#12163f', '#23265f', '#322f72'], l: ['#2b2a66', '#17184a'], g: '#0f1036', k: ['#3d3873', '#2a2859'], t: ['#4a4386', '#33306a'], kain: ['#4b478d', '#37356f'], rug: ['#4c3f82', '#37306b'], cuci: ['#5a55a8', '#0b0e33'], hijau: ['#35557a', '#26406a'], kertas: '#7f7cb8' };
const HANGAT: Warna = { d: ['#4a2347', '#85434f', '#a85c55'], l: ['#94504a', '#4f2743'], g: '#3d1a35', k: ['#a8634f', '#7a3f48'], t: ['#c06a62', '#8f4a57'], kain: ['#d98872', '#b0615f'], rug: ['#e09a78', '#b5665f'], cuci: ['#e08f6a', '#3f1a3c'], hijau: ['#7c9a74', '#567a66'], kertas: '#ffe3bd' };

/** how far wall and floor go on outside the picture, in units: to both sides, above, below */
interface Luas { s: number; a: number; b: number }

function latar(W: Warna, X: Luas): string {
  const G = lg([[0, W.d[0]], [0.42, W.d[1]], [1, W.d[2]]]), L = lg([[0, W.l[0]], [1, W.l[1]]]), K = lg([[0, W.k[0]], [1, W.k[1]]]), T = lg([[0, W.t[0]], [1, W.t[1]]], 1, 0), B = lg([[0, W.kain[0]], [1, W.kain[1]]]), st = `stroke="${W.g}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"`;
  const x0 = -X.s, x1 = 1600 + X.s, y1 = 900 + X.b, lebar = x1 - x0;
  let s = `<defs>${G[0]}${L[0]}${K[0]}${T[0]}${B[0]}</defs>${X.a ? `<rect x="${x0}" y="${-X.a}" width="${lebar}" height="${X.a + 1}" fill="${W.d[0]}"/>` : ''}<rect x="${x0}" width="${lebar}" height="720" fill="${G[1]}"/>${cuci(1600, 700, 3, W.cuci, 0.2, 14)}`;
  // floor with boards
  s += `${X.b ? `<rect x="${x0}" y="899" width="${lebar}" height="${X.b + 1}" fill="${W.l[1]}"/>` : ''}<rect x="${x0}" y="700" width="${lebar}" height="200" fill="${L[1]}"/><g stroke="${W.g}" stroke-opacity=".38" stroke-width="2" fill="none">`;
  const n = X.s ? Math.ceil((800 + X.s) / 74) : 9; for (let i = -n; i <= n; i++) { const t = Math.min(y1 - 702, i ? (800 + X.s - 74 * Math.abs(i)) / (0.384 * Math.abs(i)) : y1); if (t > 0) s += `<path d="M${800 + i * 74} 702L${f1(800 + i * (74 + 0.384 * t))} ${f1(702 + t)}"/>`; }
  s += `<path d="M${x0} 748H${x1}M${x0} 812H${x1}${X.b ? `M${x0} 896H${x1}` : ''}" stroke-opacity=".2"/></g>`;
  s += `<rect x="${x0}" y="686" width="${lebar}" height="16" fill="${W.k[0]}" stroke-opacity=".6" ${st}/>`;
  // bed on the left
  s += `<path d="M96 720V470Q100 448 124 450L150 452V720Z" fill="${K[1]}" ${st}/><path d="M130 640Q300 612 540 640V730H130Z" fill="${B[1]}" ${st}/><path d="M160 640Q150 590 210 586Q300 578 318 596Q334 640 300 646Q220 656 160 640Z" fill="${W.kertas}" fill-opacity=".85" ${st}/><path d="M300 646Q420 600 548 636Q566 700 556 748Q470 730 420 748Q350 726 296 744Q280 690 300 646Z" fill="${W.rug[0]}" ${st}/><path d="M360 640Q350 690 366 734M450 626Q452 690 440 738M510 630Q520 690 512 738" fill="none" stroke-opacity=".35" ${st}/><path d="M130 730V790M546 748V790" stroke-width="12" ${st}/>`;
  // pictures on a string
  s += `<path d="M150 250Q340 330 560 236" fill="none" stroke-opacity=".8" ${st}/>`;
  [[210, 272, -5], [300, 288, 3], [392, 286, -2], [484, 264, 6]].forEach(([x, y, r], i) => { s += `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-32" y="0" width="64" height="74" rx="3" fill="${W.kertas}" ${st}/><rect x="-25" y="7" width="50" height="46" fill="${W.t[i % 2]}"/>${i % 2 ? `<path d="M-14 46V34L0 22L14 34V46Z" fill="${W.kertas}"/>` : `<circle cx="-7" cy="34" r="8" fill="${W.kertas}"/><circle cx="8" cy="37" r="7" fill="${W.kain[0]}"/>`}<rect x="-4" y="-7" width="8" height="13" rx="2" fill="${W.k[0]}" stroke-width="1.6" ${st}/></g>`; });
  // shelf, books, plant and clock on the right
  s += `<rect x="1120" y="452" width="300" height="14" rx="3" fill="${K[1]}" ${st}/><rect x="1120" y="590" width="300" height="14" rx="3" fill="${K[1]}" ${st}/><path d="M1126 452V720M1414 452V720" stroke-width="9" stroke="${W.k[1]}" ${st}/>`;
  const r = acak(4); let x = 1142; for (let i = 0; i < 9; i++) { const w = 15 + r() * 12, h = 70 + r() * 34; s += `<rect x="${f1(x)}" y="${f1(590 - h)}" width="${f1(w)}" height="${f1(h)}" rx="2" fill="${[W.kain[0], W.t[0], W.rug[0], W.hijau[0], W.k[0]][i % 5]}" stroke-width="1.8" ${st}/>`; x += w + 1.5; }
  s += `<path d="M1340 588L1330 540H1396L1386 588Z" fill="${W.kain[1]}" ${st}/>`; for (const [a, b, c, d] of [[1362, 542, 1318, 480], [1363, 542, 1344, 452], [1364, 542, 1378, 446], [1365, 542, 1412, 478], [1366, 542, 1424, 512], [1361, 542, 1304, 512]]) s += `<path d="M${a} ${b}Q${(a + c) / 2 - 13} ${(b + d) / 2} ${c} ${d}Q${(a + c) / 2 + 13} ${(b + d) / 2 + 6} ${a} ${b}Z" fill="${W.hijau[0]}" stroke-width="1.8" ${st}/>`;
  s += `<path d="M1150 720V640Q1210 618 1290 640V720Z" fill="${B[1]}" ${st}/><circle cx="1270" cy="330" r="56" fill="${W.kertas}" stroke-width="6" stroke="${W.k[0]}" ${st}/><path d="M1270 330V292M1270 330L1294 342" stroke-width="4" ${st}/><g stroke="${W.g}" stroke-width="3">`; for (let i = 0; i < 12; i++) { const a = (i * Math.PI) / 6; s += `<path d="M${f1(1270 + 44 * Math.cos(a))} ${f1(330 + 44 * Math.sin(a))}L${f1(1270 + 49 * Math.cos(a))} ${f1(330 + 49 * Math.sin(a))}"/>`; } s += '</g>';
  // curtains and rod
  s += `<path d="M560 236H1040" stroke="${W.k[0]}" stroke-width="9" ${st}/><circle cx="556" cy="236" r="9" fill="${W.k[0]}"/><circle cx="1044" cy="236" r="9" fill="${W.k[0]}"/>`;
  for (const q of [-1, 1]) { const X = (v: number) => 800 + q * v; s += `<path d="M${X(140)} 238H${X(236)}Q${X(240)} 400 ${X(228)} 566Q${X(186)} 580 ${X(150)} 564Q${X(158)} 400 ${X(140)} 238Z" fill="${T[1]}" ${st}/><path d="M${X(166)} 240Q${X(178)} 400 ${X(172)} 568M${X(194)} 240Q${X(204)} 400 ${X(196)} 572M${X(216)} 240Q${X(222)} 400 ${X(212)} 568" fill="none" stroke-opacity=".32" ${st}/>`; }
  // rug
  s += `<ellipse cx="800" cy="768" rx="330" ry="40" fill="${W.rug[1]}" ${st}/><ellipse cx="800" cy="764" rx="300" ry="32" fill="${W.rug[0]}"/><ellipse cx="800" cy="764" rx="268" ry="26" fill="none" stroke="${W.kertas}" stroke-opacity=".5" stroke-width="3" stroke-dasharray="11 9"/>`;
  return s;
}
function jendela(): string {
  const S = lg([[0, '#0e1440'], [0.6, '#2c3a86'], [1, '#6a66ac']]), r = acak(9); let s = `<defs>${S[0]}<clipPath id="kjd"><path d="M656 560V340Q660 256 800 254Q940 256 944 340V560Z"/></clipPath></defs><g clip-path="url(#kjd)"><rect x="650" y="250" width="300" height="320" fill="${S[1]}"/>${kabur(880, 330, 90, 90, '#fff0cf', 0.5)}<circle cx="880" cy="330" r="21" fill="#fff4da"/>`;
  for (let k = 0; k < 2; k++) { let x = 640; while (x < 950) { const w = 28 + r() * 34, h = (k ? 60 : 110) + r() * 70; s += `<rect x="${f1(x)}" y="${f1(560 - h)}" width="${f1(w)}" height="${f1(h)}" fill="${k ? '#1b1b52' : '#2f3478'}"/>`; for (let i = 0; i < 5; i++) if (r() < 0.62) s += `<rect x="${f1(x + 5 + r() * (w - 14))}" y="${f1(566 - h + r() * (h - 26))}" width="5" height="7" fill="${r() < 0.7 ? '#ffd08a' : '#ff9fb4'}" fill-opacity=".85"/>`; x += w + 1; } }
  return s + '</g>';
}
const bingkai = (c: string, g: string) => `<path d="M656 562V340Q660 256 800 254Q940 256 944 340V562Z" fill="none" stroke="${g}" stroke-width="17"/><path d="M656 562V340Q660 256 800 254Q940 256 944 340V562Z" fill="none" stroke="${c}" stroke-width="12"/><path d="M800 256V560M658 398H942" stroke="${g}" stroke-width="10"/><path d="M800 256V560M658 398H942" stroke="${c}" stroke-width="6.5"/><rect x="636" y="556" width="328" height="17" rx="4" fill="${c}" stroke="${g}" stroke-width="2.4"/>`;
function hujan(): string { const r = acak(21); let d = ''; for (let i = 0; i < 26; i++) { const x = r() * 288, y = r() * 310, l = 16 + r() * 26; for (const o of [0, 310]) d += `M${f1(x)} ${f1(y + o)}l-3 ${f1(l)}`; } return svg(288, 620, `<path d="${d}" stroke="#cdd6ff" stroke-width="1.5" stroke-linecap="round"/>`); }
const lampu = (nyala: boolean) => { const a = lg(nyala ? [[0, '#ffe9bd'], [1, '#ffb878']] : [[0, '#77689f'], [1, '#4f4682']]), k = nyala ? '#a9614f' : '#403a78', g = nyala ? '#5a2a38' : '#171642', st = `stroke="${g}" stroke-width="2.4" stroke-linejoin="round"`;
  return `<defs>${a[0]}</defs><path d="M40 166L30 296M110 166L120 296M52 166L48 282M98 166L102 282" stroke="${k}" stroke-width="7" stroke-linecap="round" ${st}/><ellipse cx="75" cy="160" rx="56" ry="11" fill="${k}" ${st}/><ellipse cx="75" cy="156" rx="56" ry="10" fill="${nyala ? '#d78f68' : '#544c8c'}" ${st}/><path d="M58 154Q56 144 70 141L71 92H79L80 141Q94 144 92 154Q75 160 58 154Z" fill="${nyala ? '#c9775c' : '#5d5496'}" ${st}/><path d="M52 22Q75 15 98 22L122 90Q75 104 28 90Z" fill="${a[1]}" ${st}/><path d="M64 20L52 95M86 20L98 95" stroke="${g}" stroke-opacity=".22" stroke-width="2"/><path d="M92 96V122" stroke="${nyala ? '#fff0d0' : '#a79fd0'}" stroke-width="1.6"/><circle cx="92" cy="125" r="3.6" fill="${nyala ? '#fff0d0' : '#a79fd0'}"/>`; };
function kucing(): string { const f = lg([[0, 'var(--ka)'], [1, 'var(--kb)']]), st = 'stroke="var(--kg)" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
  return `<defs>${f[0]}</defs><g class="kucing"><path class="ekor" d="M150 76Q196 82 194 54Q192 40 178 44" fill="none" stroke="var(--kg)" stroke-width="15" stroke-linecap="round"/><path class="ekor" d="M150 76Q196 82 194 54Q192 40 178 44" fill="none" stroke="var(--kb)" stroke-width="10.5" stroke-linecap="round"/><g class="napas"><path d="M34 88Q22 54 64 42Q118 24 152 48Q176 66 164 88Q100 98 34 88Z" fill="${f[1]}" ${st}/><path d="M98 35Q103 48 99 60M118 36Q124 49 119 62M138 42Q143 54 138 66" fill="none" stroke-width="5" stroke-opacity=".45" ${st}/></g><path d="M52 90Q48 80 62 79Q78 80 76 90Z" fill="var(--ka)" ${st}/><g class="kepala-kucing"><path d="M19 47L20 22L38 34Q48 31 58 34L75 21L77 47Q84 76 48 79Q12 76 19 47Z" fill="var(--ka)" ${st}/><path d="M24 40L24 29L33 36ZM72 40L71 29L63 36Z" fill="#f0a6b4" fill-opacity=".7"/><path d="M44 35V43M50 35V45M56 36V42" stroke-width="3" stroke-opacity=".45" ${st}/><g class="tutup" fill="none" ${st}><path d="M28 56Q34 62 40 56M56 56Q62 62 68 56"/></g><g class="buka"><ellipse cx="34" cy="55" rx="4.4" ry="5.4" fill="var(--kg)"/><ellipse cx="62" cy="55" rx="4.4" ry="5.4" fill="var(--kg)"/><circle cx="35.6" cy="53" r="1.5" fill="#fff"/><circle cx="63.6" cy="53" r="1.5" fill="#fff"/></g><path d="M45 62H51L48 65ZM48 65Q46 70 41 68M48 65Q50 70 55 68" fill="#d9788e" stroke-width="1.7" ${st}/></g></g>`; }

export const kamar: Adegan = (el) => {
  const seni = el.querySelector<HTMLElement>('.seni')!, G = rg([[0, '#ffdf9f', 0.85], [0.28, '#ffc07a', 0.42], [0.62, '#ff9a6a', 0.14], [1, '#ff9a6a', 0]]);
  const pasangan = (a: string, b: string, w: number, h: number) => `<div style="position:absolute;inset:0">${svg(w, h, a, 'dingin', 'position:absolute;inset:0')}${svg(w, h, b, 'hangat', 'position:absolute;inset:0')}</div>`;
  const dua = (a: string, b: string, w: number, h: number, o: Parameters<typeof lapis>[3]) => lapis(pasangan(a, b, w, h), w, h, o);
  seni.innerHTML = lapis(jendela(), 1600, 900) + `<div class="lapis kaca" style="left:50%;margin-left:calc(var(--u)*-144);top:calc(var(--u)*254);width:calc(var(--u)*288);height:calc(var(--u)*306)"><i>${hujan()}</i><i style="transform-origin:0 0">${hujan()}</i>${svg(288, 306, `<g fill="#dfe6ff" fill-opacity=".8">${[[40, 0], [92, -3.2], [176, -6], [214, -1.6], [252, -7.4]].map(([x, d]) => `<path class="tetes" style="animation-delay:${d}s" d="M${x} 20q4.500 7 0 10q-4.500 -3 0 -10Z"/>`).join('')}</g>`, '', 'position:absolute;inset:0')}</div>`
    // the wall has a hole where the window is
    + lapis('<div></div>', 1600, 900, { kelas: 'tembok' })
    + lapis(kabur(0, 0, 0, 0, '#000') + `<defs>${G[0]}</defs><circle cx="450" cy="450" r="450" fill="${G[1]}"/>`, 900, 900, { x: 155, y: 180, kelas: 'hangat' })
    + dua(lampu(false), lampu(true), 150, 300, { x: 155, y: 470 })
    + lapis(`<g id="kam-bay">${kabur(260, 268, 105, 15, '#0d0c33', 0.7)}${kabur(100, 262, 90, 13, '#0d0c33', 0.6)}</g>`, 460, 300, { x: -35, y: 484 })
    + lapis(svg(200, 100, kucing(), 'kc'), 200, 100, { x: -114, y: 655 })
    + lapis('<g id="kam-tokoh"></g>', 460, 300, { x: -35, y: 484, kelas: 'orang' })
    + lapis(kabur(210, 210, 210, 210, '#ffcf8a', 0.42), 420, 420, { x: 155, y: 335, kelas: 'hangat' });
  // in a wide or low window the picture does not reach the edges: wall and floor go on as far as the window needs it, and no further, because large layers cost memory
  const tembok = seni.querySelector<HTMLElement>('.tembok')!; let kini = '';
  const luaskan = () => {
    const u = tembok.offsetWidth / 1600, y = seni.offsetTop, p = (v: number) => Math.max(0, Math.ceil((v + 10) / 50) * 50), X = { s: p(innerWidth / 2 / u - 800), a: p(y / u), b: p((el.offsetHeight - y) / u - 900) }, j = [X.s, X.a, X.b].join();
    if (j !== kini) { kini = j; tembok.innerHTML = pasangan(lubang(latar(DINGIN, X), 'a', X) + bingkai('#6d68ad', '#17184a'), lubang(latar(HANGAT, X), 'b', X) + bingkai('#f0b48a', '#5a2a38'), 1600, 900); }
  };
  luaskan(); addEventListener('resize', luaskan);
  const W = new Tokoh(seni.querySelector('#kam-tokoh') as SVGGElement, { S: 235 }); W.x = 262; W.y = 262;
  const tombol = document.querySelector<HTMLButtonElement>('#lampu')!; let nyala = 0, target = 0;
  tombol.addEventListener('click', () => {
    klik(); target = target ? 0 : 1; el.classList.toggle('nyala', !!target); el.classList.toggle('sudah-jadi', !!target); tombol.setAttribute('aria-pressed', String(!!target)); keadaan.lampu = !!target;
    if (target) { const b = tombol.getBoundingClientRect(); cahayaNaik(b.left + b.width / 2, b.top + b.height * 0.45, 16, 90); }
  });
  return (t, dt) => {
    nyala += (target - nyala) * (tenang ? 1 : 1 - Math.exp(-dt * 1.5)); const k = sm(nyala);
    W.set(duduk(t, { ht: lerp(0.2, -0.05, k) + 0.02 * Math.sin(t * 0.8), k: [lerp(3.5, -1, k), lerp(-67.4, -69.6, k) + 0.6 * Math.sin(t * 1.5)], muka: muka({ yaw: lerp(0.62, 0.02, k), pitch: lerp(1.1, 0, k), buka: lerp(0.55, 0.96, k), senyum: lerp(-0.45, 0.95, k), alis: lerp(0.9, 0, k), merah: lerp(0.35, 0.95, k), py: lerp(0.8, 0, k) }) }), tenang ? 0 : kedip(t));
  };
};
/** cuts the window out of the wall */
function lubang(s: string, n: string, X: Luas): string { const q = `x="${-X.s}" y="${-X.a}" width="${1600 + 2 * X.s}" height="${900 + X.a + X.b}"`; return `<defs><mask id="lb${n}" maskUnits="userSpaceOnUse" ${q}><rect ${q} fill="#fff"/><path d="M656 560V340Q660 256 800 254Q940 256 944 340V560Z" fill="#000"/></mask></defs><g mask="url(#lb${n})">${s}</g>`; }
