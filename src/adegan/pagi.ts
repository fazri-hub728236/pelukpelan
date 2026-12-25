// 6. Morning. Two friends side by side, seen from behind. Paper birds pass; the visitor's bird is the pink one.
import { gsap } from 'gsap';
import { acak, awan, bukit, cl, cuci, f1, kabur, lapis, lerp, lg, rg, rumput, sm, svg, tenang } from '../alat';
import { BIRU_MUDA, gambarBurung } from '../burung';
import { duduk, muka, Tokoh, type Lengan, type Pose } from '../tokoh';
import { tamu } from './lepas';
import type { Adegan } from '../main';

const TINTA = '#7a4a5c';
/** tufts of grass, [x, y, size, blades]; every blade is a small leaf that bends outwards */
function rumpun(T: number[][], warna: string[]): string {
  const r = acak(33), D = warna.map(() => '');
  for (const [x, y, z, n] of T) for (let i = 0; i < n; i++) { const a = ((i + 0.5) / n - 0.5) * 1.5 + (r() - 0.5) * 0.3, L = z * (0.62 + 0.38 * r()) * (1 - 0.3 * Math.abs(a)), X = x + (i - (n - 1) / 2) * 2.1, tx = X + L * Math.sin(a) * 1.15, ty = y - L * Math.cos(a), mx = X + L * 0.18 * Math.sin(a), my = y - L * 0.62; D[(i + n) % D.length] += `M${f1(X - 1.3)} ${f1(y)}Q${f1(mx - 1.2)} ${f1(my)} ${f1(tx)} ${f1(ty)}Q${f1(mx + 1.5)} ${f1(my)} ${f1(X + 1.4)} ${f1(y)}Z`; }
  return D.map((d, i) => `<path d="${d}" fill="${warna[i]}"/>`).join('');
}
export const pagi: Adegan = (el) => {
  const seni = el.querySelector<HTMLElement>('.seni')!, S = rg([[0, '#fffdf2'], [0.72, '#fff3cd'], [1, '#ffdf9c']]), A = lg([[0, '#f3c3b4'], [1, '#f6cda9']]), B = lg([[0, '#e9b3a4'], [1, '#e2b08e']]), C = lg([[0, '#ebc88f'], [0.3, '#dcb491'], [1, '#d6ab9c']]), y = (x: number) => 86 - 46 * Math.exp(-(((x - 800) / 460) ** 2)) + 6 * Math.sin(x * 0.009);
  let sinar = ''; const G = rg([[0, '#fff2c4', 0.75], [0.5, '#ffe0a0', 0.22], [1, '#ffe0a0', 0]]); for (let i = 0; i < 16; i++) { const a = (i / 16) * 6.283 + 0.1, w = 0.05 + 0.035 * (i % 3); sinar += `<path d="M0 0L${f1(500 * Math.cos(a - w))} ${f1(500 * Math.sin(a - w))}L${f1(500 * Math.cos(a + w))} ${f1(500 * Math.sin(a + w))}Z" fill="${G[1]}" fill-opacity="${i % 2 ? 0.55 : 0.85}"/>`; }
  seni.innerHTML = lapis('<div style="position:absolute;inset:0">' + svg(1000, 1000, `<defs>${G[0]}</defs><g transform="translate(500 500)">${sinar}</g>`, 'sinar') + svg(1300, 1300, `<defs>${S[0]}</defs><g transform="translate(650 650)">${kabur(0, 0, 420, 420, '#ffe3a6', 0.75)}<circle r="112" fill="${S[1]}"/></g>`, '', 'position:absolute;inset:0') + '</div>', 1300, 1300, { b: -50, kelas: 'surya' })
    + lapis(awan(1600, 180, 81, '#fff4e6', '#ffe2cf', 0.7), 1600, 180, { b: 700, p: 46 }) + lapis(awan(1600, 150, 86, '#fff0dc', '#ffe0c4', 0.34), 1600, 150, { b: 560, p: 26 })
    + lapis(`<defs>${A[0]}${B[0]}</defs>${bukit(1600, 460, (x) => 80 - 40 * Math.sin(x * 0.005 + 1.4), A[1])}${bukit(1600, 460, (x) => 128 - 24 * Math.sin(x * 0.0064 + 3), B[1])}`, 1600, 460, { b: 60, p: -18 })
    + '<div class="lapis" id="kawanan" style="inset:0"></div>'
    + lapis(`<defs>${C[0]}</defs>${bukit(1600, 420, y, C[1], TINTA)}${cuci(1600, 400, 23, ['#ffe8b4', '#c08a86'], 0.2, 10)}${kabur(800, 66, 260, 40, '#fff0b8', 0.7)}${kabur(796, 92, 200, 40, '#8d5f72', 0.36)}${kabur(748, 72, 88, 10, '#6d3f55', 0.75)}${kabur(854, 75, 78, 9, '#6d3f55', 0.75)}${rumput(260, 1600, y, 300, ['#f0d39c', '#a27f74', '#8d6672'], 15)}`, 1600, 420, { b: -20 })
    + lapis('<g id="pag-tokoh"></g>', 420, 320, { b: 318, kelas: 'orang' })
    + lapis(rumpun([[12, 40, 17, 5], [34, 43, 12, 4], [66, 44, 13, 5], [92, 47, 10, 4], [118, 45, 14, 5], [147, 42, 12, 4], [168, 46, 18, 6], [190, 43, 12, 4], [212, 47, 13, 5], [240, 45, 10, 4], [262, 48, 13, 5], [303, 47, 12, 4], [322, 42, 17, 5]], ['#eccb8c', '#cf9f78', '#dcb581']), 330, 60, { b: 306 });
  const surya = seni.querySelector('.surya'); if (!tenang) gsap.fromTo(surya, { y: () => innerHeight * 0.42 }, { y: 0, ease: 'none', force3D: true, scrollTrigger: { trigger: el, start: 'top 90%', end: 'bottom bottom', scrub: true, invalidateOnRefresh: true } });
  // the two friends from behind, legs folded, the knees between them closer to the body
  const g = seni.querySelector('#pag-tokoh') as SVGGElement, W = new Tokoh(g, { S: 226, kelas: 'subuh', hati: false, belakang: [27, 18] }), K = new Tokoh(g, { S: 194, kelas: 'kuning subuh', hati: false, belakang: [18, 27] }); W.x = 158; W.y = 308; K.x = 262; K.y = 311;
  const urut = [W.jauh, K.jauh, K.badan, W.badan, K.lengan, K.kepala, W.kepala, W.lengan]; g.append(...urut);
  const dasar = (t: number, b: number): Pose => ({ ...duduk(t, {}, b), p: [0, -8.4], muka: muka({}) }), pangku = (x: number, b: number): Lengan => ({ S: [x, -39.8 + b], H: [x + 2, -13], s: 1, pose: 'rangkul', da: 0, m: 1, l: [20.5, 11] });
  const wadah = seni.querySelector<HTMLElement>('#kawanan')!, judul = el.querySelector<HTMLElement>('h2')!, JALUR = [[0.1, 0.42, 30, 0.5, 0], [0.55, 0.04, 24, 0.42, 5], [0.3, 0.8, 36, 0.36, 11], [0.8, 0.6, 28, 0.55, 16], [0.62, 0.2, 21, 0.8, 0]]; // start, height in the free sky, size, speed, phase
  wadah.innerHTML = JALUR.map(() => `<div style="position:absolute;left:0;top:0;width:0;height:0;will-change:transform">${svg(1, 1, '<g></g>', '', 'width:1px;height:1px')}</div>`).join(''); const E = Array.from(wadah.children) as HTMLElement[]; let hitung = 0;
  return (t) => {
    const b = 0.6 * Math.sin(t * 1.4);
    // the white one holds the shoulder of the yellow one; the outer hand of the yellow one rests on the knee
    W.set({ ...dasar(t, 0), n: [3.4, -46.4 + b * 0.5], k: [7, -69 + b], ht: 0.16, lj: pangku(-3.4, b * 0.4), ld: { S: [7.4, -39.6 + b * 0.4], H: [42, -29 + b * 0.3], s: 1, pose: 'rangkul', da: 0.1, m: -1 } });
    K.set({ ...dasar(t, 1), n: [-3.6, -46.4 + b * 0.5], k: [-7.4, -69 + b], ht: -0.16, lj: pangku(-9, b * 0.4), ld: { S: [2.2, -39.8 + b * 0.4], H: [20.2, -15.6], s: 1, pose: 'lutut', da: 0.35, m: -1, l: [20.8, 13.2] } });
    // the birds stay in the sky below the words and rise over the heads
    const w = wadah.clientWidth, h = wadah.clientHeight, atas = judul.offsetTop + judul.offsetHeight + (judul.offsetParent as HTMLElement).offsetTop, u1 = g.parentElement!.clientWidth / 420, bawah = h - 480 * u1, gbr = hitung++ % 2 === 0;
    E.forEach((e, i) => {
      const [x0, y0, z, v, d] = JALUR[i], punya = i === 4; if (punya && !tamu.burung) { e.style.opacity = '0'; return; }
      const u = tenang ? x0 : (x0 + t * 0.022 * (0.6 + v)) % 1, x = lerp(-0.12, 1.12, u) * w, s = ((punya ? 46 : z) / 100) * (w > 760 ? 1.35 : 1), a = atas + 98 * s + 8, y1 = Math.max(a, lerp(a, Math.max(a + 30, bawah), y0 + 0.08 * Math.sin(t * 0.5 + d) - 0.14 * u)), Y = lerp(y1, Math.min(y1, Math.max(a, h - 540 * u1 - 60 * s)), sm(2 - Math.abs(x - w / 2) / (95 * u1 + 60 * s)));
      e.style.opacity = '1'; e.style.transform = `translate3d(${f1(x)}px,${f1(Y)}px,0) rotate(${f1(-7 + 4 * Math.sin(t * 0.6 + d))}deg) scale(${s.toFixed(2)})`;
      if (gbr) { const c = Math.sin(t * 2.4 + d * 1.7), luncur = cl(0.5 + Math.sin(t * 0.4 + d)); e.querySelector('g')!.innerHTML = gambarBurung(lerp(0.45, c, luncur), punya ? BIRU_MUDA : undefined, 2.4); }
    });
  };
};
