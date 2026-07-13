// Self-check for the data-moment base contract (Doc 3 §3).
// Run: npm test  (node --experimental-strip-types, no framework)
import assert from 'node:assert/strict';

const observers = [];
class FakeIntersectionObserver {
  constructor(cb) {
    this.cb = cb;
    observers.push(this);
  }
  observe() {}
  disconnect() {}
}
globalThis.IntersectionObserver = FakeIntersectionObserver;

let reduced = false;
globalThis.matchMedia = () => ({ matches: reduced });

const fakeEl = { closest: () => null };
const counts = () => ({ play: 0, finish: 0, reset: 0 });

const { mountMoment, scrollLink } = await import('../src/scripts/data-moment.ts');

// 1. Normal path: replays — play() on each entry, reset() on each exit (Doc 1 §4).
let c = counts();
mountMoment(fakeEl, {
  play: () => c.play++,
  finish: () => c.finish++,
  reset: () => c.reset++,
});
const io = observers.at(-1);
io.cb([{ isIntersecting: false }]); // initial out-of-view: resets to start (idempotent)
assert.equal(c.play, 0, 'must not fire before scroll into view');
io.cb([{ isIntersecting: true }]);
assert.equal(c.play, 1, 'plays on first scroll into view');
const resetsBeforeExit = c.reset;
io.cb([{ isIntersecting: false }]);
assert.equal(c.reset, resetsBeforeExit + 1, 'resets when scrolled out of view');
io.cb([{ isIntersecting: true }]);
assert.equal(c.play, 2, 'replays each time it re-enters the viewport');
assert.equal(c.finish, 0, 'normal path must not take finish()');

// 2. Reduced motion: finish() immediately, play() never, nothing observed.
reduced = true;
const before = observers.length;
c = counts();
mountMoment(fakeEl, { play: () => c.play++, finish: () => c.finish++ });
assert.equal(c.finish, 1, 'reduced motion must jump straight to end state');
assert.equal(c.play, 0, 'reduced motion must never animate');
assert.equal(observers.length, before, 'reduced motion must not observe at all');

// 3. Scroll-linked path (quantitative moments): progress tracks scroll position.
globalThis.window = { innerHeight: 1000, addEventListener() {} };
globalThis.requestAnimationFrame = (fn) => fn(0);
const rectEl = (top, height) => ({ getBoundingClientRect: () => ({ top, height }) });

reduced = false;
let p;
const capture = (v) => (p = v);
scrollLink(rectEl(1000, 200), capture); // top at viewport bottom → about to enter
assert.equal(p, 0, 'progress 0 when the element top sits at the viewport bottom');
scrollLink(rectEl(-200, 200), capture); // bottom risen past viewport top → done
assert.equal(p, 1, 'progress 1 once the element has fully passed the top');
scrollLink(rectEl(400, 200), capture); // mid-travel
assert.ok(p > 0 && p < 1, 'progress is between 0 and 1 mid-travel');
scrollLink(rectEl(5000, 200), capture); // far below → clamped, never negative
assert.equal(p, 0, 'progress clamps to 0 (never negative) when far below the fold');

reduced = true;
p = -1;
scrollLink(rectEl(1000, 200), capture);
assert.equal(p, 1, 'reduced motion pins scroll-linked moments to the end state (1)');

console.log('data-moment self-check: OK');
