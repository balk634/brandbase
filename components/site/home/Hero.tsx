import Image from 'next/image';
import Link from 'next/link';
import { home } from '@/data/home';
import { site } from '@/data/site';
import { pictures } from '@/data/subjects';
import { BakeryPost } from '../growth/Posts';
import { Button } from '../Button';

const { hero } = home;

/** The thing each word stands for, set into the line beside it. */
function Thing({ id }: { id: string }) {
  if (id === 'growth') return <span className="thing thing--post"><BakeryPost sizes="(min-width: 900px) 8vw, 12vw" eager /></span>;
  if (id === 'websites') {
    return (
      <span className="thing thing--phone phone">
        <span className="phone__screen"><Image src="/images/work/2026-12/phone/make-my-day.webp" alt="" width={520} height={3333} sizes="(min-width: 900px) 4vw, 7vw" loading="eager" /></span>
      </span>
    );
  }
  const p = pictures[id === 'medbase' ? 'strip' : id === 'foodbase' ? 'noodles' : 'carton'];
  return <span className={`thing thing--${id}`}><Image src={p.src} alt="" width={p.width} height={p.height} sizes={id === 'medbase' ? '(min-width: 900px) 22vw, 32vw' : '(min-width: 900px) 11vw, 14vw'} loading="eager" /></span>;
}

/**
 * What BrandBase does, in one sentence. The coloured words are the way in, each on the colour its page owns.
 * As you scroll, the first of them opens onto the panel that comes next, passed in as children (HomeDriver).
 */
export function Hero({ children }: { children: React.ReactNode }) {
  return (
    <div className="h-top" data-open>
      <div className="h-open"><section className="h-say" id="top" data-tone="white" aria-labelledby="page-title">
        <h1 className="h-say__line wrap" id="page-title">
          {hero.parts.map((p, i) => (typeof p === 'string' ? <span key={i}>{p}</span> : (
            <Link prefetch={false} key={i} href={p.href} className="word" data-subject={p.id} style={{ '--i': i } as React.CSSProperties}>
              <span className="word__thing" aria-hidden="true"><Thing id={p.id} /></span>
              <span className="word__ink">{p.word}</span>
            </Link>
          )))}
        </h1>
        <div className="h-say__foot wrap">
          <div className="btns">
            <Button href={site.cta.href} arrow="→">{site.cta.label}</Button>
            <Button href={site.whatsapp} variant="ghost" arrow="↗" newTab>{hero.whatsapp}</Button>
          </div>
          <p>{hero.note}</p>
        </div>
        <span className="h-open__fill" data-open-fill aria-hidden="true" />
      </section></div>
      <div className="h-panel" data-tone="yellow">
        <span className="h-panel__top" id="systems" />
        {children}
      </div>
    </div>
  );
}
