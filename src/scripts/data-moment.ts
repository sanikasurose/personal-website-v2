/* Data-moment base (Doc 1 §4, Doc 3 §3) — the primitive the five data moments
   (#11–#15) plug into. Each moment supplies:
     play()   — animate to the end state; restarts from the beginning each time
     finish() — jump straight to the end state; nothing moves, nothing breaks
     reset?() — return to the start state so the next scroll-in replays
   Moments REPLAY (Doc 1 §4): play() fires each time the element scrolls into
   view, and reset() fires when it scrolls out, so a visitor can re-trigger by
   scrolling up and back down. Still no looping and no motion while it sits in
   view — the animation runs once per entry, then rests at its end state.
   Reduced motion always takes the finish() path once and never animates. */

export interface Moment {
  play(): void;
  finish(): void;
  reset?(): void;
}

/* One hero moment per section, max (Doc 1 §4) — dev-time contract check. */
const claimedSections = new WeakSet<Element>();

export function mountMoment(el: Element, moment: Moment): void {
  const section = el.closest('section');
  if (section) {
    if (claimedSections.has(section)) {
      console.warn('data-moment: one hero moment per section, max (Doc 1 §4)', el);
    }
    claimedSections.add(section);
  }

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    moment.finish();
    return;
  }

  // Keep observing (no disconnect): replay on each entry, reset on each exit.
  const observer = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) moment.play();
        else moment.reset?.();
      }
    },
    { threshold: 0.35 },
  );
  observer.observe(el);
}

/* CSS-class moments: toggles .is-visible (global.css) so the reveal replays —
   removing the class on exit resets the animation, re-adding it re-runs it. */
export function revealOnView(el: Element): void {
  mountMoment(el, {
    play: () => el.classList.add('is-visible'),
    finish: () => el.classList.add('is-visible'),
    reset: () => el.classList.remove('is-visible'),
  });
}

/* Scroll-linked moments (Doc 1 §4 / Doc 3 §3) — for the QUANTITATIVE moments
   only (Piratech pipeline 23→4, neurosnake counter). Progress is bound to
   scroll position: 0 when the element's top sits at the viewport bottom (about
   to enter), 1 once its bottom has risen past the viewport top. Fills 0→1 on
   the way down, drains 1→0 on the way back up. Native scroll only — no
   scroll-jacking. Reduced motion pins to the end state (1) with no linking.
   `onProgress` receives a clamped 0–1 value; the caller maps it to bar fill,
   counter value, etc. Video / screenshot / FSM moments use mountMoment instead. */
export function scrollLink(el: Element, onProgress: (p: number) => void): void {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    onProgress(1);
    return;
  }

  let ticking = false;
  const update = () => {
    ticking = false;
    const r = el.getBoundingClientRect();
    const vh = window.innerHeight || document.documentElement.clientHeight;
    const p = (vh - r.top) / (vh + r.height);
    onProgress(Math.min(1, Math.max(0, p)));
  };
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(update);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  update(); // set initial state without waiting for the first scroll
}
