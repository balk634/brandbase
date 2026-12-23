import Link from 'next/link';
import { footer, nav, site } from '@/data/site';
import { Logo } from './Logo';
import { Button } from './Button';

/** The footer: ask for the call, every page once, and the wordmark standing on the bottom edge. */
export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="foot" id="contact" data-tone="ink" aria-labelledby="foot-title">
      <div className="foot__top wrap grid">
        <h2 className="foot__title h-hero" id="foot-title" data-split="lines">{footer.title}</h2>
        <div className="foot__side">
          <p>{footer.line}</p>
          <div className="btns">
            <Button href={site.cta.href} variant="pink" arrow="→">{site.cta.label}</Button>
            <Button href={site.whatsapp} variant="ghost" onDark arrow="↗" newTab>{footer.whatsapp}</Button>
          </div>
          <a className="foot__phone" href={site.phoneHref}>{site.phone}</a>
        </div>
      </div>

      <div className="wrap">
        <nav className="foot__nav" aria-label="Footer">
          <div className="grid">
            {nav.groups.map((g) => (
              <div className="foot__col" key={g.title}>
                <h3>{g.title}</h3>
                <ul>
                  {g.links.map((l) => <li key={l.href + l.label}><Link prefetch={false} href={l.href}>{l.label}</Link></li>)}
                </ul>
              </div>
            ))}
            <div className="foot__col">
              <h3>Reach us</h3>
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
        <div className="foot__base">
          <p>© {year} BrandBase, {site.city}</p>
          <nav aria-label="Legal">
            <ul>{nav.legal.map((l) => <li key={l.href}><Link prefetch={false} href={l.href}>{l.label}</Link></li>)}</ul>
          </nav>
        </div>
        <div className="foot__mark" aria-hidden="true" data-reveal="up"><Logo title={null} /></div>
      </div>
    </footer>
  );
}
