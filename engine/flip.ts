// GSAP Flip, fetched after the page has settled instead of with it. Only a few demos use it, none of them in the first
// second. Until it is there (or if it never arrives) a demo simply changes without the travel.
import { useEffect } from 'react';
import { gsap } from 'gsap';

type FlipPlugin = typeof import('gsap/Flip').Flip;
let plugin: FlipPlugin | undefined;
let asked: Promise<void> | undefined;

function fetchFlip() {
  asked ??= import('gsap/Flip').then((m) => {
    gsap.registerPlugin(m.Flip);
    plugin = m.Flip;
  }, () => { asked = undefined; });
}

/** Call in a component that uses Flip, then read it at the moment of the move with `flip()`. */
export function useFlip() {
  useEffect(() => {
    if (plugin) return;
    if (typeof requestIdleCallback === 'undefined') {
      const t = setTimeout(fetchFlip, 600);
      return () => clearTimeout(t);
    }
    const id = requestIdleCallback(fetchFlip, { timeout: 1500 });
    return () => cancelIdleCallback(id);
  }, []);
}
export const flip = () => plugin;
