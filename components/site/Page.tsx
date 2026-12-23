// Parts every page can end with: the questions, and the band that leads to the next page.
import Image from 'next/image';
import Link from 'next/link';
import { site } from '@/data/site';
import { pictures, subjects } from '@/data/subjects';
import { Arrow } from './Button';

/** Questions: the head stays put on the left, native details on the right. */
export function Faq({ title, note, items, id = 'questions' }: { title: string; note: string; items: { q: string; a: string }[]; id?: string }) {
  return (
    <section className="questions wrap" id={id} data-tone="paper" aria-labelledby={`${id}-title`}>
      <div className="questions__body grid">
        <div className="questions__head">
          <h2 className="h-xl" id={`${id}-title`} data-split="lines">{title}</h2>
          <p className="questions__note" data-reveal="up">{note}</p>
          <a className="questions__phone link" href={site.phoneHref}>{site.phone}</a>
        </div>
        <div className="faq">
          {items.map((f) => (
            <details key={f.q} name={id}>
              <summary><span className="faq__q">{f.q}</span><span className="faq__x" aria-hidden="true" /></summary>
              <p className="faq__a">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function faqSchema(items: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}

const TONES = { medbase: 'yellow', foodbase: 'red', custom: 'blue', websites: 'mint', growth: 'pink', brand: 'lilac', studio: 'paper' } as const;

/** The way on: one band in the colour the next page owns, with its picture. */
export function NextPage({ label, name, href }: { label: string; name: string; href: string }) {
  const s = subjects[href] ?? { id: 'studio' as const };
  const pic = s.picture && pictures[s.picture];
  // The arrow stays with the last word, so it never lands on a line of its own.
  const cut = name.lastIndexOf(' ') + 1;
  const head = name.slice(0, cut), last = name.slice(cut);
  return (
    <section className="next" data-subject={s.id} data-tone={TONES[s.id]} aria-label={label}>
      <Link prefetch={false} href={href} className="next__link wrap">
        <span className="next__label">{label}</span>
        <span className="next__name">{head}<span className="next__last">{last}<span className="next__go"><Arrow /></span></span></span>
        {pic ? <span className="next__pic" aria-hidden="true"><Image src={pic.src} alt="" width={pic.width} height={pic.height} sizes="(min-width: 600px) 32vw, 14rem" /></span> : null}
        {s.screen ? <span className="next__pic next__pic--phone phone" aria-hidden="true"><span className="phone__screen"><Image src={s.screen} alt="" width={520} height={3333} sizes="(min-width: 600px) 17vw, 8rem" /></span></span> : null}
      </Link>
    </section>
  );
}
