// Rain that slowly becomes morning birds. Everything is computed with the Web Audio API; there are no sound files.
import { cl, sm } from './alat';
import { waktu } from './langit';

let ac: AudioContext | null = null, induk: GainNode, hujan: GainNode, udara: GainNode, burung: GainNode, nyala = false, jam = 0;
const konteks = () => { ac ??= new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)(); return ac; };
function derau(a: AudioContext, detik: number, coklat: boolean) { const n = a.sampleRate * detik, b = a.createBuffer(1, n, a.sampleRate), d = b.getChannelData(0); let l = 0; for (let i = 0; i < n; i++) { const w = Math.random() * 2 - 1; if (coklat) { l = (l + 0.03 * w) / 1.03; d[i] = l * 3.2; } else d[i] = w; } const F = a.sampleRate * 0.3; for (let i = 0; i < F; i++) { const k = i / F; d[i] = d[i] * Math.sqrt(k) + d[n - F + i] * Math.sqrt(1 - k); } const s = a.createBufferSource(); s.buffer = b; s.loop = true; s.loopEnd = detik - 0.3; return s; }
const saring = (a: AudioContext, t: BiquadFilterType, f: number, q = 0.6) => { const x = a.createBiquadFilter(); x.type = t; x.frequency.value = f; x.Q.value = q; return x; };
const gain = (a: AudioContext, v: number) => { const g = a.createGain(); g.gain.value = v; return g; };
function bangun(a: AudioContext) {
  induk = gain(a, 0); induk.connect(a.destination); hujan = gain(a, 0); udara = gain(a, 0); burung = gain(a, 0); for (const g of [hujan, udara, burung]) g.connect(induk);
  const n1 = derau(a, 5, false), n2 = derau(a, 7, true);
  n1.connect(saring(a, 'highpass', 900)).connect(saring(a, 'lowpass', 5200)).connect(gain(a, 0.05)).connect(hujan);
  n2.connect(saring(a, 'lowpass', 700)).connect(gain(a, 0.32)).connect(hujan);
  n2.connect(saring(a, 'bandpass', 380, 0.4)).connect(gain(a, 0.12)).connect(udara); n1.start(); n2.start();
}
function tetes(a: AudioContext) { const t = a.currentTime + Math.random() * 0.2, o = a.createOscillator(), g = gain(a, 0), p = a.createStereoPanner?.(); o.frequency.setValueAtTime(700 + Math.random() * 900, t); o.frequency.exponentialRampToValueAtTime(420, t + 0.05); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.02, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.09); o.connect(g); if (p) { p.pan.value = Math.random() * 1.4 - 0.7; g.connect(p).connect(hujan); } else g.connect(hujan); o.start(t); o.stop(t + 0.1); }
function kicau(a: AudioContext) {
  let t = a.currentTime + 0.05; const f = 2300 + Math.random() * 1700, n = 2 + ((Math.random() * 4) | 0), p = a.createStereoPanner?.(), g0 = gain(a, 0.03 + Math.random() * 0.03); if (p) { p.pan.value = Math.random() * 1.6 - 0.8; g0.connect(p).connect(burung); } else g0.connect(burung);
  for (let i = 0; i < n; i++) { const o = a.createOscillator(), g = gain(a, 0), d = 0.07 + Math.random() * 0.12, q = f * (1 + 0.12 * Math.sin(i * 2.1)); o.frequency.setValueAtTime(q, t); o.frequency.exponentialRampToValueAtTime(q * (1.15 + Math.random() * 0.25), t + d * 0.45); o.frequency.exponentialRampToValueAtTime(q * 0.92, t + d); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(1, t + d * 0.3); g.gain.exponentialRampToValueAtTime(0.0001, t + d); o.connect(g).connect(g0); o.start(t); o.stop(t + d + 0.02); t += d + 0.05 + Math.random() * 0.1; }
}
function atur() {
  if (!ac || !nyala) return; const t = ac.currentTime, pagi = sm((waktu - 2.8) / 1.7);
  hujan.gain.setTargetAtTime(1 - 0.35 * cl(waktu / 2) - 0.65 * sm((waktu - 1.8) / 2.2), t, 0.8); udara.gain.setTargetAtTime(0.4 + 0.5 * pagi, t, 0.8); burung.gain.setTargetAtTime(pagi, t, 0.8);
  if (pagi < 0.7) for (let i = 0; i < 2; i++) if (Math.random() < 0.7) tetes(ac); if (Math.random() < 0.22 * pagi) kicau(ac);
}
/** the click of the old lamp switch */
export function klik() {
  try { const a = konteks(); void a.resume(); const t = a.currentTime + 0.01; for (const [d, f, v] of [[0, 1900, 0.1], [0.045, 1200, 0.07]]) { const s = derau(a, 0.4, false), b = saring(a, 'bandpass', f, 2.2), g = gain(a, 0); g.gain.setValueAtTime(v * 2.4, t + d); g.gain.exponentialRampToValueAtTime(0.0001, t + d + 0.035); s.connect(b).connect(g).connect(a.destination); s.start(t + d); s.stop(t + d + 0.05); }
    if (!nyala) setTimeout(() => { if (!nyala) void a.suspend(); }, 400); } catch { /* no sound is fine */ }
}
export function siapkanSuara(b: HTMLButtonElement) {
  b.addEventListener('click', () => {
    nyala = !nyala; b.setAttribute('aria-pressed', String(nyala));
    try { const a = konteks(); if (!induk) bangun(a); if (nyala) { void a.resume(); induk.gain.cancelScheduledValues(a.currentTime); induk.gain.setTargetAtTime(0.8, a.currentTime, 0.7); atur(); jam = window.setInterval(atur, 420); } else { clearInterval(jam); induk.gain.setTargetAtTime(0, a.currentTime, 0.25); setTimeout(() => { if (!nyala) void a.suspend(); }, 1200); } } catch { nyala = false; b.setAttribute('aria-pressed', 'false'); }
  });
  document.addEventListener('visibilitychange', () => { if (!ac) return; if (document.hidden) { clearInterval(jam); void ac.suspend(); } else if (nyala) { void ac.resume(); jam = window.setInterval(atur, 420); } });
}
if (import.meta.env.DEV) Object.assign(window, { __suara: () => ac?.state });
