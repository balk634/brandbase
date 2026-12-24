import Image from 'next/image';
import { pricingPage } from '@/data/pages';
import { pictures, type Picture } from '@/data/subjects';
import { Go } from '../Button';

const { board } = pricingPage;
const PIC: Record<string, Picture> = { medbase: pictures.strip, foodbase: pictures.clock, custom: pictures.carton, websites: pictures.sign };

/** Four panels, four prices, all in view. Each in the colour of what it buys. */
export function Prices() {
  return (
    <section className="pr" id="rates" aria-labelledby="rates-title">
      <div className="pr__head wrap grid head" data-tone="white">
        <h2 className="h-l" id="rates-title">{board.title}</h2>
        <p>{board.intro}</p>
      </div>
      <ul className="pr__all">
        {board.rows.map((r) => (
          <li key={r.name} data-subject={r.subject}>
            <h3>{r.name}</h3>
            <p className="pr__price h-xl">{r.price}</p>
            <p className="pr__note">{r.note}</p>
            <div className="pr__body">
              <ul>{r.inside.map((x) => <li key={x}>{x}</li>)}</ul>
              <span className="pr__pic" aria-hidden="true"><Image {...PIC[r.subject]} alt="" sizes="(min-width: 900px) 20vw, 34vw" /></span>
            </div>
            <Go href={r.href}>{r.cta}</Go>
          </li>
        ))}
      </ul>
      <div className="pr__always wrap grid" data-tone="white">
        <h2 className="h-l">{board.alwaysTitle}</h2>
        <ul>{board.always.map((x) => <li key={x}>{x}</li>)}</ul>
      </div>
    </section>
  );
}
