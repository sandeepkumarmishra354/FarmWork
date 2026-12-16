/**
 * Site-wide motion: smooth scrolling (Lenis) driving GSAP ScrollTrigger,
 * word-by-word heading reveals and image parallax.
 * Everything is skipped under prefers-reduced-motion.
 */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);
// Phones resize the viewport when the address bar hides or shows; don't re-measure for that.
ScrollTrigger.config({ ignoreMobileResize: true });

export const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let lenis: Lenis | null = null;
if (!reduceMotion) {
  lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 1, touchMultiplier: 1.2 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis!.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
  (window as any).__lenis = lenis;
}
export { lenis, gsap, ScrollTrigger };

/** Smooth-scroll to an element or y position (falls back to native). */
export function scrollToTarget(target: number | HTMLElement, offset = 0) {
  if (lenis) lenis.scrollTo(target as any, { offset, duration: 1.2 });
  else {
    const y = typeof target === 'number' ? target : target.getBoundingClientRect().top + window.scrollY + offset;
    window.scrollTo({ top: y, behavior: reduceMotion ? 'auto' : 'smooth' });
  }
}

/** Wrap every word of an element in a mask so it can rise into view. Keeps inline tags like <em>. */
function splitWords(el: HTMLElement) {
  if (el.dataset.splitDone) return [] as HTMLElement[];
  el.dataset.splitDone = '1';
  const inners: HTMLElement[] = [];
  const walk = (node: Node) => {
    [...node.childNodes].forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) {
        const parts = (child.textContent ?? '').split(/(\s+)/);
        const frag = document.createDocumentFragment();
        parts.forEach((p) => {
          if (!p) return;
          if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(p)); return; }
          const w = document.createElement('span');
          w.className = 'sw';
          const i = document.createElement('span');
          i.className = 'swi';
          i.textContent = p;
          w.appendChild(i);
          frag.appendChild(w);
          inners.push(i);
        });
        child.replaceWith(frag);
      } else if (child.nodeType === Node.ELEMENT_NODE && !(child as HTMLElement).matches('br, svg')) {
        walk(child);
      }
    });
  };
  walk(el);
  return inners;
}

if (!reduceMotion) {
  // Headings rise word by word as they enter.
  document.querySelectorAll<HTMLElement>('main .display, main .h-xl, main [data-split]').forEach((el) => {
    if (el.closest('[data-nosplit]')) return;
    const words = splitWords(el);
    if (!words.length) return;
    gsap.from(words, {
      yPercent: 110,
      rotate: 4,
      duration: 1,
      ease: 'expo.out',
      stagger: 0.06,
      scrollTrigger: { trigger: el, start: 'top 88%', once: true },
    });
  });

  // Parallax: data-parallax="12" moves the element 12% of its height over its pass through the viewport.
  document.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
    const amt = Number(el.dataset.parallax || 10);
    gsap.fromTo(el, { yPercent: -amt }, {
      yPercent: amt,
      ease: 'none',
      scrollTrigger: { trigger: el.parentElement ?? el, start: 'top bottom', end: 'bottom top', scrub: true },
    });
  });

  // Photos inside arches and feature frames drift slightly against the scroll.
  document.querySelectorAll<HTMLImageElement>('main .arch > img, main .feat-media:not(.is-screen) > img, main [data-drift] > img').forEach((img) => {
    if (img.closest('[data-kh], [data-kw], [data-ks]')) return;
    const box = img.parentElement!;
    img.style.transition = 'clip-path 1.3s var(--ease-out)'; // let the scroll own the transform
    gsap.fromTo(img, { yPercent: -6, scale: 1.14 }, {
      yPercent: 6, scale: 1.14, ease: 'none',
      scrollTrigger: { trigger: box, start: 'top bottom', end: 'bottom top', scrub: true },
    });
  });

  // Sections that stay in place are set up by separate scripts, in no fixed order.
  // Re-measure them top to bottom once everything is set up, and again once fonts
  // (which change line breaks) and images are in, so each one starts and ends
  // where it should.
  const settle = () => { ScrollTrigger.sort(); ScrollTrigger.refresh(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', settle, { once: true });
  else setTimeout(settle, 0);
  document.fonts?.ready.then(settle);
  window.addEventListener('load', settle, { once: true });
}

// In-page anchors use the smooth scroller.
document.addEventListener('click', (e) => {
  const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
  if (!a || a.getAttribute('href') === '#') return;
  const t = document.querySelector<HTMLElement>(a.getAttribute('href')!);
  if (!t) return;
  e.preventDefault();
  scrollToTarget(t, -80);
});
