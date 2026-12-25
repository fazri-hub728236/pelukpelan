// Small drawing helpers. All pictures are strings of SVG in "scene units": the first screen is 900 units high.
export type V = [number, number];
export const cl = (x: number, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const sm = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
export const lv = (a: V, b: V, k: number): V => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
export const f1 = (v: number) => String(Math.round(v * 10) / 10);
export const acak = (seed: number) => { let s = seed * 7919 + 13; return () => { s = (s * 16807) % 2147483647; return (s & 0xfffffff) / 0x10000000; }; };
export const tenang = matchMedia('(prefers-reduced-motion: reduce)').matches;

let n = 0;
export const id = (p = 'i') => p + ++n;
const stops = (s: [number, string, number?][]) => s.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a === undefined ? '' : ` stop-opacity="${a}"`}/>`).join('');
/** vertical (default) linear gradient, returns [definition, url] */
export const lg = (s: [number, string, number?][], x2 = 0, y2 = 1): [string, string] => { const i = id('l'); return [`<linearGradient id="${i}" x2="${x2}" y2="${y2}">${stops(s)}</linearGradient>`, `url(#${i})`]; };
export const rg = (s: [number, string, number?][]): [string, string] => { const i = id('r'); return [`<radialGradient id="${i}">${stops(s)}</radialGradient>`, `url(#${i})`]; };

/** smooth curve through points */
export function halus(P: V[], tutup = false, k = 1 / 6): string {
  const N = P.length, at = (i: number) => (tutup ? P[(i + N) % N] : P[cl(i, 0, N - 1)]);
  let d = `M${f1(P[0][0])} ${f1(P[0][1])}`;
  for (let i = 0; i < (tutup ? N : N - 1); i++) {
    const a = at(i - 1), b = at(i), c = at(i + 1), e = at(i + 2);
    d += `C${f1(b[0] + (c[0] - a[0]) * k)} ${f1(b[1] + (c[1] - a[1]) * k)} ${f1(c[0] - (e[0] - b[0]) * k)} ${f1(c[1] - (e[1] - b[1]) * k)} ${f1(c[0])} ${f1(c[1])}`;
  }
  return d + (tutup ? 'Z' : '');
}
/** soft light or shadow */
export const kabur = (x: number, y: number, rx: number, ry: number, c: string, a = 1) => {
  const [d, u] = rg([[0, c, a], [0.45, c, a * 0.45], [1, c, 0]]);
  return `${d}<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(rx)}" ry="${f1(ry)}" fill="${u}"/>`;
};
/** watercolour blooms: uneven light and dark pools of paint */
export function cuci(w: number, h: number, seed: number, c: [string, string], a = 0.12, jml = 9): string {
  const r = acak(seed); let s = '';
  const g = c.map((q) => rg([[0, q, a], [0.5, q, a * 0.7], [0.8, q, a * 0.3], [1, q, 0]]));
  s += g[0][0] + g[1][0];
  for (let i = 0; i < jml; i++) s += `<ellipse cx="${f1(r() * w)}" cy="${f1(r() * h)}" rx="${f1(w * (0.08 + 0.14 * r()))}" ry="${f1(h * (0.12 + 0.2 * r()))}" transform="rotate(${f1(r() * 40 - 20)} ${f1(w / 2)} ${f1(h / 2)})" fill="${g[i % 2][1]}"/>`;
  return s;
}
/** a hill line from left to right, closed at the bottom */
export function bukit(w: number, h: number, y: (x: number) => number, fill: string, garis = ''): string {
  const P: V[] = []; for (let x = -40; x <= w + 40; x += w / 20) P.push([x, y(x)]);
  const d = halus(P);
  return `<path d="${d}V${h + 20}H-40Z" fill="${fill}"/>` + (garis ? `<path d="${d}" fill="none" stroke="${garis}" stroke-width="2.4" stroke-opacity=".55"/>` : '');
}
/** a bank of painted clouds; the lower edge dissolves */
export function awan(w: number, h: number, seed: number, atas: string, bawah: string, a = 1): string {
  const r = acak(seed), [d, u] = lg([[0, atas, a], [0.72, bawah, a], [1, bawah, 0]]);
  let x = -80, p = `M-80 ${h}V${h * 0.4}`;
  while (x < w + 60) { const b = 90 + r() * 150, y = h * (0.26 + 0.2 * r()), t = b * (0.32 + 0.2 * r()); p += `C${f1(x + b * 0.05)} ${f1(y - t)} ${f1(x + b * 0.95)} ${f1(y - t * (0.7 + 0.5 * r()))} ${f1(x + b)} ${f1(h * (0.3 + 0.12 * r()))}`; x += b; }
  return `<defs>${d}</defs><path d="${p}V${h}Z" fill="${u}"/>`;
}
export function rumput(n: number, w: number, y: (x: number) => number, dalam: number, warna: string[], seed: number, t = 16): string {
  const r = acak(seed), D = warna.map(() => '');
  for (let i = 0; i < n; i++) { const x = r() * w, v = r(), Y = y(x) + 6 + v * dalam, H = t * (0.5 + 0.9 * v) * (0.7 + 0.6 * r()), s = (r() - 0.4) * H * 0.7; D[i % warna.length] += `M${f1(x)} ${f1(Y)}q${f1(s * 0.2)} ${f1(-H * 0.6)} ${f1(s)} ${f1(-H)}`; }
  return D.map((d, i) => `<path d="${d}" fill="none" stroke="${warna[i]}" stroke-width="2.2" stroke-linecap="round" stroke-opacity=".7"/>`).join('');
}
export const svg = (w: number, h: number, isi: string, kelas = '', gaya = '') => `<svg class="${kelas}" viewBox="0 0 ${w} ${h}" style="${gaya}" focusable="false" aria-hidden="true">${isi}</svg>`;
/** a layer placed in scene units; x is measured from the middle of the screen, y from the top (or b from the bottom); p = parallax in units */
export function lapis(isi: string, w: number, h: number, o: { x?: number; y?: number; b?: number; p?: number; kelas?: string } = {}): string {
  const u = (v: number) => `calc(var(--u)*${f1(v)})`;
  return `<div class="lapis ${o.kelas || ''}"${o.p ? ` data-p="${o.p}"` : ''} style="left:50%;margin-left:${u((o.x || 0) - w / 2)};${o.b !== undefined ? `bottom:${u(o.b)}` : `top:${u(o.y || 0)}`};width:${u(w)};height:${u(h)}">${isi.startsWith('<svg') || isi.startsWith('<div') || isi.startsWith('<i') ? isi : svg(w, h, isi)}</div>`;
}
export const HATI = 'M0 34C-11 25-36 6-36-13C-36-27-26-35-17-35C-9-35-3-31 0-24C3-31 9-35 17-35C26-35 36-27 36-13C36 6 11 25 0 34Z';
