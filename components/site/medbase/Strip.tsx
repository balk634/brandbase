// A strip of ten capsules that empties as you scroll, and the count beside it that follows. The full strip lies
// underneath, the empty one on top, uncovered one pocket at a time (MedbaseDriver). Without motion it stays full.
import Image from 'next/image';
import { medbase } from '@/data/medbase';

const { stock } = medbase.desk;
// Middle of each capsule in the picture, in percent: the top row from the left, then the bottom row
const CAPSULES = [[20.3, 49.3], [32.9, 42.9], [45.3, 36.6], [57.7, 30.2], [70, 23.8], [29.2, 74.2], [42, 67.7], [54.7, 61], [67.5, 54.4], [79.7, 47.7]];
const SIZES = '(min-width: 1024px) 53vw, 100vw';

export function Strip() {
  return (
    <div className="stock__pic" data-strip>
      <div className="strip" data-strip-pic>
        <Image src="/images/medbase/strip-full.webp" alt={stock.alt} width={1200} height={1000} sizes={SIZES} />
        <Image className="strip__empty" data-strip-empty src="/images/medbase/strip-empty.webp" alt="" width={1200} height={1000} sizes={SIZES} />
        {CAPSULES.map(([x, y]) => (
          <span key={x} className="strip__cap" data-capsule aria-hidden="true" style={{ left: `${x}%`, top: `${y}%` }}>
            <Image src="/images/medbase/capsule.webp" alt="" width={208} height={224} sizes="(min-width: 1024px) 9vw, 17vw" />
          </span>
        ))}
      </div>
      <p className="stock__tag">
        <b>{stock.item}</b>
        <span className="stock__left" data-strip-left><span>{stock.left}</span><span aria-hidden="true">{stock.then}</span></span>
        <span>{stock.batch}</span>
      </p>
    </div>
  );
}
