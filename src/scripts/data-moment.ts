/* Data-moment base (Doc 1 §4, Doc 3 §3) — the primitive the five data moments
   (#11–#15) plug into. Each moment supplies two paths:
     play()   — animate to the end state; fired once, on first scroll into view
     finish() — jump straight to the end state; nothing moves, nothing breaks
   Reduced motion always takes the finish() path. Fire-once via
   IntersectionObserver — no scroll math, no looping, no replay. */

export interface Moment {
  play(): void;
  finish(): void;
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

  let fired = false; // guards against callbacks already queued when we disconnect
  const observer = new IntersectionObserver(
    (entries) => {
      if (fired || !entries.some((e) => e.isIntersecting)) return;
      fired = true;
      observer.disconnect();
      moment.play();
    },
    { threshold: 0.35 },
  );
  observer.observe(el);
}

/* CSS-only moments: .reveal → .is-visible (global.css); its reduced-motion
   end state is already handled there, so play and finish are the same class. */
export function revealOnFirstView(el: Element): void {
  const show = () => el.classList.add('is-visible');
  mountMoment(el, { play: show, finish: show });
}
