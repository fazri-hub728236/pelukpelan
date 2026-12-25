// 3. A thought on paper becomes a bird. The text only lives in the text field and in this picture:
// it is never stored, never sent, never logged, and it is gone when the bird is gone.
import { gsap } from 'gsap';
import { awan, bukit, cuci, f1, kabur, lapis, lerp, lg, rumput, sm, tenang } from '../alat';
import { besarBurung, gambarBurung, lipatan } from '../burung';
import { cahayaNaik } from '../partikel';
import { duduk, kedip, muka, Tokoh } from '../tokoh';
import type { Adegan } from '../main';

const b0 = (a: number, h: number) => h / a;

/** the visitor made a bird on this visit (kept in memory only, without the words) */
export const tamu = { burung: false };

export const lepas: Adegan = (el) => {
  const seni = el.querySelector<HTMLElement>('.seni')!, B1 = lg([[0, '#6d5098'], [1, '#4c3f85']]), B2 = lg([[0, '#54468c'], [1, '#362f72']]), y1 = (x: number) => 70 - 34 * Math.sin(x * 0.0044 + 0.6), y2 = (x: number) => 60 - 26 * Math.sin(x * 0.0036 + 0.9);
  seni.innerHTML = lapis(kabur(420, 420, 420, 420, '#ffd9b0', 0.42) + kabur(420, 420, 170, 170, '#fff0d2', 0.55), 840, 840, { x: 330, y: -260, p: 40, kelas: 'cahaya' })
    + lapis(awan(1600, 200, 31, '#8a6db0', '#7a5fa4', 0.4), 1600, 200, { y: 170, p: 46 }) + lapis(awan(1600, 170, 37, '#9c7ab4', '#8566a6', 0.34), 1600, 170, { y: 420, p: 24 })
    + lapis(`<defs>${B1[0]}</defs>${bukit(1600, 400, y1, B1[1])}`, 1600, 400, { b: -20, p: -20 })
    + lapis(`<defs>${B2[0]}</defs>${bukit(1600, 300, y2, B2[1], '#231f58')}${cuci(1600, 280, 14, ['#9a6fae', '#2a2560'], 0.22, 9)}${rumput(240, 1600, y2, 200, ['#8a6cae', '#6f5a9f', '#2f2968'], 6)}${kabur(790, 116, 90, 12, '#1b184a', 0.6)}${kabur(890, 120, 80, 11, '#1b184a', 0.55)}`, 1600, 300, { b: -40 })
    + lapis('<g id="lep-tokoh"></g>', 420, 240, { b: 138, kelas: 'orang' })
    + lapis(awan(1600, 240, 17, '#6a4f94', '#6b4c90'), 1600, 320, { b: -210, p: 10 });
  const g = seni.querySelector('#lep-tokoh') as SVGGElement, W = new Tokoh(g, { S: 168 }), K = new Tokoh(g, { S: 144, kelas: 'kuning' }); W.x = 172; W.y = 226; K.x = 292; K.y = 232; K.d = -1;
  const T = document.querySelector<HTMLTextAreaElement>('#pikiran')!, b = document.querySelector<HTMLButtonElement>('#lepaskan')!, kertas = el.querySelector<HTMLElement>('.kertas')!, sudah = el.querySelector<HTMLElement>('.sudah')!, hit = el.querySelector<HTMLElement>('.hitung')!;
  let lihat = 0, arah = 0, terbang = false;
  T.addEventListener('input', () => { hit.textContent = T.value.length > 150 ? `${T.value.length}/200` : ''; if (sudah.textContent && T.value) sudah.classList.remove('ada'); });
  b.addEventListener('click', () => { if (terbang) return; const kata = T.value.trim(); if (!kata) { T.focus(); return; } terbang = true; T.blur(); sudah.classList.remove('ada'); setTimeout(() => lipat(kata), 320); });

  function baris(s: string, w: number): string[] { const c = document.createElement('canvas').getContext('2d')!; c.font = '18px Atkinson, sans-serif'; const L: string[] = []; let q = ''; for (const k of s.split(/\s+/)) { const n = q ? q + ' ' + k : k; if (c.measureText(n).width > w && q) { L.push(q); q = k; } else q = n; } if (q) L.push(q); return L.slice(0, 7); }
  function lipat(kata: string) {
    const r = kertas.getBoundingClientRect(), a = r.width / 2, h = r.height / 2, P = { k: 0, x: r.left + a, y: r.top + h, s: 1, r: -0.7, f: 1, kata: 1, o: 1 }, z0 = Math.min(1, 95 / h);
    const L = document.createElement('div'); L.className = 'lembar'; L.setAttribute('aria-hidden', 'true'); L.innerHTML = '<svg><g class="p"><g class="q"></g><g class="t" fill="#3a1838" font-family="Atkinson,sans-serif" font-size="18"></g></g></svg>'; el.appendChild(L);
    const gp = L.querySelector('.p')!, gq = L.querySelector('.q')!, gt = L.querySelector<SVGGElement>('.t')!;
    const B = baris(kata, r.width - 44), cy = -h + 33 + (B.length - 1) * 15, SK = [1, 0.84 * b0(a, h), 0.3, 0.2, 0.15]; for (const [i, q] of B.entries()) { const e = document.createElementNS('http://www.w3.org/2000/svg', 'text'); e.setAttribute('x', f1(-a + 21)); e.setAttribute('y', f1(-h + 39 + i * 30)); e.textContent = q; gt.appendChild(e); }
    const zb = besarBurung(h * 0.98);
    const gambar = () => {
      gp.setAttribute('transform', `translate(${f1(P.x)} ${f1(P.y)}) rotate(${f1(P.r)}) scale(${(P.s).toFixed(3)})`); gp.setAttribute('opacity', f1(P.o * 10) === '0' ? '0' : P.o.toFixed(2));
      gq.innerHTML = P.k < 4 ? lipatan(P.k, a, h) : `<g transform="scale(${zb.toFixed(3)})">${gambarBurung(P.f)}</g>`;
      // the words stay on the sheet, get smaller with every fold, and end as faint lines on the wing
      const q = sm(P.k / 3.4), i = Math.min(3, Math.floor(P.k)), e = sm(P.k - i), ke = (A: number[]) => lerp(A[i], A[i + 1], e), z = ke(SK), w = ke([0, 0, -45, -45, 66]), c = Math.cos((w * Math.PI) / 180), n = Math.sin((w * Math.PI) / 180), oy = cy * z * Math.min(1, P.k);
      gt.setAttribute('transform', `translate(${f1(ke([0, 0, 0, h * 0.12, -10 * zb]) + oy * n)} ${f1((P.k < 4 ? ke([0, 0, h * 0.5, h * 0.42, -28 * zb]) : -28 * zb * P.f) - oy * c)}) rotate(${f1(w)}) scale(${z.toFixed(3)})`);
      gt.setAttribute('opacity', (P.kata * lerp(1, 0.55, q)).toFixed(2));
    };
    const beres = () => { L.remove(); T.value = ''; hit.textContent = ''; terbang = false; tamu.burung = true; el.classList.remove('terbang'); sudah.textContent = 'Sudah. Kamu boleh istirahat sebentar.'; requestAnimationFrame(() => sudah.classList.add('ada')); arah = 0; };
    gambar(); el.classList.add('terbang'); T.value = ''; arah = 1;
    const j = gsap.timeline({ onUpdate: gambar, onComplete: beres });
    if (tenang) { P.k = 4; P.kata = 0.5; P.s = 0.8; P.o = 0; j.to(P, { o: 1, duration: 0.8 }).to(P, { kata: 0, duration: 1 }).to(P, { o: 0, duration: 1.2 }, '+=.6'); return; }
    for (let i = 1; i <= 4; i++) j.to(P, { k: i, duration: i === 4 ? 1.5 : 1.05, ease: 'sine.inOut' }, i === 1 ? 0.15 : '>.1');
    const W0 = innerWidth, H0 = innerHeight, tx = Math.min(W0 * 0.84, W0 / 2 + 420), ty = H0 * 0.06;
    j.to(P, { r: 0, s: z0 * 0.92, duration: 1.6, ease: 'sine.inOut' }, 1).addLabel('naik', '>-.1')
      .to(P, { kata: 0, duration: 2.6, ease: 'sine.in' }, 'naik').to(P, { f: -0.75, duration: 0.62, ease: 'sine.inOut', yoyo: true, repeat: 7 }, 'naik')
      .to(P, { x: P.x - Math.min(70, W0 * 0.14), y: P.y - 40, duration: 1.7, ease: 'sine.inOut' }, 'naik').to(P, { x: tx, duration: 3.6, ease: 'sine.inOut' }, 'naik+=1.7').to(P, { y: ty, duration: 3.6, ease: 'sine.in' }, 'naik+=1.7')
      .to(P, { s: 0.13, r: -16, duration: 3.6, ease: 'sine.in' }, 'naik+=1.7').to(P, { o: 0, duration: 0.7 }, 'naik+=4.6').call(() => cahayaNaik(tx, ty + 30, 16, 60), undefined, 'naik+=4.8');
  }
  return (t, dt) => {
    lihat += (arah - lihat) * (1 - Math.exp(-dt * 1.4)); const k = sm(lihat), m = (s: number, y: number) => muka({ yaw: lerp(y, s > 0 ? 0.5 : -0.1, k), pitch: lerp(-0.25, -1.5, k), buka: 0.92 * (1 - kedip(t, s)), senyum: lerp(0.55, 0.9, k), merah: 0.8, py: -1 * k });
    W.set(duduk(t, { muka: m(1, 0.42), ht: lerp(0, -0.18, k) })); K.set(duduk(t, { muka: m(-1, 0.42), ht: lerp(0.02, -0.12, k) }, 1.3));
  };
};
