import { useEffect, useLayoutEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };

export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let lenis: Lenis | null = null;

/** One smooth-scroll instance for the whole app, driven by GSAP's ticker so both share a frame. */
export function useSmoothScroll() {
  useEffect(() => {
    if (reducedMotion()) return;
    const instance = new Lenis({ autoRaf: false, lerp: 0.11 });
    lenis = instance;
    const raf = (time: number) => instance.raf(time * 1000);
    instance.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(raf);
      gsap.ticker.lagSmoothing(500, 33);
      instance.destroy();
      lenis = null;
    };
  }, []);
}

export function scrollToTop() {
  if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
  else window.scrollTo(0, 0);
}

export function scrollToEl(el: HTMLElement, offset = -140) {
  if (lenis) lenis.scrollTo(el, { offset, duration: 1.2 });
  else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + offset });
}

let locks = 0;
/** Stops the page scrolling behind a drawer or dialog. Nested locks are counted. */
export function useScrollLock(active: boolean) {
  useEffect(() => {
    if (!active) return;
    locks++;
    lenis?.stop();
    document.documentElement.classList.add('is-locked');
    return () => {
      locks--;
      if (locks > 0) return;
      lenis?.start();
      document.documentElement.classList.remove('is-locked');
    };
  }, [active]);
}

/**
 * Runs GSAP code scoped to an element and reverts all of it on unmount.
 * Skipped entirely when the visitor prefers reduced motion, so content must be visible without it.
 */
export function useGsap(scope: RefObject<HTMLElement | null>, run: () => void, deps: readonly unknown[] = []) {
  useLayoutEffect(() => {
    if (!scope.current || reducedMotion()) return;
    const ctx = gsap.context(run, scope.current);
    return () => ctx.revert();
    // The caller decides when the animation has to be rebuilt.
  }, deps);
}

/** Fades in every `[data-reveal]` inside the scope as it enters the viewport. */
export function useReveal(scope: RefObject<HTMLElement | null>, deps: readonly unknown[] = []) {
  useGsap(
    scope,
    () => {
      const items = gsap.utils.toArray<HTMLElement>('[data-reveal]');
      if (!items.length) return;
      gsap.set(items, { autoAlpha: 0, y: 28 });
      ScrollTrigger.batch(items, {
        start: 'top 90%',
        once: true,
        onEnter: (batch) => gsap.to(batch, { autoAlpha: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.08 }),
      });
    },
    deps,
  );
}

/** Feeds the pointer position to the nearest `.glow` element, whose border follows it in CSS. */
export function useGlow() {
  useEffect(() => {
    if (!window.matchMedia('(hover: hover)').matches) return;
    const move = (e: PointerEvent) => {
      const el = e.target instanceof Element ? e.target.closest<HTMLElement>('.glow') : null;
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - r.left}px`);
      el.style.setProperty('--my', `${e.clientY - r.top}px`);
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, []);
}

/**
 * Feeds the pointer position to the nearest `.tilt` element as --tx and --ty, from -1 to 1.
 * CSS turns them into 3D rotation, so elements choose their own depth.
 */
export function useTilt() {
  useEffect(() => {
    if (reducedMotion() || !window.matchMedia('(hover: hover)').matches) return;
    let current: HTMLElement | null = null;
    const set = (el: HTMLElement, x: number, y: number) => {
      el.style.setProperty('--tx', x.toFixed(3));
      el.style.setProperty('--ty', y.toFixed(3));
    };
    const release = () => {
      if (current) set(current, 0, 0);
      current = null;
    };
    const move = (e: PointerEvent) => {
      const el = e.target instanceof Element ? e.target.closest<HTMLElement>('.tilt') : null;
      if (el !== current) release();
      if (!el) return;
      current = el;
      const r = el.getBoundingClientRect();
      set(el, ((e.clientX - r.left) / r.width) * 2 - 1, ((e.clientY - r.top) / r.height) * 2 - 1);
    };
    window.addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('pointerleave', release);
    return () => {
      release();
      window.removeEventListener('pointermove', move);
      document.documentElement.removeEventListener('pointerleave', release);
    };
  }, []);
}
