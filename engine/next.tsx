'use client';
// Next.js App Router adapter. Render <Engine setup={…} /> once, as the LAST child of <body> in the
// root layout (React runs child effects first, so page components register before the engine boots).
// Internal links get the leave → push → enter transition automatically. Opt out with
// data-no-transition. Back/forward re-inits the page without the fade. Pages that live under a
// different root layout (app/(legacy)) load with a full reload; a bfcache restore of this page
// clears the fade.
import { useEffect, useRef } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { boot, cleanup, enter, leave, onPage, resetFade, scrollToTarget, startScroll, type PageFn } from './index';

export function Engine({ setup }: { setup?: () => void }) {
  const router = useRouter();
  const pathname = usePathname();
  const mode = useRef<'idle' | 'push' | 'pop'>('idle');
  const first = useRef(true);
  const shown = useRef(pathname); // the page these animations belong to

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
      const href = url.pathname + url.search + url.hash;
      router.prefetch(href);
      await leave(a as HTMLAnchorElement);
      cleanup();
      router.push(href, { scroll: false });
    };
    // Pointing at a link is enough to start fetching its page, so it is ready by the time the colour has opened.
    let aim: ReturnType<typeof setTimeout> | undefined;
    const onAim = (e: PointerEvent) => {
      clearTimeout(aim);
      const a = (e.target as Element).closest?.('a');
      if (!a || a.origin !== location.origin || a.pathname === location.pathname || (a.target && a.target !== '_self') || a.hasAttribute('download')) return;
      aim = setTimeout(() => router.prefetch(a.pathname + a.search), e.type === 'pointerdown' ? 0 : 70);
    };
    const onPop = () => {
      if (location.pathname === shown.current) return; // only the #part changed: same page, nothing to tear down
      mode.current = 'pop';
      cleanup();
    };
    const onShow = (e: PageTransitionEvent) => {
      if (!e.persisted) return;
      mode.current = 'idle';
      resetFade();
      startScroll();
    };
    document.addEventListener('click', onClick, true);
    document.addEventListener('pointerover', onAim, { passive: true });
    document.addEventListener('pointerdown', onAim, { passive: true });
    addEventListener('popstate', onPop);
    addEventListener('pageshow', onShow);
    return () => {
      clearTimeout(aim);
      document.removeEventListener('click', onClick, true);
      document.removeEventListener('pointerover', onAim);
      document.removeEventListener('pointerdown', onAim);
      removeEventListener('popstate', onPop);
      removeEventListener('pageshow', onShow);
    };
  }, [router]);

  useEffect(() => {
    shown.current = pathname;
    if (first.current) { first.current = false; return; }
    const pop = mode.current === 'pop';
    mode.current = 'idle';
    enter({ transition: !pop, scrollTop: !pop });
  }, [pathname]);

  return null;
}

/** Component-level page code: runs when the page is ready (fonts in, page wired), reverted on leave. */
export function usePage(fn: PageFn) {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => onPage(fn), []);
}
