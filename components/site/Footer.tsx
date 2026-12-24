import Image from 'next/image';
import Link from 'next/link';
import { footer } from '@/data/footer';
import { nav, site } from '@/data/shell';
import { pictures, subjects } from '@/data/subjects';
import { Arrive } from './Arrive';
import { Button } from './Button';
import { FootAsk } from './FootAsk';
import { Logo } from './Logo';

const offers = nav.primary.flatMap((e) => e.items ?? []);
const systems = nav.primary[0].items ?? []; // their names don't say who they are for, so the panel does
const studio = nav.groups[nav.groups.length - 1];

/** The footer: a message to us that writes itself, everything we make in its own colour, and the wordmark on the bottom edge. */
export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="foot" id="contact" data-tone="ink" aria-labelledby="foot-title">
      <div className="foot__top wrap grid">
        <div className="foot__say">
          <h2 className="h-hero" id="foot-title" data-split="lines">{footer.title}</h2>
          <p>{footer.line}</p>
          <Button href={site.cta.href} variant="pink" arrow="→">{site.cta.label}</Button>
        </div>
        <FootAsk />
      </div>

      <nav aria-label={footer.index}>
        <Arrive className="foot__index">
          <ul>
            {offers.map((o) => {
              const s = subjects[o.href];
              const pic = pictures[s.picture!];
              return (
                <li key={o.href}>
                  <Link prefetch={false} href={o.href} data-subject={s.id}>
                    <span className="foot__name">{o.label}</span>
                    {systems.includes(o) ? <span className="foot__for">{o.note}</span> : null}
                    <span className="foot__pic" aria-hidden="true"><Image src={pic.src} alt="" width={pic.width} height={pic.height} sizes="(min-width: 1200px) 13vw, (min-width: 600px) 16vw, 7rem" /></span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </Arrive>
      </nav>

      <div className="wrap">
        <div className="foot__base grid">
          <div className="foot__reach">
            <a href={site.phoneHref}>{site.phone}</a>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </div>
          <nav aria-label={studio.title}>
            <ul>{studio.links.map((l) => <li key={l.href}><Link prefetch={false} href={l.href}>{l.label}</Link></li>)}</ul>
          </nav>
          <ul>
            {site.social.map((s) => (
              <li key={s.href}><a href={s.href} target="_blank" rel="noopener">{s.label}<span className="sr-only"> (opens in a new tab)</span></a></li>
            ))}
          </ul>
          <nav className="foot__legal" aria-label="Legal">
            <ul>{nav.legal.map((l) => <li key={l.href}><Link prefetch={false} href={l.href}>{l.label}</Link></li>)}</ul>
          </nav>
          <p className="foot__copy">© {year} BrandBase, {site.city}</p>
        </div>
        <Arrive className="foot__mark" share={0.4}><Logo title={null} /></Arrive>
      </div>
    </footer>
  );
}
