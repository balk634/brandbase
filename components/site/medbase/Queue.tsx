'use client';
// The live queue, working. Each button moves a patient to the next column, as it does in MedBase.
// Once it is on screen it plays one hand-off by itself, so it is clear that the cards move; after that it belongs to the
// visitor. Never off screen: on a phone the columns change height, and that would push the page someone is reading.
import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { gsap } from 'gsap';
import { flip, useFlip } from '@/engine/flip';
import { useDemo } from '../useDemo';
import { medbase, type Patient, type Stage } from '@/data/medbase';

const { queue } = medbase;
const ORDER: Stage[] = ['waiting', 'doctor', 'checkout'];
const START: Patient[] = queue.patients;
export const rupees = (n: number) => `₹${n.toLocaleString('en-IN')}`;

export function Queue() {
  useFlip();
  const root = useRef<HTMLDivElement>(null);
  const touched = useRef(false);
  const [list, setList] = useState<Patient[]>(START);
  const [collected, setCollected] = useState(queue.before);
  const [said, setSaid] = useState('');

  const animate = (change: () => void, focus?: () => HTMLElement | null | undefined) => {
    const el = root.current;
    if (!el) return;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const Flip = calm ? undefined : flip();
    const state = Flip?.getState(el.querySelectorAll('[data-flip-id]'));
    flushSync(change);
    focus?.()?.focus({ preventScroll: true });
    if (!state || !Flip) return;
    Flip.from(state, {
      targets: el.querySelectorAll('[data-flip-id]'),
      duration: 0.75,
      ease: 'power3.inOut',
      scale: false,
      simple: true,
      onEnter: (els) => gsap.fromTo(els, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.45, clearProps: 'all' }),
    });
  };

  const move = (p: Patient, byHand: boolean) => {
    const at = ORDER.indexOf(p.stage);
    const next = ORDER[at + 1];
    if (byHand) touched.current = true;
    const card = () => root.current?.querySelector<HTMLElement>(`[data-flip-id="${p.id}"] button`);
    if (next) {
      animate(() => {
        setList((l) => [...l.filter((x) => x.id !== p.id), { ...p, stage: next }]);
        if (byHand) setSaid(`${p.name}: ${queue.stages[next].name}`);
      }, byHand ? card : undefined);
    } else {
      animate(() => {
        setList((l) => l.filter((x) => x.id !== p.id));
        setCollected((c) => c + p.bill);
        setSaid(`${rupees(p.bill)} collected from ${p.name}`);
      }, () => root.current?.querySelector<HTMLElement>('[data-flip-id] button, [data-again]'));
    }
  };

  const again = () => {
    animate(() => { setList(START); setCollected(queue.before); setSaid(''); }, () => root.current?.querySelector<HTMLElement>('[data-flip-id] button'));
  };

  // One hand-off on its own: the doctor finishes with Harsh, then calls Ananya in.
  const second = useRef(0);
  useEffect(() => () => window.clearTimeout(second.current), []);
  const go = (id: string) => {
    const box = root.current?.getBoundingClientRect();
    if (!box || touched.current || document.hidden || box.top < window.innerHeight * -0.2 || box.top > window.innerHeight * 0.8) return;
    const b = root.current?.querySelector<HTMLElement>(`[data-flip-id="${id}"] button`);
    if (b) gsap.timeline().to(b, { scale: 0.95, duration: 0.14 }).to(b, { scale: 1, duration: 0.2, clearProps: 'scale' }).call(() => { if (!touched.current) b.dispatchEvent(new CustomEvent('demo')); }, [], 0.16);
  };
  // Where the lists are stacked it stops after the first: the second would slide two whole lists up the screen.
  useDemo(root, () => {
    go('harsh');
    if (window.matchMedia('(min-width: 900px)').matches) second.current = window.setTimeout(() => go('ananya'), 1400);
  }, { delay: 1800, share: 0.45 });

  return (
    <div className="mq" ref={root} role="group" aria-label={queue.label} data-queue>
      {ORDER.map((stage) => {
        const s = queue.stages[stage];
        const cards = list.filter((p) => p.stage === stage);
        return (
          <section className="mq__col" data-stage={stage} key={stage} aria-label={s.name} data-queue-col>
            <h2 className="mq__name">{s.name} <span className="mq__count">{cards.length}</span></h2>
            <ul className="mq__cards">
              {cards.map((p) => (
                <li className="mq__card" key={p.id} data-flip-id={p.id}>
                  <p className="mq__who">{p.name}</p>
                  <p className="mq__why">{p.why}</p>
                  <DemoButton label={stage === 'checkout' ? `${s.action} ${rupees(p.bill)}` : s.action} who={p.name} onPress={(byHand) => move(p, byHand)} />
                </li>
              ))}
              {cards.length === 0 ? <li className="mq__empty">{list.length === 0 && stage === 'waiting' ? queue.done : s.empty}</li> : null}
            </ul>
            {stage === 'waiting' && list.length === 0 ? <button className="mq__again" type="button" onClick={again} data-again>{queue.again}</button> : null}
            {stage === 'checkout' ? <p className="mq__total"><span>{queue.collected}</span> <b>{rupees(collected)}</b></p> : null}
          </section>
        );
      })}
      <p className="sr-only" role="status">{said}</p>
    </div>
  );
}

/** A real button. The opening demo reaches it through a "demo" event, so a move by hand and a move by itself stay apart. */
function DemoButton({ label, who, onPress }: { label: string; who: string; onPress: (byHand: boolean) => void }) {
  const ref = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const demo = () => onPress(false);
    el.addEventListener('demo', demo);
    return () => el.removeEventListener('demo', demo);
  });
  return <button ref={ref} type="button" className="mq__go" onClick={() => onPress(true)}>{label}<span className="sr-only">, {who}</span></button>;
}
