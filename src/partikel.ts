// One light canvas in front of everything: dust near the lamp, fireflies at night, gold motes in the morning, rising lights.
import { acak, cl, sm, tenang } from './alat';
import { waktu } from './langit';

const c = document.querySelector<HTMLCanvasElement>('#partikel')!, g = c.getContext('2d')!;
let W = 0, H = 0, kosong = true;
const kilau = (rgb: string) => { const k = document.createElement('canvas'); k.width = k.height = 48; const q = k.getContext('2d')!, r = q.createRadialGradient(24, 24, 0, 24, 24, 24); r.addColorStop(0, `rgba(${rgb},1)`); r.addColorStop(0.16, `rgba(${rgb},.85)`); r.addColorStop(0.4, `rgba(${rgb},.2)`); r.addColorStop(1, `rgba(${rgb},0)`); q.fillStyle = r; q.fillRect(0, 0, 48, 48); return k; };
const HANGAT = kilau('255,222,170'), KUNANG = kilau('255,240,160'), PINK = kilau('255,160,190'), PUTIH = kilau('255,250,232');
const r = acak(11), M = Array.from({ length: 30 }, () => ({ x: r(), y: r(), s: 0.4 + r(), v: 0.4 + r(), f: r() * 6.28 }));
const naik: { x: number; y: number; vx: number; vy: number; s: number; t: number; u: number; k: HTMLCanvasElement }[] = [];
export const keadaan = { lampu: false };
export function ukurKanvas() { const d = Math.min(devicePixelRatio || 1, 1.5); W = innerWidth; H = innerHeight; c.width = W * d; c.height = H * d; g.setTransform(d, 0, 0, d, 0, 0); }
/** soft lights rise from a point on the screen */
export function cahayaNaik(x: number, y: number, n = 34, lebar = 120) { if (tenang) return; for (let i = 0; i < n; i++) naik.push({ x: x + (lebar > 200 ? Math.sign(i % 2 - 0.5) * (0.3 + 0.35 * Math.random()) : Math.random() - 0.5) * lebar, y: y + (Math.random() - 0.3) * 90, vx: (Math.random() - 0.5) * 9, vy: -16 - Math.random() * 34, s: 7 + Math.random() * 15, t: -Math.random() * 2.2, u: 5 + Math.random() * 3.5, k: i % 3 ? HANGAT : PINK }); }
export function lukis(t: number, dt: number) {
  const debu = keadaan.lampu ? 1 - sm((waktu - 0.35) / 0.3) : 0, kun = sm((waktu - 0.7) / 0.4) * (1 - sm((waktu - 2.7) / 0.5)), emas = sm((waktu - 3.9) / 0.6), a = Math.max(debu, kun, emas);
  if (a <= 0.01 && !naik.length) { if (!kosong) { g.clearRect(0, 0, W, H); kosong = true; } return; }
  g.clearRect(0, 0, W, H); kosong = false; g.globalCompositeOperation = 'lighter';
  const s = debu >= kun && debu >= emas ? HANGAT : kun >= emas ? KUNANG : PUTIH, n = s === KUNANG ? 15 : 30;
  if (a > 0.01) for (let i = 0; i < n; i++) {
    const m = M[i], x = ((m.x + 0.03 * Math.sin(t * 0.21 * m.v + m.f) + t * 0.002 * m.v) % 1) * W, y = (((m.y + 0.03 * Math.cos(t * 0.17 * m.v + m.f) - t * 0.006 * m.v) % 1) + 1) % 1 * H, k = 0.5 + 0.5 * Math.sin(t * 0.9 * m.v + m.f), z = (s === KUNANG ? 15 : 9) * m.s;
    g.globalAlpha = cl(a * (0.12 + 0.6 * k)); g.drawImage(s, x - z / 2, y - z / 2, z, z);
  }
  for (let i = naik.length - 1; i >= 0; i--) { const p = naik[i]; p.t += dt; if (p.t > p.u) { naik.splice(i, 1); continue; } if (p.t < 0) continue; p.x += (p.vx + 8 * Math.sin(p.t * 1.3 + p.s)) * dt; p.y += p.vy * dt; g.globalAlpha = 0.85 * sm(p.t / 0.9) * (1 - sm((p.t - p.u * 0.5) / (p.u * 0.5))); g.drawImage(p.k, p.x - p.s / 2, p.y - p.s / 2, p.s, p.s); }
  g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
}
