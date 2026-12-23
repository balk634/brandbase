'use client';
// Nothing goes out until the owner says yes. Press Approve and the rubber stamp comes down on that post.
import Image from 'next/image';
import { useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { gsap } from 'gsap';
import { home } from '@/data/home';
import { pictures } from '@/data/subjects';
import { BtnBody, btnClass } from '../Button';
import { BakeryPost, DentalPost, GymPost } from '../growth/Posts';
import { useDemo } from '../useDemo';

const { week } = home.growth;
const POSTS = { bakery: BakeryPost, dental: DentalPost, gym: GymPost } as Record<string, typeof BakeryPost>;
const SIZES = '(min-width: 900px) 36vw, (min-width: 600px) 60vw, 92vw';

export function Approve() {
  const root = useRef<HTMLDivElement>(null);
  const [yes, setYes] = useState<string[]>([]);
  const approve = (id: string) => {
    const card = root.current?.querySelector<HTMLElement>(`[data-post="${id}"]`);
    if (!card || yes.includes(id)) return;
    const done = () => flushSync(() => setYes((l) => [...l, id]));
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { done(); return; }
    const stamp = card.querySelector('.ha__tool');
    gsap.timeline()
      .set(stamp, { autoAlpha: 1 })
      .fromTo(stamp, { xPercent: 60, yPercent: -90, rotation: 14 }, { xPercent: 0, yPercent: 0, rotation: 0, duration: 0.45, ease: 'power3.in' })
      .to(stamp, { scale: 0.94, duration: 0.08, yoyo: true, repeat: 1 })
      .call(done)
      .fromTo(card.querySelector('.ha__art'), { y: 5 }, { y: 0, duration: 0.5, ease: 'elastic.out(1, 0.35)' }, '<')
      .to(stamp, { xPercent: 50, yPercent: -110, rotation: 18, duration: 0.6, ease: 'power3.in' }, '+=0.12')
      .set(stamp, { autoAlpha: 0 });
  };
  const mine = useDemo(root, () => approve('bakery'), { delay: 1000, share: 0.35 });

  return (
    <div className="ha" ref={root}>
      <ul aria-label={week.label}>
        {week.posts.map((p) => {
          const Post = POSTS[p.id];
          const done = yes.includes(p.id);
          return (
            <li key={p.id} data-post={p.id} data-done={done || undefined}>
              <div className="ha__art" aria-hidden="true">
                <Post sizes={SIZES} />
                <span className="ha__mark">{week.stamp}</span>
                <Image className="ha__tool" src={pictures.stamp.src} alt="" width={1100} height={1100} sizes="(min-width: 900px) 20vw, (min-width: 600px) 33vw, 53vw" />
              </div>
              <div className="ha__bar">
                <p><b>{p.day}</b><span role="status">{done ? week.done : week.waiting}</span></p>
                <button type="button" className={btnClass({ small: true })} disabled={done} onClick={() => { mine(); approve(p.id); }}>
                  <BtnBody>{week.action}</BtnBody><span className="sr-only"> the post for {p.name}</span>
                </button>
              </div>
            </li>
          );
        })}
      </ul>
      <p className="note">{week.note}</p>
    </div>
  );
}
