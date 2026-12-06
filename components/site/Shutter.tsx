import Link from 'next/link';
import { nav, shutter, site } from '@/data/site';
import { Logo } from './Logo';
import { Button } from './Button';

/** 9 · The footer is the shop closed for the night: the shutter comes down as you arrive. */
export function Shutter() {
  const year = new Date().getFullYear();
  return (
    <footer className="shutter" id="contact" data-tone="counter" data-where="Contact">
      <div className="shutter__housing" aria-hidden="true" />
      <div className="shutter__panel" data-shutter>
        <div className="shutter__ribs" aria-hidden="true" data-shutter-ribs />
        <div className="shutter__paint wrap">
          <h2 className="shutter__line" data-split="lines">{shutter.line}</h2>
          <div className="shutter__side">
            <p className="shutter__sub">{shutter.sub}</p>
            <div className="shutter__actions">
              <Button href={site.cta.href} variant="copy" arrow="→">{site.cta.label}</Button>
              <Button href={site.whatsapp} variant="ghost" onBack arrow="↗" newTab>{shutter.whatsapp}</Button>
            </div>
            <a className="shutter__phone" href={site.phoneHref}>{site.phone}</a>
          </div>
        </div>
        <div className="shutter__mark wrap" aria-hidden="true" data-reveal="clip">
          <Logo title={null} />
        </div>
        <div className="shutter__handle" aria-hidden="true" />
      </div>

      <nav className="shutter__nav wrap" aria-label="Footer">
        <div className="grid">
          {nav.groups.map((g) => (
            <div className="shutter__col" key={g.title}>
              <p className="shutter__col-title">{g.title}</p>
              <ul>
                {g.links.map((l) => <li key={l.href + l.label}><Link prefetch={false} href={l.href}>{l.label}</Link></li>)}
              </ul>
            </div>
          ))}
          <div className="shutter__col">
            <p className="shutter__col-title">Reach us</p>
            <ul>
              <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
              <li><a href={site.phoneHref}>{site.phone}</a></li>
              {site.social.map((s) => (
                <li key={s.href}><a href={s.href} target="_blank" rel="noopener">{s.label}<span className="sr-only"> (opens in a new tab)</span></a></li>
              ))}
            </ul>
          </div>
        </div>
      </nav>

      <div className="shutter__base wrap recorded">
        <p>© {year} BrandBase, {site.city}</p>
        <nav aria-label="Legal">
          <ul>
            {nav.legal.map((l) => <li key={l.href}><Link prefetch={false} href={l.href}>{l.label}</Link></li>)}
          </ul>
        </nav>
        <p>{shutter.colophon}</p>
      </div>
    </footer>
  );
}
