// The character: round head, simple face, small body, glowing heart. Proportions, joints, hands and feet follow the
// drawing engine of the films. Local unit: 100 = about two thirds of the figure, ground at y 0, up is negative.
import { cl, f1, halus, HATI, id, lerp, lv, sm, type V } from './alat';
import { KAKI, TANGAN } from './tangan';

const NS = 'http://www.w3.org/2000/svg';
const UK = { paha: 30.5, F: 17.2, atas: 21.2, bawah: 20.2, telapak: 8.2, kepala: 23.5 };
type Titik = [number, number, number];

/** S shoulder, H wrist, s side of the elbow, da turn of the hand, m -1 mirrors it, l visible length of the two bones when the arm points away from us */
export interface Lengan { S: V; H: V; s: number; pose: string; da: number; m: number; u?: number; l?: V }
export interface Kaki { x: number; y: number; th: number }
export interface Muka { yaw: number; pitch: number; buka: number; senyum: number; alis: number; merah: number; px: number; py: number }
export interface Pose { p: V; n: V; k: V; ht: number; muka: Muka; lj: Lengan; ld: Lengan; kj: Kaki; kd: Kaki }

/** between two poses */
export function campur<T>(a: T, b: T, k: number): T {
  if (k <= 0) return a; if (k >= 1) return b;
  if (typeof a === 'number') return lerp(a, b as unknown as number, k) as unknown as T;
  if (Array.isArray(a)) return a.map((v, i) => campur(v, (b as unknown as unknown[])[i], k)) as unknown as T;
  if (a && typeof a === 'object') { const o: Record<string, unknown> = {}; for (const q in a) o[q] = campur((a as Record<string, unknown>)[q], (b as Record<string, unknown>)[q], k); return o as T; }
  return k < 0.5 ? a : b;
}
/** joint between two bones; s says to which side it bends; the end point is pulled in when it is out of reach */
function sendi(S: V, Z: V, a: number, b: number, s: number): [V, V] {
  let dx = Z[0] - S[0], dy = Z[1] - S[1], d = Math.hypot(dx, dy) || 0.01; const m = a + b - 0.3;
  if (d > m) { dx *= m / d; dy *= m / d; d = m; }
  const c = cl((a * a + d * d - b * b) / (2 * a * d), -1, 1), t = Math.atan2(dy, dx) + s * Math.acos(c);
  return [[S[0] + a * Math.cos(t), S[1] + a * Math.sin(t)], [S[0] + dx, S[1] + dy]];
}
function alur(S: V, E: V, Z: V, r: V3, b: number): Titik[] {
  const A = lv(E, S, b), B = lv(E, Z, b), P: Titik[] = [], tb = (p: V, u: number) => P.push([p[0], p[1], u < 0.5 ? lerp(r[0], r[1], sm(u * 2)) : lerp(r[1], r[2], sm(u * 2 - 1))]);
  for (let i = 0; i < 4; i++) tb(lv(S, A, i / 4), (0.5 * (1 - b) * i) / 4);
  for (let i = 0; i <= 8; i++) { const k = i / 8, q = 1 - k; tb([q * q * A[0] + 2 * q * k * E[0] + k * k * B[0], q * q * A[1] + 2 * q * k * E[1] + k * k * B[1]], lerp(0.5 - 0.5 * b, 0.5 + 0.5 * b, k)); }
  for (let i = 1; i <= 4; i++) tb(lv(B, Z, i / 4), lerp(0.5 + 0.5 * b, 1, i / 4));
  return P;
}
type V3 = [number, number, number];
/** outline of a tube with round ends */
function kulit(P: Titik[]): string {
  const L: string[] = [], R: string[] = [], N = P.length;
  for (let i = 0; i < N; i++) {
    const a = P[Math.max(0, i - 1)], b = P[Math.min(N - 1, i + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / d, ny = (b[0] - a[0]) / d, [x, y, r] = P[i];
    L.push(f1(x + nx * r) + ' ' + f1(y + ny * r)); R.push(f1(x - nx * r) + ' ' + f1(y - ny * r));
  }
  const e = f1(P[N - 1][2]), s = f1(P[0][2]);
  return `M${L.join('L')}A${e} ${e} 0 0 0 ${R.reverse().join('L')}A${s} ${s} 0 0 0 ${L[0]}Z`;
}
/** a straight tube, for a thigh */
const tabung = (a: V, b: V, r: V3): Titik[] => Array.from({ length: 9 }, (_, i) => { const k = i / 8; return [...lv(a, b, k), k < 0.5 ? lerp(r[0], r[1], sm(k * 2)) : lerp(r[1], r[2], sm(k * 2 - 1))] as Titik; });
/** the back seen from behind: shoulders, waist and hips in one line, the seat flat on the ground */
function punggung(n: V, p: V): string {
  const s: V = [p[0], 0.7], W = [[0, 4.4], [0.16, 7.5], [0.34, 8.1], [0.52, 7.9], [0.68, 8.7], [0.81, 10.5], [0.92, 11.7]], t = (q: number) => W.map(([k, w]): V => { const c = lv(n, s, k); return [c[0] + q * w, c[1]]; });
  return halus([...t(-1), [s[0] - 8.6, 0.3], s, [s[0] + 8.6, 0.3], ...t(1).reverse()], true);
}
/** line inside the tube, on the side away from the light */
const teduh = (P: Titik[]) => 'M' + P.map(([x, y, r]) => f1(x + 0.38 * r) + ' ' + f1(y + 0.42 * r)).join('L');

const el = (t: string, kelas: string, induk: Element) => { const e = document.createElementNS(NS, t); if (kelas) e.setAttribute('class', kelas); induk.appendChild(e); return e; };
/** writes an attribute only when it has changed; most of a figure stands still most of the time */
const sa = (e: Element, k: string, v: string) => { const c = ((e as unknown as { _c?: Record<string, string> })._c ??= {}); if (c[k] !== v) { c[k] = v; e.setAttribute(k, v); } };
const at = (e: Element, o: Record<string, string | number>) => { for (const k in o) sa(e, k, String(o[k])); };

class Anggota {
  g: Element; e: Element; f: Element; t: Element; ujung: Element; luar?: Element; private gr?: Element; private pose = '';
  constructor(induk: Element, kelas: string, sambung: boolean, luar?: Element) {
    if (luar) this.luar = el('path', 'e', luar);
    this.g = el('g', kelas, induk);
    let st = '';
    if (sambung) { const i = id('s'); this.gr = el('linearGradient', '', this.g); at(this.gr, { id: i, gradientUnits: 'userSpaceOnUse' }); this.gr.innerHTML = '<stop offset=".15" class="se" stop-opacity="0"/><stop offset="1" class="se"/>'; st = `stroke:url(#${i})`; }
    this.e = el('path', 'e', this.g); if (st) this.e.setAttribute('style', st);
    this.f = el('path', 'b', this.g); this.t = el('path', 't', this.g); this.ujung = el('g', '', this.g);
  }
  isi(jenis: string, html: string) { if (this.pose !== jenis) { this.pose = jenis; this.ujung.setAttribute('class', jenis === 'kaki' ? 'kk' : 'tg'); this.ujung.innerHTML = html; } }
  set(P: Titik[]) {
    const d = kulit(P); sa(this.e, 'd', d); sa(this.f, 'd', d); if (this.luar) sa(this.luar, 'd', d);
    sa(this.t, 'd', teduh(P)); sa(this.t, 'stroke-width', f1(P[P.length >> 1][2] * 0.8));
    if (this.gr) { const a = P[0], b = P[Math.round(P.length * 0.34)]; at(this.gr, { x1: f1(a[0]), y1: f1(a[1]), x2: f1(b[0]), y2: f1(b[1]) }); }
  }
}

/** belakang: seen from behind, sitting with folded legs; the two numbers say how far the left and the right knee point outwards */
export interface Opsi { kelas?: string; S: number; hati?: boolean; belakang?: V }
export class Tokoh {
  jauh: SVGGElement; badan: SVGGElement; lengan: SVGGElement; kepala: SVGGElement; hati: SVGGElement;
  x = 0; y = 0; d = 1; S: number;
  private L: Record<'lj' | 'ld' | 'kj' | 'kd', Anggota>; private bE: Element; private bF: Element; private bT: Element; private gr: string; private grEl: Element; private K: Element; private M: Element[] = [];
  /** the groups go into the given parent in the usual order; a scene may put them in another order */
  constructor(induk: SVGElement, private o: Opsi) {
    this.S = o.S; const k = `tokoh ${o.kelas || ''}`; this.gr = id('t');
    const defs = el('defs', k, induk); this.grEl = el('linearGradient', '', defs); at(this.grEl, { id: this.gr, gradientUnits: 'userSpaceOnUse', x1: 0, x2: 0, y1: -140, y2: 2 }); this.grEl.innerHTML = '<stop class="s0"/><stop offset="1" class="s1"/>';
    const hd = id('h'), pp = id('p'), sr = id('r'), sh = id('q');
    defs.insertAdjacentHTML('beforeend', `<radialGradient id="${hd}" cx=".36" cy=".28" r=".82"><stop class="s0"/><stop offset=".5" class="s0"/><stop offset="1" class="s2"/></radialGradient><radialGradient id="${pp}"><stop class="sp" stop-opacity=".62"/><stop offset="1" class="sp" stop-opacity="0"/></radialGradient><radialGradient id="${sr}"><stop stop-color="#ff7aa2" stop-opacity=".75"/><stop offset=".4" stop-color="#ff7aa2" stop-opacity=".28"/><stop offset="1" stop-color="#ff7aa2" stop-opacity="0"/></radialGradient><linearGradient id="${sh}" x2="0" y2="1"><stop stop-color="#ffa3bf"/><stop offset="1" stop-color="#f4568a"/></linearGradient>`);
    const g = () => { const e = el('g', k, induk) as SVGGElement; e.style.setProperty('--isi', `url(#${this.gr})`); return e; };
    this.jauh = g(); this.badan = g(); this.kepala = g(); this.lengan = g(); this.hati = g();
    const luar = el('g', '', this.badan);
    const lj = new Anggota(this.jauh, o.belakang ? '' : 'jauh', false), kj = new Anggota(this.jauh, 'jauh', false);
    this.bE = el('path', 'e', luar);
    const pinggir = el('g', '', luar);
    this.bF = el('path', 'b', this.badan); this.bT = el('path', 't', this.badan);
    const kd = new Anggota(this.badan, '', true, pinggir), ld = new Anggota(this.lengan, '', true, pinggir);
    this.L = { lj, ld, kj, kd };
    if (o.belakang) { for (const e of [kj.g, kd.g, kd.luar!]) e.setAttribute('display', 'none'); this.sila(o.belakang, luar); }
    // head
    this.K = el('g', '', this.kepala);
    this.K.innerHTML = `<ellipse class="e" rx="23.5" ry="22.7"/><ellipse rx="23.5" ry="22.7" fill="url(#${hd})"/>`;
    if (!o.belakang) for (const [t, c] of [['ellipse', ''], ['ellipse', ''], ['path', 'g'], ['path', 'g'], ['ellipse', 'm'], ['ellipse', 'm'], ['circle', 'w'], ['circle', 'w'], ['path', 'g al'], ['path', 'g al'], ['path', 'g']] as const) { const e = el(t, c, this.K); if (!c) e.setAttribute('fill', `url(#${pp})`); this.M.push(e); }
    if (o.hati === false) this.hati.remove();
    else this.hati.insertAdjacentHTML('beforeend', `<g><g class="detak"><circle r="24" fill="url(#${sr})"/><g transform="scale(.15)"><path d="${HATI}" fill="url(#${sh})"/><ellipse cx="-17" cy="-15" rx="7" ry="4.6" transform="rotate(-34 -17 -15)" fill="#fff" fill-opacity=".6"/></g></g></g>`);
  }
  /** folded legs from behind: the thighs lead away to the raised knees, the foot of the other leg rests under each knee */
  private sila(L: V, luar: Element) {
    L.forEach((x, i) => {
      const q = i ? 1 : -1, d = kulit(tabung([q * 5.4, -7.4], [q * x, -10.4], [7.9, 6.5, 5.3]));
      el('path', 'e', luar).setAttribute('d', d); const f = el('path', 'b', this.badan); f.setAttribute('d', d); this.badan.insertBefore(f, this.bF);
      const k = el('g', 'jauh', this.jauh); k.innerHTML = `<g class="kk" transform="translate(${f1(q * (x - 13.4))} 0) scale(${(q * UK.F) / 100} ${UK.F / 100})">${KAKI.sisi}</g>`;
      // the fold between hip and thigh
      const g = id('s'); this.badan.insertAdjacentHTML('beforeend', `<linearGradient id="${g}" x2="0" y2="1"><stop class="se" stop-opacity="0"/><stop offset=".45" class="se" stop-opacity=".9"/><stop offset="1" class="se" stop-opacity=".55"/></linearGradient><path d="M${q * 9.8} -14.4Q${q * 13.2} -6.500 ${q * 9.4} -.3" fill="none" stroke="url(#${g})" stroke-width="1.05" stroke-linecap="round"/>`);
    });
  }
  /** where the heart is, in the units of the parent */
  titikHati(P: Pose): V { const c = lv(P.n, P.p, 0.32), z = this.S / 100; return [this.x + (c[0] + 1.8) * z * this.d, this.y + c[1] * z]; }
  set(P: Pose, kedip = 0) {
    const z = this.S / 100, T = `translate(${f1(this.x)} ${f1(this.y)}) scale(${(z * this.d).toFixed(4)} ${z.toFixed(4)})`;
    for (const g of [this.jauh, this.badan, this.lengan, this.kepala, this.hati]) sa(g, 'transform', T);
    // legs
    if (!this.o.belakang) for (const q of ['kj', 'kd'] as const) {
      const k = P[q], F = UK.F, th = k.th, c = Math.cos(th), s = Math.sin(th), px = 0.445 * F, ax = -px, ay = -0.3 * F, A: V = th > 0 ? [k.x + px + ax * c - ay * s, k.y + ax * s + ay * c] : [k.x, k.y - 0.3 * F];
      const [E, Z] = sendi(P.p, A, UK.paha, UK.paha, -1), a = this.L[q];
      a.set(alur(P.p, E, Z, [6.6, 4.6, 3.0], 0.24));
      a.isi('kaki', `<g class="${q === 'kj' ? 'kakij' : ''}">${KAKI.sisi}<path class="f" d="M-11.2-50H10.8L10.4-39Q11-35 13-33L-12.600-30Q-11.500-36-11.200-50Z"/></g>`);
      const dx = Z[0] - A[0], dy = Z[1] - A[1], r = (th * 180) / Math.PI;
      sa(a.ujung, 'transform', `translate(${f1(k.x + dx)} ${f1(k.y + dy)}) rotate(${f1(r)} ${f1(px)} 0) scale(${F / 100})`);
    }
    // arms
    for (const q of ['lj', 'ld'] as const) {
      const k = P[q], [E, Z] = sendi(k.S, k.H, ...(k.l || [UK.atas, UK.bawah] as V), k.s), a = this.L[q], w = Math.atan2(Z[1] - E[1], Z[0] - E[0]) + k.da, u = (UK.telapak * (k.u || 1)) / 100;
      a.set(alur(k.S, E, Z, [4.0, 3.4, 2.65], 0.34));
      a.isi(k.pose, TANGAN[k.pose] + '<path class="f" d="M-14-26A29 29 0 0 0-14 26L14 25A25 25 0 0 0 14-25Z"/>');
      sa(a.ujung, 'transform', `translate(${f1(Z[0])} ${f1(Z[1])}) rotate(${f1((w * 180) / Math.PI)}) scale(${u.toFixed(4)} ${(u * k.m).toFixed(4)})`);
    }
    const B: Titik[] = [[...P.n, 4.4], [...lv(P.n, P.p, 0.17), 7.6], [...lv(P.n, P.p, 0.36), 8.2], [...lv(P.n, P.p, 0.55), 8.6], [...lv(P.n, P.p, 0.8), 8.9], [...P.p, 9]] as Titik[], blk = this.o.belakang, d = blk ? punggung(P.n, P.p) : kulit(B);
    sa(this.bE, 'd', d); sa(this.bF, 'd', d); sa(this.bT, 'd', blk ? halus([0.46, 0.6, 0.74, 0.86].map((k) => lv(P.n, P.p, k))) : teduh(B)); sa(this.bT, 'stroke-width', blk ? '1.7' : '6');
    sa(this.K, 'transform', `translate(${f1(P.k[0])} ${f1(P.k[1])}) rotate(${f1((P.ht * 180) / Math.PI)})`);
    const h = lv(P.n, P.p, 0.32); const he = this.hati.firstElementChild; if (he) sa(he, 'transform', `translate(${f1(h[0] + 1.8)} ${f1(h[1])})`);
    this.at_ = P; if (!this.o.belakang) this.muka(P.muka, kedip);
  }
  at_?: Pose;
  private muka(m: Muka, kedip: number) {
    const R = UK.kepala, sd = (u: number) => cl(u * 0.9 + m.yaw * 0.62, -1.5, 1.5), px = (u: number) => R * Math.sin(sd(u)), sk = (u: number) => Math.max(0.25, Math.cos(sd(u))), py = m.pitch * R * 0.16, [p1, p2, t1, t2, o1, o2, w1, w2, a1, a2, mu] = this.M;
    const b = cl(m.buka * (1 - kedip));
    for (const [s, p, t, o, w, a] of [[-1, p1, t1, o1, w1, a1], [1, p2, t2, o2, w2, a2]] as [number, ...Element[]][]) {
      const k = sk(s * 0.4), ex = px(s * 0.4), ey = R * 0.08 + py, gx = m.px * R * 0.03, gy = m.py * R * 0.03;
      at(p, { cx: f1(px(s * 0.62)), cy: f1(R * 0.3 + py), rx: f1(R * 0.25 * sk(s * 0.62)), ry: f1(R * 0.17), opacity: m.merah });
      const buka = b >= 0.34; sa(o, 'display', buka ? '' : 'none'); sa(w, 'display', buka ? '' : 'none'); sa(t, 'display', buka && b > 0.86 ? 'none' : '');
      if (!buka) { const q = R * 0.125 * k, e = R * 0.06; sa(t, 'd', `M${f1(ex - q)} ${f1(ey - e * 0.2)}Q${f1(ex)} ${f1(ey + e * 1.9)} ${f1(ex + q)} ${f1(ey - e * 0.2)}`); }
      else {
        at(o, { cx: f1(ex + gx), cy: f1(ey + gy), rx: f1(R * 0.062 * Math.max(0.6, k)), ry: f1(R * 0.098 * b) }); at(w, { cx: f1(ex + gx + R * 0.018), cy: f1(ey + gy - R * 0.036 * b), r: 0.55 });
        const T = R * 0.098 * b; sa(t, 'd', `M${f1(ex - s * R * 0.095 * k)} ${f1(ey - T - R * 0.018)}Q${f1(ex + s * R * 0.03 * k)} ${f1(ey - T - R * 0.03)} ${f1(ex + s * R * 0.105 * k)} ${f1(ey - T + R * 0.024)}`);
      }
      const by = ey - R * 0.25; at(a, { d: `M${f1(ex - s * R * 0.09 * k)} ${f1(by - R * 0.075 * m.alis)}Q${f1(ex)} ${f1(by - R * 0.045)} ${f1(ex + s * R * 0.1 * k)} ${f1(by + R * 0.035 * m.alis)}`, opacity: cl(m.alis * 2) });
    }
    const mx = px(0), my = R * 0.36 + py, mw = R * (0.085 + 0.03 * Math.abs(m.senyum)) * sk(0);
    sa(mu, 'd', `M${f1(mx - mw)} ${f1(my - m.senyum * R * 0.018)}Q${f1(mx)} ${f1(my + m.senyum * R * 0.075)} ${f1(mx + mw)} ${f1(my - m.senyum * R * 0.018)}`);
  }
}
/** a soft blink now and then */
export const kedip = (t: number, s = 0) => { const p = 3.4, i = Math.floor((t + s) / p), u = t + s - i * p - 0.9 - 1.3 * Math.abs(Math.sin(i * 12.9)); return u > 0 && u < 0.26 ? Math.sin((Math.PI * u) / 0.26) : 0; };

// ---------- poses ----------
const MUKA: Muka = { yaw: 0.4, pitch: 0.1, buka: 0.9, senyum: 0.5, alis: 0, merah: 0.6, px: 0, py: 0 };
export const muka = (o: Partial<Muka>): Muka => ({ ...MUKA, ...o });
export function berdiri(t: number, o: Partial<Pose> = {}): Pose {
  const b = 0.55 * Math.sin(t * 1.7), n: V = [1, -103.4 + b * 0.6];
  return { p: [0, -65.3], n, k: [2.5, -125.7 + b], ht: 0.03 * Math.sin(t * 0.8), muka: MUKA,
    lj: { S: [n[0] + 1.6, n[1] + 6], H: [7.5, -58.2 + b * 0.4], s: 1, pose: 'santai', da: 0.05, m: -1 }, ld: { S: [n[0] - 2.2, n[1] + 6], H: [-1.5, -56.9 + b * 0.4], s: 1, pose: 'santai', da: 0.05, m: -1 },
    kj: { x: 5, y: -1.6, th: 0 }, kd: { x: -4, y: 0, th: 0 }, ...o };
}
/** walking, seen from the side. ph counts double steps; one double step is LANGKAH long */
export const LANGKAH = 58;
export function berjalan(ph: number, t: number, o: Partial<Pose> = {}): Pose {
  const kaki = (q: number): Kaki => {
    const u = q - Math.floor(q), D = 0.6, L = LANGKAH * D;
    if (u < D) { const k = u / D; return { x: L * (0.5 - k), y: 0, th: k > 0.72 ? 0.5 * sm((k - 0.72) / 0.28) : 0 }; }
    const k = (u - D) / (1 - D), e = sm(k); return { x: L * (-0.5 + e), y: -4.6 * Math.sin(Math.PI * k), th: 0.5 * (1 - e) + 0.12 * Math.sin(Math.PI * k) };
  };
  const a = kaki(ph), b = kaki(ph + 0.5), up = 0.7 * Math.cos(ph * 4 * Math.PI), n: V = [2.2, -100.6 + up], ay = 1.05;
  const tg = (x: number, s0: number): Lengan => { const w = (x * ay) / 42, q = 0.3 + 0.35 * Math.max(0, w), S: V = [n[0] + s0, n[1] + 6]; const E: V = [S[0] + 21.2 * Math.sin(w), S[1] + 21.2 * Math.cos(w)]; return { S, H: [E[0] + 20.2 * Math.sin(w + q), E[1] + 20.2 * Math.cos(w + q)], s: 1, pose: 'santai', da: 0.05, m: -1 }; };
  return { p: [0, -62.2 + up], n, k: [5, -122.9 + up], ht: 0.03 + 0.02 * Math.sin(t * 1.3), muka: MUKA, kd: a, kj: b, ld: tg(b.x, -1.4), lj: tg(a.x, 1.4), ...o };
}
/** sitting on the ground, knees up, arms around the knees */
export function duduk(t: number, o: Partial<Pose> = {}, b0 = 0): Pose {
  const b = 0.6 * Math.sin(t * 1.5 + b0), p: V = [-13, -8.6], n: V = [-6.5, -46.6 + b * 0.5];
  return { p, n, k: [-0.5, -69.2 + b], ht: 0.03 * Math.sin(t * 0.7 + b0), muka: MUKA,
    lj: { S: [n[0] + 2.4, n[1] + 6], H: [19.5, -20 + b * 0.2], s: -1, pose: 'rangkul', da: 0.35, m: 1 }, ld: { S: [n[0] - 1.6, n[1] + 6.4], H: [15.5, -23 + b * 0.2], s: 1, pose: 'rangkul', da: 0.25, m: -1 },
    kj: { x: 27, y: -1.4, th: 0 }, kd: { x: 22, y: 0, th: 0 }, ...o };
}
