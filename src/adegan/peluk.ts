// 2. The porch. Hold the heart: the yellow friend walks closer, and they hug.
import { acak, awan, bukit, cl, cuci, f1, kabur, lapis, lerp, lg, rumput, sm, tenang } from '../alat';
import { cahayaNaik } from '../partikel';
import { berdiri, berjalan, campur, kedip, LANGKAH, muka, Tokoh, type Pose } from '../tokoh';
import type { Adegan } from '../main';

const TINTA = '#15143c', st = `stroke="${TINTA}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"`;
const rumah = (x: number, y: number, s: number, c: string, a: string, n: string) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-40 0V-34H40V0Z" fill="${c}"/><path d="M-50-32L0-66L50-32Z" fill="${a}"/><rect x="-26" y="-25" width="13" height="13" fill="${n}"/><rect x="8" y="-25" width="13" height="13" fill="${n}"/></g>`;
const pohon = (x: number, y: number, s: number, c: string, d: string) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-5 4L-3-60H3L5 4Z" fill="${d}"/><path d="M-46-62Q-60-96-32-108Q-34-142 2-142Q36-144 36-110Q62-98 46-66Q26-46 0-54Q-28-44-46-62Z" fill="${c}"/></g>`;
export { pohon, rumah };

function atap(): string {
  const g = lg([[0, '#7d4454'], [1, '#592f4d']]), k = lg([[0, '#5a3a5c'], [1, '#3a2549']]); let s = `<defs>${g[0]}${k[0]}</defs><rect y="-3" width="1600" height="26" fill="${k[1]}" ${st}/><path d="M0 22H1600V84H0Z" fill="${g[1]}"/><g stroke="#3b1f3c" stroke-opacity=".5" stroke-width="2.4">`;
  for (let x = 20; x < 1600; x += 46) s += `<path d="M${x} 24L${f1(x + (x - 800) * 0.03)} 84"/>`; s += `</g><path d="M0 50Q800 58 1600 50" stroke="#3b1f3c" stroke-opacity=".4" stroke-width="2" fill="none"/>`;
  let d = 'M0 82'; for (let x = 0; x < 1600; x += 80) d += `Q${x + 40} 122 ${x + 80} 82`; s += `<path d="${d}V76H0Z" fill="#8f4d57" ${st}/><path d="${d.replace(/ 122 /g, ' 112 ')}" fill="none" stroke="#e7a26d" stroke-width="2.4" stroke-opacity=".8"/>`;
  for (const x of [330, 1270]) s += `<path d="M${x - 15} 96V850H${x + 15}V96Z" fill="${k[1]}" ${st}/><path d="M${x - 26} 846H${x + 26}V870H${x - 26}Z" fill="#3a2549" ${st}/>`;
  return s;
}
const gantung = () => { const g = lg([[0, '#c8705c'], [1, '#8a4455']]); return `<defs>${g[0]}</defs><g class="gantung">${kabur(100, 150, 100, 100, '#ffc677', 0.75)}<path d="M100 0V92" stroke="#2c1a3a" stroke-width="4"/><path d="M86 92H114L118 106H82Z" fill="#4c2a45" ${st}/><circle cx="100" cy="146" r="21" fill="#fff0bd"/><path d="M82 106Q50 112 40 146Q100 160 160 146Q150 112 118 106Z" fill="${g[1]}" ${st}/><path d="M42 146Q100 160 158 146" stroke="#ffe3a0" stroke-width="3" fill="none"/></g>`; };

export const peluk: Adegan = (el) => {
  const seni = el.querySelector<HTMLElement>('.seni')!, T1 = lg([[0, '#3c3a7e'], [1, '#25275f']]), T2 = lg([[0, '#4a3f7c'], [0.5, '#2d2a62'], [1, '#26265e']]), r = acak(3);
  let rmh = ''; for (let i = 0; i < 15; i++) rmh += rumah(40 + i * 108 + r() * 40, 150 - 22 * Math.sin(i * 0.9) + r() * 10, 0.62 + r() * 0.3, '#2b2a66', '#23225a', i % 4 ? '#ffc987' : '#4a4688');
  let phn = ''; for (const [x, s] of [[70, 1.5], [230, 1.1], [420, 0.95], [585, 0.7], [1010, 0.72], [1150, 1.05], [1360, 1.3], [1540, 1.6]]) phn += pohon(x, 200, s, '#25275f', '#1b1b4c');
  seni.innerHTML = lapis(`<defs>${T1[0]}</defs>${bukit(1600, 420, (x) => 120 - 60 * Math.sin(x * 0.0042 + 1) - 16 * Math.sin(x * 0.011), '#3a3980')}${bukit(1600, 420, (x) => 158 - 26 * Math.sin(x * 0.006), T1[1])}${rmh}`, 1600, 420, { y: 505, p: -26 })
    + lapis(phn, 1600, 220, { y: 585, p: -12 })
    + lapis(`<defs>${T2[0]}</defs>${bukit(1600, 300, (x) => 34 + 9 * Math.sin(x * 0.007), T2[1], TINTA)}${cuci(1600, 260, 8, ['#7a5aa0', '#151542'], 0.2, 9)}${kabur(800, 110, 330, 52, '#ffbe7a', 0.34)}${rumput(210, 1600, (x) => 34 + 9 * Math.sin(x * 0.007), 210, ['#5a5599', '#7b629c', '#1d1d50'], 4)}`, 1600, 320, { y: 755 })
    + lapis(kabur(450, 450, 450, 450, '#ff9fae', 0.62) + kabur(450, 450, 230, 230, '#ffd9a8', 0.6), 900, 900, { x: 0, y: 275, kelas: 'pijar' })
    + lapis('<g id="pel-bay"></g><g id="pel-tokoh"></g>', 760, 560, { y: 345, kelas: 'orang' })
    + lapis(kabur(300, 300, 300, 300, '#ff8fa8', 0.4), 600, 600, { x: 10, y: 345, kelas: 'pijar' })
    + lapis(atap(), 1600, 900, { p: 0 }) + lapis(gantung(), 200, 260, { y: 70 })
    + lapis(awan(1600, 260, 12, '#3f3a80', '#352f78'), 1600, 320, { b: -200, p: 10 });
  const g = seni.querySelector('#pel-tokoh') as SVGGElement, bay = seni.querySelector('#pel-bay')!, S = 296, TX = 340, TY = 500;
  bay.innerHTML = kabur(0, 0, 100, 13, '#0d0c33', 0.75) + kabur(0, 0, 90, 12, '#0d0c33', 0.7); const [bw, bk] = Array.from(bay.querySelectorAll('ellipse'));
  const W = new Tokoh(g, { S }), K = new Tokoh(g, { S: S * 0.84, kelas: 'kuning' });
  // the order that makes the arms go around each other
  g.append(W.jauh, K.jauh, W.badan, K.badan, K.hati, W.lengan, K.kepala, W.kepala, W.hati, K.lengan);
  W.x = TX; W.y = TY; K.y = TY + 5; K.d = -1;
  const hW: Partial<Pose> = { p: [-1.5, -64], n: [3.5, -101.6], k: [2.5, -125], ht: 0.2, muka: muka({ yaw: 0.42, pitch: 0.5, buka: 0, senyum: 1, merah: 1 }),
    ld: { S: [1.2, -95.5], H: [25.5, -75], s: 1, pose: 'rangkul', da: 0.3, m: -1 }, lj: { S: [5, -95.5], H: [23, -68], s: 1, pose: 'rangkul', da: 0.1, m: -1 }, kj: { x: 7, y: -1.4, th: 0 }, kd: { x: -4, y: 0, th: 0 } };
  const hK: Partial<Pose> = { p: [-1, -64], n: [5.5, -101.4], k: [1.2, -123.6], ht: 0.12, muka: muka({ yaw: 0.5, pitch: 0.2, buka: 0, senyum: 1, merah: 1 }),
    ld: { S: [3, -95], H: [27, -76], s: 1, pose: 'rangkul', da: 0.3, m: -1 }, lj: { S: [6.5, -95], H: [24, -88], s: 1, pose: 'rangkul', da: 0.1, m: 1 }, kj: { x: 6, y: -1.4, th: 0 }, kd: { x: -5, y: 0, th: 0 } };
  // hold, tap or Enter
  const b = document.querySelector<HTMLButtonElement>('#hati')!; let isi = 0, tahan = false, sendiri = false, t0 = 0, selesai = false, jl = 0, dek = 0, ph = 0, v = 0, kini = performance.now();
  b.innerHTML = '<svg viewBox="-52 -52 104 104" aria-hidden="true"><circle class="undang" r="44" fill="none" stroke="#ffc4d3" stroke-width="2.5"/><circle class="cincin" r="44" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="5"/><circle class="cincin" r="44" fill="none" stroke="#ffb3c7" stroke-width="6" stroke-linecap="round" pathLength="100" stroke-dasharray="0 200" transform="rotate(-90)"/></svg>';
  const cin = b.querySelectorAll('.cincin')[1];
  b.addEventListener('contextmenu', (e) => e.preventDefault());
  b.addEventListener('pointerdown', (e) => { if (e.button) return; tahan = true; t0 = performance.now(); });
  const lepas = () => { if (!tahan) return; tahan = false; if (!selesai) isi += Math.min(0.5, (performance.now() - Math.max(kini, t0)) / 1000) / 2; if (performance.now() - t0 < 260) sendiri = true; };
  for (const e of ['pointerup', 'pointercancel', 'pointerleave']) b.addEventListener(e, lepas);
  b.addEventListener('click', (e) => { if (e.detail === 0) sendiri = true; });
  const peluklah = () => {
    selesai = true; el.classList.add('sudah-jadi'); b.tabIndex = -1; try { navigator.vibrate?.([30, 70, 45]); } catch { /* not supported */ }
    const q = b.getBoundingClientRect(), a = () => cahayaNaik(q.left + 60, q.top + 70, 30, 300); a(); setTimeout(a, 1700);
  };
  return (t, dt) => {
    const lalu = kini; kini = performance.now(); const d = Math.min(0.5, (kini - Math.max(lalu, tahan ? t0 : 0)) / 1000); // real time, also on slow phones
    if (!selesai) { if (tahan) isi += d / 2; else if (sendiri) isi += d / 4.2; if (isi >= 1) { isi = 1; peluklah(); } cin.setAttribute('stroke-dasharray', `${f1(isi * 100)} 200`); }
    // the friend follows the ring with calm steps and finishes the last step when the visitor lets go
    const lama = jl; jl += (cl(isi * 1.02) - jl) * (tenang ? 1 : 1 - Math.exp(-dt * 3.2)); const X = (k: number) => lerp(192, 96, k); K.x = TX + X(jl) - (tenang ? 0 : 0);
    const langkah = Math.abs(X(jl) - X(lama)); ph += langkah / ((LANGKAH * K.S) / 100); v += (cl(langkah / Math.max(dt, 0.001) / 22) - v) * (1 - Math.exp(-dt * 7));
    dek += ((selesai ? 1 : 0) - dek) * (tenang ? 1 : 1 - Math.exp(-dt * 1.9)); const h = sm(dek);
    K.x = lerp(K.x, TX + 74, h); const mp = muka({ yaw: 0.45, buka: 0.95 * (1 - kedip(t, 1.4)), senyum: 0.8, merah: 0.8 });
    const br = Math.sin(t * 1.5) * 0.5, na = (P: Partial<Pose>): Pose => ({ ...berdiri(t), ...P, n: [P.n![0], P.n![1] + br * 0.5], k: [P.k![0], P.k![1] + br] });
    const pw = berdiri(t, { muka: muka({ yaw: lerp(0.08, 0.5, sm(jl * 1.6)), pitch: 0.1, buka: 0.92 * (1 - kedip(t)), senyum: lerp(0.12, 0.85, jl), alis: lerp(0.55, 0, jl), merah: lerp(0.5, 0.9, jl) }) });
    W.set(campur(pw, na(hW), h)); K.set(campur(campur(berdiri(t + 1, { muka: mp }), berjalan(ph, t, { muka: mp }), sm(v)), na(hK), h));
    for (const [e, q, w] of [[bw, W, 100], [bk, K, 86]] as const) { e.setAttribute('cx', f1(q.x)); e.setAttribute('cy', f1(q.y + 2)); e.setAttribute('rx', String(w)); }
    if (!selesai) { const [hx, hy] = W.titikHati(pw); b.style.left = `calc(50% + var(--u)*${f1(hx - 380)})`; b.style.top = `calc(var(--u)*${f1(hy + 345)})`; }
  };
};
