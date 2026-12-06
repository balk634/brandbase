import type { Metadata } from 'next';
import Link from 'next/link';
import './(site)/site.css';
import { fontVars } from './(site)/fonts';
import { nav, notFound, site } from '@/data/site';
import { Logo } from '@/components/site/Logo';

export const metadata: Metadata = {
  title: `Closed | ${site.name}`,
  description: notFound.body,
  robots: { index: false },
};

/** 404: the shutter is down on this one. Plain HTML, no motion engine. */
export default function GlobalNotFound() {
  return (
    <html lang="en-IN" className={fontVars}>
      <body className="rolling">
        <a className="skip-link" href="#main">Skip to content</a>
        <header className="hdr" style={{ position: 'absolute', '--logo-a': '#fff', '--logo-b': '#fff', color: '#fff' } as React.CSSProperties}>
          <Link href="/" className="hdr__logo" aria-label="BrandBase, home"><Logo title={null} /></Link>
        </header>
        <main className="closed" id="main">
          <p className="closed__code label"><i className="tri tri--down" aria-hidden="true" />Error 404</p>
          <h1 className="closed__title">{notFound.title}</h1>
          <p className="closed__body">{notFound.body}</p>
          <p className="closed__cta">
            <Link className="btn btn--copy" href="/">
              <span className="btn__roll"><span>{notFound.back}</span><span aria-hidden="true">{notFound.back}</span></span>
              <span className="btn__arrow" aria-hidden="true">→</span>
            </Link>
          </p>
          <nav className="closed__more" aria-labelledby="closed-more">
            <p className="label" id="closed-more">{notFound.more}</p>
            {nav.groups[0].links.map((l) => (
              <a key={l.href} className="link" href={l.href}>{l.label}</a>
            ))}
          </nav>
          <div className="shutter__handle" aria-hidden="true" />
        </main>
      </body>
    </html>
  );
}
