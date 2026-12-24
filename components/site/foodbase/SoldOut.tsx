// Forty gyoza. As the page scrolls they are sold one by one, and when the last one goes the dish is off the menu.
// Without motion the tray rests at nine left; FoodbaseDriver runs the count.
import Image from 'next/image';
import { foodbase } from '@/data/foodbase';

const { soldOut } = foodbase;
const MADE = 40;
const REST = 9;
/** The order they sell in: scattered, but always the same. */
const turn = (i: number) => (i * 17 + 5) % MADE;

export function SoldOut() {
  return (
    <div className="gyo" data-gyoza>
      <p className="gyo__left" aria-hidden="true"><b data-left>{REST}</b> <span>{soldOut.left}</span></p>
      <div className="gyo__tray" role="img" aria-label={soldOut.alt}>
        {Array.from({ length: MADE }, (_, i) => (
          <span key={i} className={turn(i) >= REST ? 'gyo__one is-sold' : 'gyo__one'} data-turn={turn(i)}>
            <Image src="/images/foodbase/gyoza-single.webp" alt="" width={640} height={640} sizes="(min-width: 900px) 11vw, 22vw" />
          </span>
        ))}
      </div>
      <p className="gyo__done" aria-hidden="true" data-sold><b>{soldOut.done}</b><span>{soldOut.after}</span></p>
    </div>
  );
}
