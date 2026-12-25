// 5. An old letter box on a hill at dawn. Letters float in slowly.
import { acak, awan, bukit, cl, cuci, f1, kabur, lapis, lerp, lg, rumput, sm, svg, tenang } from '../alat';
import { berdiri, kedip, muka, Tokoh } from '../tokoh';
import { pohon, rumah } from './peluk';
import type { Adegan } from '../main';

const TINTA = '#5c3350', st = `stroke="${TINTA}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"`;
const amplop = (c: string, i: number) => svg(92, 64, `<path d="M4 6H88V60H4Z" fill="${c}" ${st}/><path d="M4 60L38 32M88 60L54 32" ${st} stroke-opacity=".4"/><path d="M4 6L46 40L88 6Z" fill="${c}" ${st}/>${i % 2 ? '<path transform="translate(46 36) scale(.2)" d="M0 34C-11 25-36 6-36-13C-36-27-26-35-17-35C-9-35-3-31 0-24C3-31 9-35 17-35C26-35 36-27 36-13C36 6 11 25 0 34Z" fill="#ee6f92"/>' : '<circle cx="46" cy="37" r="7" fill="#e79a76"/>'}`);
function kotak(): string {
  const M = lg([[0, '#e8848a'], [1, '#b2546c']]), K = lg([[0, '#b07a62'], [1, '#7f5054']], 1, 0);
  return `<defs>${M[0]}${K[0]}</defs>${kabur(130, 352, 120, 14, '#7a4a63', 0.5)}<path d="M114 356L117 180H147L150 356Z" fill="${K[1]}" ${st}/><path d="M124 210V340M138 196V330" ${st} stroke-opacity=".3"/><path d="M60 182H204V196H60Z" fill="${K[1]}" ${st}/>
  <path d="M112 74H196Q228 76 228 116V182H146V116Q144 78 112 74Z" fill="#a34c66" ${st}/><path d="M52 182V118Q54 74 100 74Q146 74 146 118V182Z" fill="${M[1]}" ${st}/><path d="M62 176V120Q64 84 100 84Q136 84 136 120V176Z" fill="none" stroke="#ffd6c4" stroke-opacity=".55" stroke-width="2.4"/><rect x="72" y="116" width="56" height="12" rx="5" fill="#4a2340" ${st}/><path transform="translate(100 153) scale(.42)" d="M0 34C-11 25-36 6-36-13C-36-27-26-35-17-35C-9-35-3-31 0-24C3-31 9-35 17-35C26-35 36-27 36-13C36 6 11 25 0 34Z" fill="#ffd9cf"/><path d="M196 134V60H222V78H202" fill="#ffcf83" ${st}/><path d="M160 96Q196 92 214 112" fill="none" stroke="#e8a0a4" stroke-opacity=".6" stroke-width="3" stroke-linecap="round"/>`;
}
export const surat: Adegan = (el) => {
  const seni = el.querySelector<HTMLElement>('.seni')!, A = lg([[0, '#e7b3b8'], [1, '#e9a99f']]), B = lg([[0, '#dd9d9c'], [1, '#c98790']]), C = lg([[0, '#dcb48f'], [0.4, '#c39a8a'], [1, '#ae858c']]), y = (x: number) => 150 - 96 * Math.exp(-(((x - 830) / 420) ** 2)) + 8 * Math.sin(x * 0.01);
  const r = acak(8); let rm = '', bunga = ''; for (let i = 0; i < 9; i++) rm += rumah(60 + i * 190 + r() * 60, 146 - 10 * Math.sin(i), 0.55 + 0.2 * r(), '#b97a86', '#9c5f74', i % 3 ? '#fff0c0' : '#e0a8a0');
  for (let i = 0; i < 54; i++) { const x = r() * 1600, Y = y(x) + 26 + r() * 190, s = 3 + 3 * r(); if (Math.abs(x - 800) < 170 && Y < 190) continue; bunga += `<path d="M${f1(x)} ${f1(Y)}v${f1(s * 4)}" stroke="#7d6a62" stroke-width="1.8"/><circle cx="${f1(x)}" cy="${f1(Y)}" r="${f1(s)}" fill="${['#fff1dc', '#ffc6cf', '#ffdc9a'][i % 3]}" stroke="#a8687a" stroke-width="1.2"/>`; }
  let pagar = ''; for (const q of [-1, 1]) for (let i = 0; i < 9; i++) { const x = 800 + q * (330 + i * 56), Y = y(x) + 30; pagar += `<path d="M${x - 6} ${f1(Y + 6)}V${f1(Y - 48)}L${x} ${f1(Y - 56)}L${x + 6} ${f1(Y - 48)}V${f1(Y + 6)}Z" fill="#e8c3ac" ${st} stroke-width="2"/>${i < 8 ? `<path d="M${x} ${f1(Y - 34)}L${x + q * 56} ${f1(y(x + q * 56) - 4)}" stroke="#e8c3ac" stroke-width="7"/>` : ''}`; }
  seni.innerHTML = lapis(awan(1600, 200, 61, '#fff0e2', '#ffdcd0', 0.62), 1600, 200, { b: 560, p: 40 })
    + lapis(`<defs>${A[0]}${B[0]}</defs>${bukit(1600, 460, (x) => 90 - 50 * Math.sin(x * 0.0046 + 2), A[1])}${bukit(1600, 460, (x) => 146 - 22 * Math.sin(x * 0.0058), B[1])}${rm}${[[150, 1], [330, 0.7], [1240, 0.8], [1460, 1.15]].map(([x, s]) => pohon(x, 190, s, '#b57f86', '#8a5668')).join('')}`, 1600, 460, { b: 0, p: -26 })
    + lapis(`<defs>${C[0]}</defs>${pagar}${bukit(1600, 420, y, C[1], TINTA)}${cuci(1600, 380, 19, ['#ffd3a4', '#8a5f78'], 0.24, 10)}${kabur(840, 96, 300, 50, '#ffe0a8', 0.5)}${rumput(260, 1600, y, 240, ['#e3bd96', '#8f7a72', '#7b5a6b'], 12)}${bunga}`, 1600, 420, { b: -50 })
    + lapis(kotak(), 280, 370, { x: 60, b: 232 })
    + lapis('<g id="sur-tokoh"></g>', 420, 260, { x: -20, b: 246, kelas: 'orang' })
    + lapis(Array.from({ length: 5 }, (_, i) => `<div class="surat">${amplop(['#fff6e6', '#ffe1d6', '#fff0cf'][i % 3], i)}</div>`).join('').replace(/^/, '<div style="position:absolute;inset:0">') + '</div>', 420, 300, { b: 330 })
    + lapis(awan(1600, 260, 71, '#ffdcc2', '#ffe3c8'), 1600, 340, { b: -230, p: 10 });
  const g = seni.querySelector('#sur-tokoh') as SVGGElement; g.innerHTML = kabur(132, 246, 58, 9, '#7a4a63', 0.5) + kabur(68, 252, 50, 8, '#7a4a63', 0.5);
  const W = new Tokoh(g, { S: 146, kelas: 'fajar' }), K = new Tokoh(g, { S: 124, kelas: 'kuning fajar' }); W.x = 136; W.y = 246; K.x = 68; K.y = 252;
  const S = Array.from(seni.querySelectorAll<HTMLElement>('.surat')), lebar = () => S[0].parentElement!.clientWidth / 420, X0 = [-20, 400, 120, 330, 30], Y0 = [70, 20, -14, 120, -30];
  return (t) => {
    const u = lebar();
    S.forEach((e, i) => { const k = tenang ? [0.35, 0.3, 0.2, 0.45, 0.6][i] : ((t + i * 3.4) % 17) / 17, q = sm(cl(k / 0.92)), x = lerp(X0[i], 207, q) + 34 * Math.sin(k * 9 + i) * (1 - q), y = lerp(Y0[i], 136, q ** 1.25) + 16 * Math.sin(k * 14 + i * 2) * (1 - q), z = lerp(1.05, 0.42, q ** 2), o = sm(k / 0.12) * (1 - sm((k - 0.84) / 0.08)); e.style.transform = `translate3d(${f1(x * u)}px,${f1(y * u)}px,0) rotate(${f1(14 * Math.sin(k * 11 + i) * (1 - q))}deg) scale(${z.toFixed(2)})`; e.style.opacity = o.toFixed(2); });
    const b = berdiri(t);
    W.set({ ...b, ht: -0.05, muka: muka({ yaw: 0.42, pitch: -0.7, buka: 1 - kedip(t), senyum: 0.85, merah: 0.8 }), ld: { S: b.ld.S, H: [19.5, -80 + Math.sin(t * 1.3)], s: 1, pose: 'telur', da: -0.15, m: -1 } });
    K.set(berdiri(t + 1, { ht: -0.06, muka: muka({ yaw: 0.45, pitch: -0.7, buka: 1 - kedip(t, 1.4), senyum: 0.9, merah: 0.8 }) }));
  };
};
