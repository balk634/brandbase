// One way for a block to become another when someone presses a button: the old and the new dissolve into each other,
// with every colour on the same clock, so nothing is cut off in a single frame. The browser does the dissolve
// (View Transitions); where it can't, or under reduced motion, the change is simply made.
// Only for presses. What plays by itself must not use it: the page may be scrolling, and a dissolve holds a still of it.
import { flushSync } from 'react-dom';

let turn = 0;

export function swap(change: () => void, after?: () => void) {
  const make = () => { flushSync(change); after?.(); };
  if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) { make(); return; }
  const mine = ++turn;
  const root = document.documentElement;
  root.toggleAttribute('data-swap', true); // colours change at once underneath; the dissolve is what is seen
  const t = document.startViewTransition(make);
  t.ready.catch(() => {}); // a second press skips the first dissolve: that is fine
  void t.finished.finally(() => { if (mine === turn) root.toggleAttribute('data-swap', false); });
}
