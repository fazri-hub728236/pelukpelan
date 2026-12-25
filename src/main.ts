import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { tenang } from './alat';
import { gerakkan, siapkanLangit, ukur } from './langit';
import { lukis, ukurKanvas } from './partikel';
import { siapkanSuara } from './suara';
import { kamar } from './adegan/kamar';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

/** a scene paints itself once and gives back what has to happen on every frame while it is visible */
export type Tik = (t: number, dt: number) => void;
export type Adegan = (el: HTMLElement) => Tik | void;
const hidup = new Map<HTMLElement, Tik>(), terlihat = new Set<HTMLElement>();

const pasang = (el: HTMLElement, a: Adegan) => {
  const t = a(el); if (t) hidup.set(el, t);
  if (!tenang) el.querySelectorAll<HTMLElement>('[data-p]').forEach((l) => { const p = (Number(l.dataset.p) * innerHeight) / 900; gsap.fromTo(l, { y: p }, { y: -p, ease: 'none', force3D: true, scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } }); });
};
const el = (i: string) => document.getElementById(i)!;
siapkanLangit(); ukur(); ukurKanvas(); gerakkan();
pasang(el('kamar'), kamar);
siapkanSuara(document.querySelector('#suara')!);

// later scenes are fetched when they come near
const nanti: Record<string, () => Promise<Adegan>> = {
  peluk: () => import('./adegan/peluk').then((m) => m.peluk), lepas: () => import('./adegan/lepas').then((m) => m.lepas), video: () => import('./adegan/kota').then((m) => m.kota),
  cerita: () => import('./adegan/surat').then((m) => m.surat), pagi: () => import('./adegan/pagi').then((m) => m.pagi),
};
const dekat = new IntersectionObserver((E) => { for (const e of E) if (e.isIntersecting) { dekat.unobserve(e.target); const s = e.target as HTMLElement; nanti[s.id]().then((a) => pasang(s, a)).catch(() => {}); } }, { rootMargin: '130% 0px' });
Object.keys(nanti).forEach((i) => dekat.observe(el(i)));

// nothing moves outside the screen
const lihat = new IntersectionObserver((E) => { for (const e of E) { const s = e.target as HTMLElement; s.classList.toggle('diam', !e.isIntersecting); e.isIntersecting ? terlihat.add(s) : terlihat.delete(s); } });
document.querySelectorAll<HTMLElement>('.adegan').forEach((s) => lihat.observe(s));

let geser = true, jeda = 1; addEventListener('scroll', () => { geser = true; }, { passive: true });
let lebar = innerWidth;
new ResizeObserver(() => { ukur(); geser = true; }).observe(document.body);
addEventListener('resize', () => { ukur(); if (innerWidth !== lebar || !matchMedia('(pointer:coarse)').matches) { lebar = innerWidth; ukurKanvas(); } geser = true; });
gsap.ticker.add((t, ms) => {
  if (geser) { gerakkan(); geser = false; }
  const dt = Math.min(ms, 60) / 1000;
  // the figures are drawn 30 times a second, like the films; scrolling, sky and lights stay at full speed
  jeda += dt; if (jeda > 0.03) { for (const s of terlihat) hidup.get(s)?.(tenang ? 1 : t, Math.min(jeda, 0.1)); jeda = 0; }
  if (!tenang) lukis(t, dt);
});
