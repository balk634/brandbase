// The example posts. Type is set in markup, the objects are product shots rendered for this page
// (transparent, shadow included), so parts of a picture can move on their own.
// Every post is a size container: all measurements inside are cqw, so one design works as a
// calendar thumbnail and as a poster. Decorative; the parent carries the description.
import Image from 'next/image';

/** name used here: [file in public/images/growth, width, height] */
const SHOTS = {
  tray: ['buns-tray', 1200, 1200], loose: ['buns-loose', 1200, 1200], slab: ['buns-slab', 1000, 1000], butter: ['bun-butter', 900, 900], one: ['bun-single', 700, 700],
  torn1: ['bun-left', 1100, 1100], torn2: ['bun-right', 1100, 1100], crumb: ['bun-macro', 810, 1440], chai: ['chai-cup-yellow', 1000, 1000],
  orange: ['oclock-orange', 1200, 1200], clock: ['oclock-plain', 1200, 1200], hand: ['oclock-minute', 1200, 1200], hand0: ['oclock-hour', 1200, 1200],
  plate: ['iron-plate', 1200, 1200], ice: ['ice-three', 1000, 1000], brush: ['toothbrush-mint', 900, 1200], chaim: ['chai-cup-mint', 900, 900],
} as const;
type ShotName = keyof typeof SHOTS;
// On a phone these run past the edges. Asked for at about twice the pixels shown, which is as fine as the eye gets there.
export const HERO_SIZES = '(min-width: 1024px) 44vw, 80vw';
// How wide each shot is asked for. One answer per picture, wherever it appears on the page: the same object is a
// poster here and a thumbnail there, and two sizes of it would be two downloads.
const PASTRY = '(min-width: 1024px) 12vw, (min-width: 600px) 27vw, 40vw';
const TIP = '(min-width: 1024px) 18vw, (min-width: 600px) 36vw, 53vw';
const SIZES: Partial<Record<ShotName, string>> = {
  slab: '(min-width: 1024px) 24vw, (min-width: 600px) 50vw, 70vw', butter: PASTRY, chai: PASTRY, one: '(min-width: 1024px) 16vw, 35vw',
  crumb: '(min-width: 1024px) 24vw, 58vw', torn1: '(min-width: 1024px) 24vw, 52vw', torn2: '(min-width: 1024px) 24vw, 52vw',
  ice: TIP, brush: TIP, chaim: TIP,
};

type ShotProps = { n: ShotName; sizes?: string; eager?: boolean; first?: boolean } & Record<`data-${string}`, string | undefined>;
export function Shot({ n, sizes = SIZES[n] ?? HERO_SIZES, eager, first, ...data }: ShotProps) {
  const [file, w, h] = SHOTS[n];
  return (
    <Image
      className={`shot shot--${n}`} src={`/images/growth/${file}.webp`} alt="" width={w} height={h} sizes={sizes}
      loading={eager ? 'eager' : 'lazy'} fetchPriority={first ? 'high' : eager ? 'low' : 'auto'} draggable={false} {...data}
    />
  );
}
type Pic = { sizes?: string; eager?: boolean; first?: boolean };

export function BakeryPost(p: Pic) {
  return (
    <div className="post post--bakery">
      <span className="post__pic"><Shot n="tray" {...p} /><Shot n="loose" {...p} data-bun="" /></span>
      <p className="post__big">First batch,<br />6&nbsp;am.</p>
      <p className="post__sign">Subah Bakery</p>
    </div>
  );
}

/** A clock whose first half hour is an orange. --sweep is how much of the orange the hand has uncovered. */
function OrangeClock(p: Pic) {
  return (
    <span className="oclock" data-clock>
      <Shot n="clock" {...p} /><Shot n="orange" {...p} data-orange="" />
      <span className="oclock__hand"><Shot n="hand" {...p} data-hand="" /></span>
      <Shot n="hand0" {...p} />
    </span>
  );
}

export function DentalPost(p: Pic) {
  return (
    <div className="post post--dental">
      <OrangeClock {...p} />
      <div className="post__say">
        <p className="post__big">Orange juice?</p>
        <p className="post__mid">Wait 30 minutes,<br />then brush.</p>
      </div>
      <p className="post__sign">Tara Dental</p>
    </div>
  );
}

export function GymPost(p: Pic) {
  return (
    <div className="post post--gym">
      <Shot n="plate" {...p} data-plate="" />
      <p className="post__big">Nobody feels like Tuesday.</p>
      <p className="post__mid">Come anyway.</p>
      <p className="post__sign">Loha Gym</p>
    </div>
  );
}

/** A pav pulled in two. The halves are separate pictures, so the scroll can pull them. */
function Torn(p: Pic) {
  return <span className="torn" data-torn><Shot n="torn1" {...p} data-half="-1" /><Shot n="torn2" {...p} data-half="1" /></span>;
}

const ReelIcons = () => (
  <svg className="cut__icons" viewBox="0 0 24 116" aria-hidden="true" focusable="false">
    <path d={ICON.heart} /><path d={ICON.comment} transform="translate(0 32)" /><path d={ICON.send} transform="translate(0 64)" /><path d={ICON.save} transform="translate(0 94)" />
  </svg>
);
export const ICON = {
  heart: 'M12 20.500S3 15.400 3 8.900A4.900 4.900 0 0 1 12 6.200a4.900 4.900 0 0 1 9 2.700c0 6.500-9 11.600-9 11.600Z',
  comment: 'M20.500 20.500 19 16.200A8.800 8.800 0 1 0 16 19.200Z',
  send: 'M21.500 2.500 2.500 8.600l8 4.900 4.900 8Zm0 0-11 11',
  save: 'M5 3h14v18l-7-5.500L5 21Z',
};

/** One batch of bread, cut for five channels. */
export function ChannelArt({ id }: { id: string }) {
  switch (id) {
    case 'instagram':
      return (
        <div className="post cut cut--ig">
          <Torn />
          <p className="post__big">You tear it. You don’t cut it.</p>
          <ReelIcons />
          <span className="cut__bar"><i /></span>
        </div>
      );
    case 'facebook':
      return (
        <div className="post cut cut--fb">
          <Shot n="butter" /><Shot n="chai" />
          <p className="post__big">Sunday breakfast</p>
          <p className="post__mid">8 to 11, at the shop</p>
        </div>
      );
    case 'youtube':
      return (
        <div className="post cut cut--yt">
          <Shot n="slab" />
          <p className="post__big">One pav, start to&nbsp;finish</p>
          <svg className="cut__play" viewBox="0 0 40 40" aria-hidden="true" focusable="false"><circle cx="20" cy="20" r="20" /><path d="M15.500 11.500 29 20l-13.500 8.500Z" /></svg>
          <span className="cut__time">8:42</span>
          <span className="cut__bar"><i /></span>
        </div>
      );
    case 'linkedin':
      return (
        <div className="post cut cut--li">
          <Shot n="one" />
          <p className="post__mid">What a 4 am start taught me about hiring</p>
          <span className="cut__page">1 / 6</span>
        </div>
      );
    default:
      return (
        <div className="post cut cut--go">
          <div className="cut__photo"><Shot n="slab" /></div>
          <div className="cut__info">
            <p className="post__mid">Subah Bakery</p>
            <p className="cut__open">Open now, until 1 pm</p>
            <p className="cut__acts"><span>Directions</span><span>Call</span></p>
          </div>
        </div>
      );
  }
}

/** What the tests kept. */
export function KeptArt({ i }: { i: number }) {
  if (i === 0) return <ChannelArt id="instagram" />;
  if (i === 1) return <div className="post cut cut--macro"><Shot n="crumb" /></div>;
  return (
    <div className="post cut cut--seven">
      <Shot n="butter" sizes="(min-width: 768px) 38vw, 75vw" />
      <p className="post__big">7 pm</p>
      <p className="post__mid">Tomorrow’s first batch is out at six.</p>
    </div>
  );
}

const Flat = () => (
  <svg className="fclock" viewBox="0 0 200 200" aria-hidden="true" focusable="false">
    <circle className="fclock__face" cx="100" cy="100" r="96" />
    <g className="fclock__ticks">{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M100 12V${i % 3 ? 20 : 27}`} transform={`rotate(${i * 30} 100 100)`} />)}</g>
    <path className="fclock__hand" d="M100 26V178" /><circle className="fclock__pin" cx="100" cy="100" r="6" />
  </svg>
);

/** The clinic post at one of its six stages. `live` is the big one that the scroll drives. */
export function Redo({ step, live }: { step: number; live?: boolean }) {
  return (
    <div className="post redo" data-step={step} data-redo={live ? '' : undefined} aria-hidden="true">
      <span className="redo__guides"><i /><i /><i /></span>
      {live || step === 0 ? <>
        <p className="redo__para">Acidic foods and drinks such as orange juice may temporarily soften tooth enamel. Our experienced team recommends waiting before brushing. Visit our clinic for all types of dental treatment at affordable prices.</p>
        <span className="redo__foot">Call now: 98XXX XXXXX | Shop 4, Main Road, Opp. Station</span>
        <span className="burst"><b>FREE CHECK-UP!</b></span>
      </> : null}
      {live || step < 5 ? <div className="redo__clock"><Flat /></div> : null}
      {live || step === 5 ? <div className="redo__photo"><OrangeClock /></div> : null}
      <div className="post__say redo__say">
        <p className="post__big">Orange juice?</p>
        <p className="post__mid">Wait 30 minutes,<br />then brush.</p>
      </div>
      <p className="post__sign redo__sign">Tara Dental</p>
    </div>
  );
}

/** Six weeks of the same clinic. No name on any of them, on purpose. */
export const TARA = 6;
export function TaraPost({ i }: { i: number }) {
  const say = (big: React.ReactNode, mid: React.ReactNode) => <div className="post__say"><p className="post__big">{big}</p><p className="post__mid">{mid}</p></div>;
  if (i === 0) return <div className="post post--dental tara"><OrangeClock />{say('Orange juice?', <>Wait 30 minutes,<br />then brush.</>)}</div>;
  if (i === 1) return <div className="post tara tara--mint"><Shot n="ice" />{say('Ice is for drinks.', 'Not for chewing.')}</div>;
  if (i === 2) return <div className="post tara tara--orange"><Shot n="brush" />{say('Bristles bent?', <>Time for a<br />new brush.</>)}</div>;
  if (i === 3) return <div className="post tara tara--two"><span className="oclock"><Shot n="clock" /><span className="oclock__hand"><Shot n="hand" /></span><Shot n="hand0" /></span>{say('Two minutes.', 'Morning and night.')}</div>;
  if (i === 4) return <div className="post tara tara--mint tara--chai"><Shot n="chaim" />{say('Chai stains.', 'Sip, then rinse.')}</div>;
  return <div className="post tara tara--orange tara--type">{say('Nothing hurts?', 'Good. That’s the best time to come in.')}</div>;
}

/** Thumbnails for the month on the approval sheet. */
export function MonthPost({ kind }: { kind: string }) {
  switch (kind) {
    case 'tray': return <div className="post mp mp--tray"><Shot n="slab" /></div>;
    case 'torn': return <div className="post mp mp--torn"><Torn /></div>;
    case 'chai': return <div className="post mp mp--chai"><Shot n="chai" /></div>;
    case 'butter': return <div className="post mp mp--butter"><Shot n="butter" /></div>;
    case 'close': return <div className="post mp mp--close"><Shot n="slab" /></div>;
    case 'crumb': return <div className="post mp mp--crumb"><Shot n="crumb" /></div>;
    case 'six': return <div className="post mp mp--dark"><p className="post__big">6<br />am.</p></div>;
    case 'sunday': return <div className="post mp mp--dark mp--sunday"><p className="post__big">Sun<br />8 to 11</p></div>;
    case 'family': return <div className="post mp mp--tray mp--family"><Shot n="slab" /></div>;
    case 'breakfast': return <div className="post mp mp--pair"><Shot n="butter" /><Shot n="chai" /></div>;
    case 'two': return <div className="post mp mp--pair mp--two"><Shot n="chai" /><Shot n="butter" /></div>;
    default: return <div className="post mp mp--word"><p className="post__big">Sold out by nine.</p></div>;
  }
}
