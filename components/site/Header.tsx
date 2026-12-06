'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useId, useRef } from 'react';
import { Logo } from './Logo';
import { Button, Roll } from './Button';
import { nav, site } from '@/data/site';
import { onScroll, startScroll, stopScroll } from '@/engine';
import { applyTone } from '@/motion/tone';

/** Front-of-house signage: logo, where you are, three sections, the call. Steps aside on scroll down. */
export function Header() {
  const menu = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const pathname = usePathname();
  const home = pathname === '/';

  // The label beside the logo is written by the tone module; re-apply once this header is hydrated.
  useEffect(() => { applyTone(); }, []);

  useEffect(() => {
    const root = document.documentElement;
    let last = 0;
    const off = onScroll(({ y }) => {
      if (menu.current?.open) return;
      const d = y - last;
      root.classList.toggle('frame-solid', y > 80);
      if (y < 160) root.classList.remove('frame-away');
      else if (d > 6) root.classList.add('frame-away');
      else if (d < -6) root.classList.remove('frame-away');
      last = y;
    });
    return () => { off(); root.classList.remove('frame-away', 'frame-solid'); };
  }, []);

  const open = () => {
    const d = menu.current;
    if (!d || d.open) return;
    d.showModal();
    stopScroll();
  };
  const close = () => menu.current?.close();
  const onMenuClick = (e: React.MouseEvent) => {
    if ((e.target as Element).closest('a')) close();
  };

  return (
    <>
      <header className="hdr">
        <Link prefetch={false} href="/" className="hdr__logo" aria-label="BrandBase, home" aria-current={home ? 'page' : undefined}>
          <Logo title={null} />
        </Link>
        <p className="hdr__where" aria-hidden="true" data-where-label />
        <nav className="hdr__nav" aria-label="Sections">
          <ul>
            {nav.primary.map((l) => (
              <li key={l.href}>
                <Link prefetch={false} href={l.href} data-sec={l.href.split('#')[1]}><Roll>{l.label}</Roll></Link>
              </li>
            ))}
          </ul>
        </nav>
        <button ref={opener} type="button" className="hdr__menu" onClick={open} aria-haspopup="dialog">
          <Roll>Menu</Roll>
          <span className="bars" aria-hidden="true"><i /><i /></span>
        </button>
        <Button href={site.cta.href} small>{site.cta.label}</Button>
      </header>

      <dialog
        ref={menu}
        className="menu"
        aria-labelledby={titleId}
        data-lenis-prevent
        onClose={() => { startScroll(); }}
        onClick={onMenuClick}
      >
        <div className="menu__ribs" aria-hidden="true" />
        <div className="menu__inner">
          <div className="menu__top">
            <Link prefetch={false} href="/" className="hdr__logo" aria-label="BrandBase, home">
              <Logo title={null} />
            </Link>
            <h2 id={titleId} className="sr-only">Menu</h2>
            <button type="button" className="menu__close" onClick={close}>
              <Roll>Close</Roll>
              <span className="x" aria-hidden="true" />
            </button>
          </div>
          <nav className="menu__groups" aria-label="All pages">
            {nav.groups.map((g) => (
              <div className="menu__group" key={g.title}>
                <p className="menu__group-title"><span className="label">{g.title}</span><span>{g.note}</span></p>
                <ul>
                  {g.links.map((l, i) => (
                    <li key={l.href} style={{ '--i': i } as React.CSSProperties}>
                      <Link prefetch={false} href={l.href} aria-current={pathname === l.href ? 'page' : undefined}>
                        <Roll>{l.label}</Roll>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
          <div className="menu__foot">
            <Button href={site.cta.href} variant="copy" arrow="→">{site.cta.label}</Button>
            <ul className="menu__reach recorded">
              <li><a className="link" href={site.phoneHref}>{site.phone}</a></li>
              <li><a className="link" href={`mailto:${site.email}`}>{site.email}</a></li>
            </ul>
          </div>
        </div>
      </dialog>
    </>
  );
}
