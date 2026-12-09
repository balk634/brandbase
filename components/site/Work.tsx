import Image from 'next/image';
import Link from 'next/link';
import { front, work } from '@/data/site';

/**
 * 5b · The shopfronts: a reel of live sites. On a desktop with motion the section pins and the
 * reel travels sideways as you scroll; everywhere else it is a native horizontal scroller.
 */
export function Work() {
  return (
    <section className="work-sec" id="work" data-tone="front" data-where="Work" aria-labelledby="work-title">
      <div className="reel" data-reel>
        <div className="reel__head wrap">
          <h2 className="reel__title h-xl" id="work-title" data-split="lines">{front.workTitle}</h2>
          <div className="reel__aside">
            <p className="reel__note">{front.workNote}</p>
            <Link prefetch={false} className="reel__all link" href="/our-work">See all our work</Link>
          </div>
        </div>
        <div className="reel__viewport" data-reel-viewport>
          <ol className="reel__track" data-reel-track>
            {work.slice(0, 7).map((w, i) => (
              <li className="reel__item" key={w.name}>
                <a className="card" href={w.url} target="_blank" rel="noopener" data-work={i}>
                  <span className="card__frame">
                    <Image src={w.image} alt={`${w.name}, ${w.sector}${w.city ? ` in ${w.city}` : ''} (${w.built.join(', ')})`} width={1920} height={912} sizes="(min-width: 1024px) 44vw, 82vw" loading="lazy" data-card-img />
                  </span>
                  <span className="card__meta">
                    <span className="card__no recorded" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                    <h3 className="card__name">{w.name}</h3>
                    <span className="card__where">{w.sector}{w.city ? `, ${w.city}` : ''}</span>
                  </span>
                  <span className="card__built recorded">{w.built.join(', ')}</span>
                  <span className="card__visit recorded">Open the live site <span aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span></span>
                </a>
              </li>
            ))}
          </ol>
        </div>
        <div className="reel__foot wrap" aria-hidden="true">
          <span className="reel__bar"><span data-reel-bar /></span>
        </div>
      </div>
    </section>
  );
}
