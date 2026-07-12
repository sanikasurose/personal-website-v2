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

const { mountMoment } = await import('../src/scripts/data-moment.ts');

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

console.log('data-moment self-check: OK');
