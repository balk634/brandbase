'use client';
// Say what you run and the whole page takes on the colour and the picture of what we would build for you.
// Posts to the existing sendEmail server action (its honeypot and time check included).
import Image from 'next/image';
import { useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { gsap } from 'gsap';
import { sendEmail } from '@/app/actions';
import { contactPage } from '@/data/pages';
import { site } from '@/data/shell';
import { pictures } from '@/data/subjects';
import { setSectionTone } from '@/engine/tone';
import { BtnBody, Button, btnClass } from '../Button';

const { hero, form: f, direct } = contactPage;

export function ContactForm() {
  const [startedAt] = useState(() => Date.now().toString());
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');
  const [error, setError] = useState('');
  const [kind, setKind] = useState('');
  const [name, setName] = useState('');
  const root = useRef<HTMLElement>(null);
  const now = f.kinds.find((k) => k.value === kind);
  const picture = pictures[now?.picture ?? 'bell'];

  const pick = (value: string) => {
    flushSync(() => setKind(value));
    const el = root.current;
    const next = f.kinds.find((k) => k.value === value);
    if (!el || !next) return;
    setSectionTone(el, next.tone);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.fromTo(el.querySelector('[data-thing]'), { yPercent: -36, rotation: -18, scale: 0.8, autoAlpha: 0 }, { yPercent: 0, rotation: 0, scale: 1, autoAlpha: 1, duration: 0.85, ease: 'back.out(1.4)', clearProps: 'all' });
  };

  // Sent from onSubmit, not from the form's action: React empties a form after its action, even when it failed.
  async function send(data: FormData) {
    setStatus('sending');
    setError('');
    data.set('subject', `Website enquiry${kind ? `: ${kind}` : ''}`);
    // A dropped connection throws. The message stays in the form and the error says what to do.
    const res = await sendEmail(data).catch(() => ({ success: false, error: undefined }));
    if (res.success) {
      setName(String(data.get('name') || '').trim().split(/\s+/)[0]);
      setStatus('done');
    } else {
      setError(res.error || f.error);
      setStatus('error');
    }
  }

  return (
    <section className="ct" id="top" ref={root} data-subject={now?.subject ?? 'studio'} data-tone="paper" aria-labelledby="page-title">
      <div className="wrap grid">
        <div className="ct__say">
          <h1 className="h-hero" id="page-title" data-split="lines" data-intro>{hero.title}</h1>
          <p className="lead">{hero.intro}</p>
        </div>

        <div className="ct__form">
          {status === 'done' ? (
            <div className="ct__done" role="status">
              <h2 className="h-xl">{f.doneTitle}</h2>
              <p className="lead">{f.done(name || 'there')}</p>
              <button type="button" className={btnClass({ variant: 'ghost' })} onClick={() => setStatus('idle')}><BtnBody>{f.again}</BtnBody></button>
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); void send(new FormData(e.currentTarget)); }} aria-label={f.title}>
              <input type="hidden" name="formStartedAt" value={startedAt} readOnly />
              <div className="ct__trap" aria-hidden="true">
                <label>Leave this empty <input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
              </div>

              <fieldset className="field ct__kinds">
                <legend>{f.kindLegend}</legend>
                <div className="picks">
                  {f.kinds.map((k) => (
                    <label key={k.value} className="pick">
                      <input className="sr-only" type="radio" name="leadType" value={k.value} checked={kind === k.value} onChange={() => pick(k.value)} />
                      <span>{k.value}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <label className="field">
                <span>{f.message}</span>
                <textarea name="message" required rows={4} maxLength={5000} placeholder={f.placeholder} />
              </label>
              <div className="ct__two">
                <label className="field"><span>{f.name}</span><input name="name" required autoComplete="name" maxLength={120} /></label>
                <label className="field"><span>{f.phone} <em>({f.optional})</em></span><input name="phone" type="tel" autoComplete="tel" inputMode="tel" maxLength={40} /></label>
              </div>
              <label className="field"><span>{f.email}</span><input name="email" type="email" required autoComplete="email" inputMode="email" /></label>

              {status === 'error' ? <p className="ct__error" role="alert">{error}</p> : null}
              <div className="ct__send">
                <button type="submit" className={btnClass({ arrow: '→' })} disabled={status === 'sending'}><BtnBody arrow="→">{status === 'sending' ? f.sending : f.submit}</BtnBody></button>
                <p>{f.note}</p>
              </div>
            </form>
          )}
        </div>

        <div className="ct__thing" aria-hidden="true"><span data-thing><Image src={picture.src} alt="" width={picture.width} height={picture.height} sizes="24vw" /></span></div>
        <div className="ct__direct">
          <h2>{direct.title}</h2>
          <dl>
            {direct.items.map((d) => (
              <div key={d.k}><dt>{d.k}</dt><dd>{d.href ? <a className="link" href={d.href}>{d.v}</a> : d.v}</dd></div>
            ))}
          </dl>
          <Button href={site.whatsapp} variant="ghost" arrow="↗" newTab>{direct.whatsapp}</Button>
        </div>
      </div>
    </section>
  );
}
