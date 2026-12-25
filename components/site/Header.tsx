'use client';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useId, useRef, useState } from 'react';
import { Logo } from './Logo';
import { Button } from './Button';
import { nav, site, type NavEntry, type NavItem } from '@/data/shell';
import { pictures, subjects } from '@/data/subjects';
import { onScroll, startScroll, stopScroll } from '@/engine';
import { applyTone } from '@/engine/tone';

/**
 * Header: logo, three panels (Systems, Websites, Growth), Work, About and the call. It takes the colour of
 * the section under it and steps aside on the way down. A panel is a row of full-height bands, one per page,
 * each in the colour that page owns. On phones the same bands stack into the menu.
 */
export function Header() {
  const menu = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const pathname = usePathname();
  const [opened, setOpened] = useState(false); // the menu's pictures load on first open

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
    setOpened(true);
    d.showModal();
    stopScroll();
  };
  const close = () => menu.current?.close();
  const here = (href: string) => (pathname === href ? 'page' as const : undefined);

  return (
    <>
      <header className="hdr">
        <Link prefetch={false} href="/" className="hdr__logo" aria-label="BrandBase, home" aria-current={here('/')}>
          <Logo title={null} />
        </Link>
        <NavBar key={pathname} entries={nav.primary} pathname={pathname} />
        <Button href={site.cta.href} small>{site.cta.label}</Button>
        <button type="button" className="hdr__menu hdr__item" onClick={open} aria-haspopup="dialog">
          Menu<span className="bars" aria-hidden="true"><i /><i /></span>
        </button>
      </header>

      <dialog
        ref={menu}
        className="menu"
        aria-labelledby={titleId}
        onClose={() => startScroll()}
        onClick={(e) => { if ((e.target as Element).closest('a')) close(); }}
      >
        <div className="menu__in">
          <div className="menu__top">
            <Link prefetch={false} href="/" className="hdr__logo" aria-label="BrandBase, home"><Logo title={null} /></Link>
            <h2 id={titleId} className="sr-only">Menu</h2>
            <button type="button" className="menu__close" onClick={close}>Close<i aria-hidden="true" /></button>
          </div>
          <nav className="menu__all" aria-label="All pages">
            {nav.primary.flatMap((e) => (e.label === 'Websites' && e.items ? [
              <div className="menu__band menu__band--many" data-subject="websites" key={e.label}>
                {e.items.map((it) => {
                  const pic = pictures[subjects[it.href].picture!];
                  return (
                    <Link prefetch={false} key={it.href} href={it.href} aria-current={here(it.href)}>
                      <span className="menu__name">{it.label}</span>
                      {opened ? <Image className="menu__small" src={pic.src} alt="" width={pic.width} height={pic.height} sizes="64px" /> : null}
                    </Link>
                  );
                })}
              </div>,
            ] : (e.items ?? []).map((it) => {
              const s = subjects[it.href];
              const pic = s.picture && pictures[s.picture];
              return (
                <div className="menu__band menu__band--one" data-subject={s.id} key={it.href}>
                  <Link prefetch={false} href={it.href} aria-current={here(it.href)}>
                    <span className="menu__name">{it.label}</span>
                    <span className="menu__note">{it.note}</span>
                  </Link>
                  {opened && pic ? <Image className="menu__pic" src={pic.src} alt="" width={pic.width} height={pic.height} sizes="140px" /> : null}
                </div>
              );
            })))}
          </nav>
          <div className="menu__foot">
            {[...nav.primary.filter((e) => e.href), { label: 'Contact', href: site.cta.href }].map((e) => (
              <Link prefetch={false} key={e.label} href={e.href!} aria-current={here(e.href!)}>{e.label}</Link>
            ))}
            <div className="menu__call">
              <Button href={site.cta.href} arrow="→">{site.cta.label}</Button>
              <a href={site.phoneHref}>{site.phone}</a>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}

/** Panels open on hover (after a beat, so crossing the header doesn't trigger them) or on click, and close on
 *  Escape, an outside click, or a scroll once the pointer is elsewhere. Keyed by pathname, so navigating resets them. */
let fetched = false; // the panels' pictures, kept from page to page
function NavBar({ entries, pathname }: { entries: NavEntry[]; pathname: string }) {
  const [open, setOpen] = useState<string | null>(null);
  const [seen, setSeen] = useState(fetched); // pictures load once the page is quiet, so they are there before the first hover
  const root = useRef<HTMLElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const over = useRef(false); // the pointer is on an item or its panel, or left it a moment ago: a panel still unrolling can slip from under it
  const baseId = useId();

  const cancel = () => { if (timer.current) clearTimeout(timer.current); timer.current = null; };
  const fetchPictures = () => setSeen(true);
  const show = (key: string) => { cancel(); fetchPictures(); setOpen(key); };
  const later = (fn: () => void, ms: number) => { cancel(); timer.current = setTimeout(fn, ms); };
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
    const onFocus = (e: FocusEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(null); };
    const startY = window.scrollY; // with "window.": the build folds a bare scrollY into the later reads
    // Under the pointer it stays, however far the page scrolls
    const onScrollAway = () => { if (Math.abs(scrollY - startY) > 40 && !over.current) setOpen(null); };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    document.addEventListener('focusin', onFocus);
    addEventListener('scroll', onScrollAway, { passive: true });
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('focusin', onFocus);
      removeEventListener('scroll', onScrollAway);
    };
  }, [open]);

  useEffect(() => cancel, []);
  useEffect(() => { if (seen) fetched = true; }, [seen]);

  useEffect(() => {
    if (fetched || !matchMedia('(min-width: 900px)').matches) return; // phones have the menu instead
    let wait: ReturnType<typeof setTimeout> | undefined;
    const soon = () => { wait = setTimeout(() => setSeen(true), 800); };
    if (document.readyState === 'complete') soon();
    else addEventListener('load', soon, { once: true });
    return () => { removeEventListener('load', soon); clearTimeout(wait); };
  }, []);

  return (
    <nav className="hdr__nav" aria-label="Main" ref={root} onPointerEnter={fetchPictures}>
      <ul>
        {entries.map((e) => {
          if (!e.items) {
            return (
              <li key={e.label}>
                <Link prefetch={false} className="hdr__item" href={e.href} aria-current={pathname === e.href ? 'page' : undefined}>{e.label}</Link>
              </li>
            );
          }
          const isOpen = open === e.label;
          const panelId = `${baseId}-${e.label}`;
          return (
            <li
              key={e.label}
              data-open={isOpen || undefined}
              onMouseEnter={() => { if (canHover()) { over.current = true; if (open) show(e.label); else later(() => show(e.label), 90); } }}
              onMouseLeave={() => { if (canHover()) later(() => { over.current = false; setOpen(null); }, 240); }}
            >
              <button
                type="button"
                className="hdr__item"
                data-dd={e.label}
                data-here={e.items.some((it) => it.href === pathname) || undefined}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={(ev) => (isOpen && ev.detail === 0 ? setOpen(null) : show(e.label))}
              >
                {e.label}<span className="hdr__chev" aria-hidden="true" />
              </button>
              <div className="bands" id={panelId}>
                <ul>
                  {e.items.map((it) => (
                    <li key={it.href}><Band item={it} here={pathname === it.href} pictured={seen} onPick={() => setOpen(null)} /></li>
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

function Band({ item, here, pictured, onPick }: { item: NavItem; here: boolean; pictured: boolean; onPick: () => void }) {
  const s = subjects[item.href];
  const pic = s.picture && pictures[s.picture];
  return (
    <Link prefetch={false} className="band" data-subject={s.id} href={item.href} aria-current={here ? 'page' : undefined} onClick={onPick}>
      <span className="band__name">{item.label}</span>
      <span className="band__note">{item.note}</span>
      {pictured && pic ? <span className="band__pic"><Image src={pic.src} alt="" width={pic.width} height={pic.height} sizes="24vw" loading="eager" fetchPriority="low" decoding="sync" /></span> : null}
      {pictured && s.screen ? <span className="band__pic band__pic--phone phone"><span className="phone__screen"><Image src={s.screen} alt="" width={520} height={3333} sizes="160px" loading="eager" fetchPriority="low" decoding="sync" /></span></span> : null}
    </Link>
  );
}
