// 6. Morning. Two friends side by side, seen from behind. Paper birds pass; the visitor's bird is the pink one.
import { gsap } from 'gsap';
import { awan, bukit, cl, cuci, f1, kabur, lapis, lerp, lg, rg, rumput, svg, tenang } from '../alat';
import { BIRU_MUDA, gambarBurung } from '../burung';
import { duduk, muka, Tokoh, type Pose } from '../tokoh';
import { tamu } from './lepas';
import type { Adegan } from '../main';

const TINTA = '#7a4a5c';
export const pagi: Adegan = (el) => {
  const seni = el.querySelector<HTMLElement>('.seni')!, S = rg([[0, '#fffdf2'], [0.72, '#fff3cd'], [1, '#ffdf9c']]), A = lg([[0, '#f3c3b4'], [1, '#f6cda9']]), B = lg([[0, '#e9b3a4'], [1, '#e2b08e']]), C = lg([[0, '#ebc88f'], [0.3, '#dcb491'], [1, '#d6ab9c']]), y = (x: number) => 86 - 46 * Math.exp(-(((x - 800) / 460) ** 2)) + 6 * Math.sin(x * 0.009);
  let sinar = ''; const G = rg([[0, '#fff2c4', 0.75], [0.5, '#ffe0a0', 0.22], [1, '#ffe0a0', 0]]); for (let i = 0; i < 16; i++) { const a = (i / 16) * 6.283 + 0.1, w = 0.05 + 0.035 * (i % 3); sinar += `<path d="M0 0L${f1(500 * Math.cos(a - w))} ${f1(500 * Math.sin(a - w))}L${f1(500 * Math.cos(a + w))} ${f1(500 * Math.sin(a + w))}Z" fill="${G[1]}" fill-opacity="${i % 2 ? 0.55 : 0.85}"/>`; }
  seni.innerHTML = lapis('<div style="position:absolute;inset:0">' + svg(1000, 1000, `<defs>${G[0]}</defs><g transform="translate(500 500)">${sinar}</g>`, 'sinar') + svg(1300, 1300, `<defs>${S[0]}</defs><g transform="translate(650 650)">${kabur(0, 0, 420, 420, '#ffe3a6', 0.75)}<circle r="112" fill="${S[1]}"/></g>`, '', 'position:absolute;inset:0') + '</div>', 1300, 1300, { b: -50, kelas: 'surya' })
    + lapis(awan(1600, 180, 81, '#fff4e6', '#ffe2cf', 0.7), 1600, 180, { b: 700, p: 46 }) + lapis(awan(1600, 150, 86, '#fff0dc', '#ffe0c4', 0.34), 1600, 150, { b: 560, p: 26 })
    + lapis(`<defs>${A[0]}${B[0]}</defs>${bukit(1600, 460, (x) => 80 - 40 * Math.sin(x * 0.005 + 1.4), A[1])}${bukit(1600, 460, (x) => 128 - 24 * Math.sin(x * 0.0064 + 3), B[1])}`, 1600, 460, { b: 60, p: -18 })
    + '<div class="lapis" id="kawanan" style="inset:0"></div>'
    + lapis(`<defs>${C[0]}</defs>${bukit(1600, 420, y, C[1], TINTA)}${cuci(1600, 400, 23, ['#ffe8b4', '#c08a86'], 0.2, 10)}${kabur(800, 66, 260, 40, '#fff0b8', 0.7)}<g transform="rotate(0)">${kabur(790, 150, 150, 70, '#8d5f72', 0.35)}</g>${rumput(260, 1600, y, 300, ['#f0d39c', '#a27f74', '#8d6672'], 15)}`, 1600, 420, { b: -20 })
    + lapis('<g id="pag-tokoh"></g>', 420, 320, { b: 318, kelas: 'orang' })
    + lapis(rumput(46, 420, () => 26, 10, ['#e6c592', '#96706f'], 27, 20), 420, 60, { b: 306 });
  const surya = seni.querySelector('.surya'); if (!tenang) gsap.fromTo(surya, { y: () => innerHeight * 0.42 }, { y: 0, ease: 'none', force3D: true, scrollTrigger: { trigger: el, start: 'top 90%', end: 'bottom bottom', scrub: true, invalidateOnRefresh: true } });
  // backs of the two friends; the knees are in front of them, out of sight
  const g = seni.querySelector('#pag-tokoh') as SVGGElement, o = { belakang: true, hati: false }, W = new Tokoh(g, { S: 226, kelas: 'subuh', ...o }), K = new Tokoh(g, { S: 194, kelas: 'kuning subuh', ...o }); W.x = 178; W.y = 308; K.x = 270; K.y = 310;
  const urut = [W.jauh, K.jauh, K.badan, W.badan, K.lengan, K.kepala, W.kepala, W.lengan]; g.append(...urut);
  const dasar = (t: number, b: number): Pose => ({ ...duduk(t, {}, b), p: [0, -8.4], muka: muka({}) });
  const wadah = seni.querySelector<HTMLElement>('#kawanan')!, JALUR = [[0.1, 0.30, 30, 0.5, 0], [0.55, 0.2, 24, 0.42, 5], [0.3, 0.42, 36, 0.36, 11], [0.8, 0.36, 28, 0.55, 16], [0.62, 0.27, 21, 0.8, 0]];
  wadah.innerHTML = JALUR.map(() => `<div style="position:absolute;left:0;top:0;width:0;height:0;will-change:transform">${svg(1, 1, '<g></g>', '', 'width:1px;height:1px')}</div>`).join(''); const E = Array.from(wadah.children) as HTMLElement[]; let hitung = 0;
  return (t) => {
    const b = 0.6 * Math.sin(t * 1.4);
    W.set({ ...dasar(t, 0), n: [1.5, -46.4 + b * 0.5], k: [5, -69 + b], ht: 0.16, ld: { S: [4.5, -39.6 + b * 0.4], H: [36, -29 + b * 0.3], s: 1, pose: 'rangkul', da: 0.16, m: -1 } });
    K.set({ ...dasar(t, 1), n: [-1.5, -46.4 + b * 0.5], k: [-4.5, -69 + b], ht: -0.16, ld: { S: [5, -40 + b * 0.4], H: [16.5, -5], s: -1, pose: 'usap', da: -0.75, m: -1 } });
    const w = wadah.clientWidth, h = wadah.clientHeight, gbr = hitung++ % 2 === 0;
    E.forEach((e, i) => {
      const [x0, y0, z, v, d] = JALUR[i], punya = i === 4; if (punya && !tamu.burung) { e.style.opacity = '0'; return; }
      const u = tenang ? x0 : (x0 + t * 0.022 * (0.6 + v)) % 1, x = lerp(-0.12, 1.12, u) * w, Y = (y0 + 0.02 * Math.sin(t * 0.5 + d) - 0.05 * u) * h, s = ((punya ? 46 : z) / 100) * (w > 760 ? 1.35 : 1);
      e.style.opacity = '1'; e.style.transform = `translate3d(${f1(x)}px,${f1(Y)}px,0) rotate(${f1(-7 + 4 * Math.sin(t * 0.6 + d))}deg) scale(${s.toFixed(2)})`;
      if (gbr) { const c = Math.sin(t * 2.4 + d * 1.7), luncur = cl(0.5 + Math.sin(t * 0.4 + d)); e.querySelector('g')!.innerHTML = gambarBurung(lerp(0.45, c, luncur), punya ? BIRU_MUDA : undefined, 2.4); }
    });
  };
};
