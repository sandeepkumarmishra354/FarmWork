/**
 * Scroll-driven scene stories. A scene is a pinned screen with an SVG drawing and
 * a few captions ("beats"). The page builds one GSAP timeline that runs from 0 to 1;
 * scrolling scrubs through it. Captions switch at their data-at progress, and
 * `toggle` keeps state classes (is-walking, is-moving, ...) in step with the scroll.
 * Under reduced motion the scene is drawn at its finished state with every caption shown.
 */
import { gsap, ScrollTrigger, reduceMotion } from './motion';

type Toggle = { el: Element; cls: string; from: number; to: number };
export interface SceneApi {
  tl: gsap.core.Timeline;
  q: <T extends Element = SVGGElement>(sel: string) => T[];
  toggle: (sel: string | Element, cls: string, from: number, to?: number) => void;
}

/** Fit a wide drawing to any screen: show as much width as the screen allows, never less than data-min. */
function fit(svg: SVGSVGElement) {
  const W = Number(svg.dataset.w), H = Number(svg.dataset.h), min = Number(svg.dataset.min || W);
  const box = svg.getBoundingClientRect();
  if (!box.width || !box.height) return;
  const want = H * (box.width / box.height);
  const w = Math.max(min, Math.min(W, want));
  svg.setAttribute('viewBox', `${(W - w) / 2} 0 ${w} ${H}`);
  svg.setAttribute('preserveAspectRatio', want > W ? 'xMidYMax slice' : 'xMidYMax meet');
}

export function sceneStory(root: HTMLElement, build: (api: SceneApi) => void, opts: { length?: number; rest?: number } = {}) {
  const beats = [...root.querySelectorAll<HTMLElement>('.sc-beat')];
  const bar = root.querySelector<HTMLElement>('.sc-bar i');
  const toggles: Toggle[] = [];
  const q = <T extends Element = SVGGElement>(sel: string) => [...root.querySelectorAll<T>(sel)];
  const tl = gsap.timeline({ paused: true, defaults: { ease: 'none' } });
  const api: SceneApi = {
    tl, q,
    toggle: (sel, cls, from, to = 2) => (typeof sel === 'string' ? q(sel) : [sel]).forEach((el) => toggles.push({ el, cls, from, to })),
  };

  const fitted = root.querySelectorAll<SVGSVGElement>('svg[data-fit]');
  const refit = () => fitted.forEach(fit);
  refit();
  window.addEventListener('resize', refit);

  build(api);
  tl.set({}, {}, 1); // timeline always spans exactly 0 → 1

  let cur = -2;
  const apply = (p: number) => {
    toggles.forEach((t) => t.el.classList.toggle(t.cls, p >= t.from && p < t.to));
    let b = -1;
    beats.forEach((el, i) => { if (p >= Number(el.dataset.at || 0)) b = i; });
    if (b !== cur) { cur = b; beats.forEach((el, i) => el.classList.toggle('is-on', i === b)); }
    if (bar) bar.style.transform = `scaleX(${p})`;
  };

  if (reduceMotion) {
    root.classList.add('is-static');
    const rest = opts.rest ?? 1;
    tl.progress(rest);
    toggles.forEach((t) => t.el.classList.toggle(t.cls, rest >= t.from && rest < t.to && !/ing$/.test(t.cls)));
    beats.forEach((el) => el.classList.add('is-on'));
    return;
  }

  root.classList.add('is-live');
  tl.progress(0);
  apply(0);
  tl.eventCallback('onUpdate', () => apply(tl.progress()));
  ScrollTrigger.create({
    trigger: root, start: 'top top', end: `+=${opts.length ?? 300}%`, pin: root.querySelector('.sc-pin'),
    animation: tl, scrub: 0.6, onRefresh: refit,
  });
}
