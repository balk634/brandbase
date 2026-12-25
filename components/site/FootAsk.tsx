'use client';
// Two answers write the first message to us. The message takes the colour and the picture of what we would build,
// and opens in WhatsApp ready to send. It starts on whatever the page is about.
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { footer } from '@/data/footer';
import { site } from '@/data/shell';
import { swap } from '@/engine/swap';
import { pictures } from '@/data/subjects';
import { Button } from './Button';

const { ask } = footer;

export function FootAsk() {
  const pathname = usePathname();
  return <Message key={pathname} start={ask.start[pathname] ?? [0, 0]} />;
}

function Message({ start }: { start: [number, number] }) {
  const [[k, f], choose] = useState(start);
  const [touched, setTouched] = useState(false);
  const kind = ask.kinds[k], fix = kind.fixes[f];
  const name = fix.picture ?? kind.picture, picture = pictures[name];
  const lines = [`${ask.hello} ${kind.says}.`, fix.says, ask.end];
  const set = (next: [number, number]) => swap(() => { choose(next); setTouched(true); });

  return (
    <div className="ask" data-subject={fix.subject ?? kind.subject} data-moved={touched || undefined}>
      <fieldset>
        <legend>{ask.kind}</legend>
        <div className="picks">
          {ask.kinds.map((x, i) => (
            <label className="pick" key={x.id}>
              <input className="sr-only" type="radio" name="foot-kind" checked={i === k} onChange={() => set([i, 0])} />{x.label}
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend>{ask.fix}</legend>
        <div className="picks">
          {kind.fixes.map((x, i) => (
            <label className="pick" key={x.label}>
              <input className="sr-only" type="radio" name="foot-fix" checked={i === f} onChange={() => set([k, i])} />{x.label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="ask__msg">
        <div className="ask__in">
          <span className="ask__pic" key={name} aria-hidden="true">
            <Image src={picture.src} alt="" width={picture.width} height={picture.height} sizes="(min-width: 1024px) 17rem, 10rem" />
          </span>
          <p className="ask__text" aria-live="polite" aria-atomic="true">
            {lines.map((l) => <span key={l}>{l} </span>)}
          </p>
        </div>
      </div>
      <div className="ask__send">
        <Button href={`${site.whatsapp}?text=${encodeURIComponent(lines.join(' '))}`} arrow="↗" newTab>{ask.send}</Button>
        <p>{ask.note}</p>
      </div>
    </div>
  );
}
