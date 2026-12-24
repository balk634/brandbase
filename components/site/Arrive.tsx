'use client';
// Adds .is-in the first time its content is seen on a page, for parts whose arrival is written in CSS.
import { useRef, type ReactNode } from 'react';
import { usePage } from '@/engine/next';

export function Arrive({ className, share = 0.3, children }: { className: string; share?: number; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  usePage(() => {
    const el = ref.current;
    if (!el) return;
    el.classList.remove('is-in'); // the footer stays between pages, so each page starts it again
    const seen = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      el.classList.add('is-in');
      seen.disconnect();
    }, { threshold: share });
    seen.observe(el);
    return () => seen.disconnect();
  });
  return <div className={className} ref={ref}>{children}</div>;
}
