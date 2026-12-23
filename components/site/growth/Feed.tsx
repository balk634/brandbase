'use client';
// The hero feed. A thumb flicks past two grey posts and stops on a designed one, which grows to full
// size and wakes up while the rail beside it reacts (liked, saved, sent to a friend).
// One number drives the scroll: --i, the index of the post in the middle of the window. CSS turns it
// into a translate, so nothing is measured and a resize never breaks it. The last stop is a copy of
// the first, so the loop has no seam. Reduced motion: it rests on the first designed post.
import { useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePage } from '@/engine/next';
import { ease } from '@/engine';
import { growth } from '@/data/growth';
import { BakeryPost, DentalPost, GymPost, HERO_SIZES, ICON } from './Posts';
import { UsualPost } from './Usual';

gsap.registerPlugin(ScrollTrigger);

const STOPS = [2, 5, 8, 11]; // positions of the designed posts in the list below
const HOLD = 3.6; // seconds a stop is held
const REST = 0.9; // size of a post while it is only passing by
// What people do with each designed post: the bread gets a like, the tip gets saved, the joke gets sent
const REACT = [['heart', 'send'], ['save'], ['heart', 'send']];
const RAIL = ['heart', 'comment', 'send', 'save'] as const;

const pic = { sizes: HERO_SIZES, eager: true };

/** What each designed post does when the feed stops on it. */
function wake(post: HTMLElement) {
  const q = gsap.utils.selector(post);
  const tl = gsap.timeline();
  tl.fromTo(post, { scale: REST }, { scale: 1, duration: 0.9, ease: ease.out }, 0);
  const bun = q('[data-bun]');
  const hand = q('[data-hand]');
  const plate = q('[data-plate]');
  if (bun.length) {
    tl.fromTo(bun, { xPercent: 0, yPercent: 0, rotation: 0 }, { xPercent: 4.5, yPercent: 3.5, rotation: 5, transformOrigin: '75% 73%', duration: 1.3, ease: ease.out }, 0.25);
  }
  if (hand.length) {
    tl.fromTo(hand, { rotation: -180, transformOrigin: '50% 48.1%' }, { rotation: 0, duration: 1.35, ease: 'power2.inOut' }, 0.15)
      .fromTo(q('[data-orange]'), { '--sweep': '0deg' }, { '--sweep': '180deg', duration: 1.35, ease: 'power2.inOut' }, 0.15)
      .set(q('[data-orange]'), { '--sweep': '360deg' });
  }
  if (plate.length) {
    // It rolls in: turned by exactly as much as it travels
    tl.fromTo(plate, { xPercent: 62, rotation: 83 }, { xPercent: 0, rotation: -12, duration: 1.5, ease: ease.out }, 0);
  }
  return tl;
}

export function Feed() {
  const { hero } = growth;
  const root = useRef<HTMLDivElement>(null);
  const loop = useRef<gsap.core.Timeline | null>(null);
  const seen = useRef(true);
  const held = useRef(false);
  const [paused, setPaused] = useState(false);

  const sync = () => {
    if (held.current || !seen.current) loop.current?.pause();
    else loop.current?.play();
  };
  const toggle = () => {
    held.current = !held.current;
    setPaused(held.current);
    sync();
  };

  usePage(() => {
    const el = root.current;
    const track = el?.querySelector<HTMLElement>('[data-track]');
    if (!el || !track) return;
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const posts = [...track.children].map((c) => c.firstElementChild as HTMLElement);
      const why = [...el.querySelectorAll<HTMLElement>('[data-why]')];
      const rail = [...el.querySelectorAll<HTMLElement>('[data-react]')];
      const say = (k: number) => {
        why.forEach((w, i) => w.toggleAttribute('data-on', i === k));
        rail.forEach((r) => r.toggleAttribute('data-on', !!REACT[k]?.includes(r.dataset.react!)));
      };

      // The first stop wakes once and stays awake; the loop comes back to its copy, already awake.
      wake(posts[STOPS[0]]).delay(0.5);
      say(-1);
      const hello = gsap.delayedCall(1.5, say, [0]);

      const tl = gsap.timeline({ repeat: -1, paused: true });
      tl.set(track, { '--i': STOPS[0] }, 0);
      STOPS.slice(1).forEach((stop, k) => {
        const from = STOPS[k];
        const at = `flick${k}`;
        const w = wake(posts[stop]);
        w.progress(0); // hold the post asleep until the feed reaches it
        tl.addLabel(at, `+=${HOLD}`)
          .call(say, [-1], at)
          .fromTo(posts[from], { scale: 1 }, { scale: REST, duration: 0.45, ease: 'power2.out', immediateRender: false }, at)
          // two flicks of a thumb: each one fast, each one slowing down
          .fromTo(track, { '--i': from }, { '--i': from + 1.55, duration: 0.6, ease: 'power3.out', immediateRender: false }, at)
          .to(track, { '--i': stop, duration: 1.15, ease: ease.out }, `${at}+=0.52`)
          .add(w, `${at}+=0.8`)
          .call(say, [k === STOPS.length - 2 ? 0 : k + 1], `${at}+=1.9`);
      });
      loop.current = tl;
      const st = ScrollTrigger.create({
        trigger: el, start: 'top bottom', end: 'bottom top',
        onToggle: (self) => { seen.current = self.isActive; sync(); },
      });
      seen.current = st.isActive;
      sync();
      return () => {
        hello.kill();
        loop.current = null;
        say(0);
      };
    });
    return () => mm.revert();
  });

  return (
    <div className="feed" ref={root}>
      <div className="feed__window" role="img" aria-label={hero.feedLabel}>
        <div className="feed__track" data-track aria-hidden="true">
          <Frame><UsualPost kind={0} /></Frame><Frame><UsualPost kind={1} /></Frame><Frame><BakeryPost {...pic} first /></Frame>
          <Frame><UsualPost kind={2} /></Frame><Frame><UsualPost kind={3} /></Frame><Frame><DentalPost {...pic} /></Frame>
          <Frame><UsualPost kind={4} /></Frame><Frame><UsualPost kind={5} /></Frame><Frame><GymPost {...pic} /></Frame>
          <Frame><UsualPost kind={0} /></Frame><Frame><UsualPost kind={1} /></Frame><Frame><BakeryPost {...pic} /></Frame>
          <Frame><UsualPost kind={2} /></Frame>
        </div>
      </div>
      <div className="rail" aria-hidden="true">
        {RAIL.map((name) => (
          <span key={name} className={`rail__i rail__i--${name}`} data-react={name} data-on={REACT[0].includes(name) ? '' : undefined}>
            <svg viewBox="0 0 24 24"><path className="rail__line" d={ICON[name]} /><path className="rail__fill" d={ICON[name]} /></svg>
          </span>
        ))}
      </div>
      <div className="feed__foot">
        <div className="feed__why">
          <p className="feed__why-title">{hero.whyTitle}</p>
          <ul>
            {hero.why.map((w, i) => <li key={w} data-why data-on={i === 0 ? '' : undefined}>{w}</li>)}
          </ul>
        </div>
        <button type="button" className="feed__pause" onClick={toggle}>
          <svg viewBox="0 0 10 10" aria-hidden="true">
            {paused ? <path d="M2 1 L9 5 L2 9 Z" /> : <path d="M2 1h2v8H2zM6 1h2v8H6z" />}
          </svg>
          {paused ? hero.play : hero.pause}
          <span className="sr-only"> the feed</span>
        </button>
      </div>
      <p className="feed__note">{hero.note}</p>
    </div>
  );
}

const Frame = ({ children }: { children: React.ReactNode }) => <div className="feed__item">{children}</div>;
