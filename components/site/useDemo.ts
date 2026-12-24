'use client';
import { useCallback, useEffect, useRef, type RefObject } from 'react';

/**
 * Every demo plays one move by itself when it comes into view, once, so it is clear that it works.
 * After the visitor touches it, it belongs to them. Never plays under reduced motion.
 * Returns `mine()`, to call on any press by hand.
 */
export function useDemo(root: RefObject<HTMLElement | null>, play: () => void, { delay = 900, share = 0.55 } = {}) {
  const touched = useRef(false);
  const run = useRef(play);
  useEffect(() => { run.current = play; });

  useEffect(() => {
    const el = root.current;
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let timer = 0;
    const seen = new IntersectionObserver(([e]) => {
      clearTimeout(timer);
      if (!e.isIntersecting || touched.current) return;
      const go = () => {
        if (el.closest('[data-shut]')) { timer = window.setTimeout(go, 300); return; } // on screen, but still covered
        seen.disconnect();
        if (!touched.current && !document.hidden) run.current();
      };
      timer = window.setTimeout(go, delay);
    }, { threshold: share });
    seen.observe(el);
    return () => { clearTimeout(timer); seen.disconnect(); };
  }, [root, delay, share]);

  return useCallback(() => { touched.current = true; }, []);
}
