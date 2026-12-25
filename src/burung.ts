// A sheet of paper that folds into a bird. Every corner travels to its mirror place, as in a real fold.
import { cl, f1, lerp, lv, sm, type V } from './alat';
export const KERTAS = { a: '#fffaf0', b: '#f4dfcb', c: '#e3bfae', g: '#8b6a7d' };
export const BIRU_MUDA = { a: '#ffe0e6', b: '#f9bccb', c: '#e893ab', g: '#8a4767' };
type Kt = typeof KERTAS;
const pj = (P: V[]) => 'M' + P.map((p) => f1(p[0]) + ' ' + f1(p[1])).join('L') + 'Z';
const seg = (P: V[], c: string, g: string, w = 1.4) => `<path d="${pj(P)}" fill="${c}" stroke="${g}" stroke-width="${w}" stroke-linejoin="round"/>`;
// the finished bird, looking to the right, about 200 units long. f: 1 wings up, -1 wings down
export function burungJadi(f: number): { sb: V[]; badan: V[]; perut: V[]; ekor: V[]; leher: V[]; paruh: V[]; sd: V[]; sl: V[] } {
  const y = (h: number) => 4 - h * (0.18 + 0.82 * (0.5 + 0.5 * f)) + (f < 0 ? -f * h * 0.55 : 0);
  return { sb: [[-20, 6], [30, 8], [34, y(84)]], ekor: [[-26, 4], [-96, -16], [-20, 24]], badan: [[-30, 4], [42, 6], [4, 40]], perut: [[-30, 4], [4, 40], [-12, 14]], leher: [[16, 8], [42, 6], [74, -34]], paruh: [[74, -34], [62, -19], [97, -22]], sd: [[-34, 6], [28, 10], [-30, y(96)]], sl: [[-3, 8], [28, 10], [-30, y(96)]] };
}
export function gambarBurung(f: number, K: Kt = KERTAS, w = 1.6): string { const b = burungJadi(f); return seg(b.sb, K.c, K.g, w) + seg(b.ekor, K.b, K.g, w) + seg(b.leher, K.a, K.g, w) + seg(b.paruh, K.b, K.g, w) + seg(b.badan, K.b, K.g, w) + `<path d="${pj(b.perut)}" fill="${K.c}" fill-opacity=".55"/>` + seg(b.sd, K.a, K.g, w) + `<path d="${pj(b.sl)}" fill="${K.b}"/>`; }
/** k 0 flat sheet (2a x 2b) .. 4 bird */
export function lipatan(k: number, a: number, b: number, K: Kt = KERTAS): string {
  const c = b, e = (i: number) => sm(cl(k - i)), warna = (q: number, depan: string, balik: string) => (q > 0.5 ? balik : depan);
  if (k <= 1) { // the two sides fold inwards: the sheet becomes a square
    const q = e(0), x = lerp(a, 2 * c - a, q); return seg([[-c, -b], [c, -b], [c, b], [-c, b]], K.a, K.g) + seg([[-c, -b], [-x, -b], [-x, b], [-c, b]], warna(q, K.a, K.b), K.g) + seg([[c, -b], [x, -b], [x, b], [c, b]], warna(q, K.a, K.c), K.g);
  }
  const R = c * Math.SQRT2;
  if (k <= 2) { // it turns to a diamond, and the upper corner folds down
    const q = e(1), w = -45 * sm(q * 1.8), g = sm((q - 0.4) / 0.6), t = (w * Math.PI) / 180, rot = (p: V): V => [p[0] * Math.cos(t) - p[1] * Math.sin(t), p[0] * Math.sin(t) + p[1] * Math.cos(t)];
    const A = rot([c, -c]), B = rot([c, c]), C = rot([-c, c]), D = rot([-c, -c]), P = lv(A, C, g); return seg([D, B, C], K.a, K.g) + seg([D, B, P], warna(g, K.a, K.b), K.g);
  }
  if (k <= 3) { // the left half folds over the right one
    const q = e(2), L = lerp(-R, R, q), s = lerp(0, -R * 0.3, q); return seg([[s, 0], [R + s, 0], [s, R]], K.b, K.g) + seg([[s, 0], [L + s, 0], [s, R]], warna(q, K.b, K.a), K.g);
  }
  const q = e(3), O: V = [-R * 0.3, 0], X: V = [R * 0.7, 0], Y: V = [-R * 0.3, R], B = burungJadi(lerp(-0.4, 1, q)), z = R / 100 * 1.02, m = (T: V[], F: V[]) => F.map((p, i) => lv(T[i], [p[0] * z, p[1] * z], q));
  return seg(m([O, X, Y], B.sb), K.c, K.g) + seg(m([O, Y, X], B.ekor), K.b, K.g) + seg(m([Y, X, X], B.leher), K.a, K.g) + seg(m([X, X, X], B.paruh), K.b, K.g) + seg(m([O, X, Y], B.badan), K.b, K.g) + seg(m([O, X, Y], B.sd), K.a, K.g) + `<path d="${pj(m([O, X, Y], B.sl))}" fill="${K.b}" fill-opacity="${f1(q)}"/>`;
}
/** size of the finished bird against the drawing of gambarBurung */
export const besarBurung = (b: number) => (b * Math.SQRT2) / 100 * 1.02;
