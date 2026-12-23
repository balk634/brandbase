import Image from 'next/image';
import { home } from '@/data/home';
import { work } from '@/data/site';
import { Go } from '../Button';

const { websites } = home;

/** Eight real sites on phones, each a link to the live one. The page scroll moves the sites inside the glass. */
export function Shops() {
  return (
    <div className="hs">
      <div className="hs__head wrap grid head">
        <h3 className="h-l" id="shops-title" data-split="lines">{websites.shopsTitle}</h3>
        <div><p>{websites.shopsNote}</p><Go href="/our-work">{websites.all}</Go></div>
      </div>
      <ul className="hs__row" data-shops tabIndex={0} aria-labelledby="shops-title">
        {work.filter((w) => w.phone).map((w) => (
          <li key={w.name}>
            <a href={w.url} target="_blank" rel="noopener">
              <span className="phone"><span className="phone__screen"><Image data-shop src={w.phone!} alt="" width={520} height={3333} sizes="(min-width: 900px) 18vw, (min-width: 600px) 25vw, 50vw" /></span></span>
              <span className="hs__name">{w.name}</span>
              <span className="hs__what">{w.sector}{w.city ? `, ${w.city}` : ''}</span>
              <span className="sr-only"> (opens the live site in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
