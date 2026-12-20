'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useId, useRef, useState } from 'react';
import { Logo } from './Logo';
import { Button, Roll } from './Button';
import { nav, site, type NavEntry } from '@/data/site';
import { onScroll, startScroll, stopScroll } from '@/engine';
import { applyTone } from '@/motion/tone';

/** Header: logo, two dropdowns (Systems, Websites), Work, About and the call. Steps aside on scroll down. */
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
        <NavBar key={pathname} entries={nav.primary} pathname={pathname} />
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

/** Desktop navigation. Dropdowns open on hover (with a short grace period) or click, close on
 *  Escape, outside click or scroll; keyed by pathname, so navigating resets it. Below 900px the Menu dialog takes over. */
function NavBar({ entries, pathname }: { entries: NavEntry[]; pathname: string }) {
  const [open, setOpen] = useState<string | null>(null);
  const root = useRef<HTMLElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const baseId = useId();

  const cancel = () => { if (timer.current) clearTimeout(timer.current); timer.current = null; };
  const show = (key: string) => { cancel(); setOpen(key); };
  const hideSoon = () => { cancel(); timer.current = setTimeout(() => setOpen(null), 160); };
  const canHover = () => matchMedia('(hover: hover) and (pointer: fine)').matches;

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(null); };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      const btn = root.current?.querySelector<HTMLButtonElement>(`[data-dd="${open}"]`);
      setOpen(null);
      btn?.focus();
    };
    const startY = scrollY;
    const onScrollAway = () => { if (Math.abs(scrollY - startY) > 40) setOpen(null); };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    addEventListener('scroll', onScrollAway, { passive: true });
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
      removeEventListener('scroll', onScrollAway);
    };
  }, [open]);

  useEffect(() => cancel, []);

  return (
    <nav className="hdr__nav" aria-label="Main" ref={root}>
      <ul>
        {entries.map((e) => {
          if (!e.items) {
            return (
              <li key={e.label}>
                <Link prefetch={false} href={e.href} aria-current={pathname === e.href ? 'page' : undefined}>
                  <Roll>{e.label}</Roll>
                </Link>
              </li>
            );
          }
          const isOpen = open === e.label;
          const panelId = `${baseId}-${e.label}`;
          const here = e.items.some((it) => it.href === pathname);
          return (
            <li
              key={e.label}
              className="hdr__dd"
              data-open={isOpen || undefined}
              onMouseEnter={() => { if (canHover()) show(e.label); }}
              onMouseLeave={() => { if (canHover()) hideSoon(); }}
            >
              <button
                type="button"
                className="hdr__dd-btn"
                data-dd={e.label}
                data-here={here || undefined}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => (isOpen ? setOpen(null) : show(e.label))}
              >
                <Roll>{e.label}</Roll>
                <span className="hdr__chev" aria-hidden="true" />
              </button>
              <div className="dd" id={panelId}>
                <ul>
                  {e.items.map((it) => (
                    <li key={it.href + it.label}>
                      <Link
                        prefetch={false}
                        href={it.href}
                        className="dd__item"
                        aria-current={pathname === it.href ? 'page' : undefined}
                        onClick={() => setOpen(null)}
                      >
                        <span className="dd__name">{it.label}</span>
                        <span className="dd__note">{it.note}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
