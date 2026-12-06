'use client';
// Next.js App Router adapter. Render <Engine setup={…} /> once, as the LAST child of <body> in the
// root layout (React runs child effects first, so page components register before the engine boots).
// Internal links get the leave → push → enter transition automatically. Opt out with
// data-no-transition. Back/forward re-inits the page without the curtain. Pages that live under a
// different root layout (app/(legacy)) load with a full reload after the shutter comes down; a
// bfcache restore of this page snaps the shutter open again.
import { useEffect, useRef } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { boot, cleanup, enter, leave, onPage, resetCurtain, scrollToTarget, startScroll, type PageFn } from './index';

export function Engine({ setup }: { setup?: () => void }) {
  const router = useRouter();
  const pathname = usePathname();
  const mode = useRef<'idle' | 'push' | 'pop'>('idle');
  const first = useRef(true);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { boot(setup); }, []);

  useEffect(() => {
    const onClick = async (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element).closest('a');
      if (!a || (a.target && a.target !== '_self') || a.hasAttribute('download') || a.hasAttribute('data-no-transition')) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin) return; // external
      if (url.pathname === location.pathname) {
        // In-page anchor: smooth scroll, then move focus so keyboard users continue from there.
        if (!url.hash) return;
        const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
        if (!target) return;
        e.preventDefault();
        history.pushState(null, '', url.hash);
        scrollToTarget(target);
        if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
        return;
      }
      e.preventDefault(); // next/link sees defaultPrevented and stands down
      if (mode.current !== 'idle') return;
      mode.current = 'push';
      // Pages under the old root layout load fresh; this stamp tells them to open a shutter.
      try { sessionStorage.setItem('bb-curtain', String(Date.now())); } catch { /* private mode */ }
      const href = url.pathname + url.search + url.hash;
      router.prefetch(href);
      await leave();
      cleanup();
      router.push(href, { scroll: false });
    };
    const onPop = () => { mode.current = 'pop'; cleanup(); };
    const onShow = (e: PageTransitionEvent) => {
      if (!e.persisted) return;
      mode.current = 'idle';
      resetCurtain();
      startScroll();
    };
    document.addEventListener('click', onClick, true);
    addEventListener('popstate', onPop);
    addEventListener('pageshow', onShow);
    return () => {
      document.removeEventListener('click', onClick, true);
      removeEventListener('popstate', onPop);
      removeEventListener('pageshow', onShow);
    };
  }, [router]);

  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const pop = mode.current === 'pop';
    mode.current = 'idle';
    try { sessionStorage.removeItem('bb-curtain'); } catch { /* private mode */ }
    enter({ transition: !pop, scrollTop: !pop });
  }, [pathname]);

  return null;
}

/** Component-level page code: runs when the page is ready (after the loader), reverted on leave. */
export function usePage(fn: PageFn) {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => onPage(fn), []);
}
