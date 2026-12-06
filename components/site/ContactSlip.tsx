'use client';
import { useState } from 'react';
import { sendEmail } from '@/app/actions';
import { contactPage } from '@/data/pages';

/**
 * The enquiry form as a slip torn from a pad. Sending it hands the slip across the counter:
 * the slip folds away and its pink carbon copy appears with a token number.
 * Posts to the existing sendEmail server action (honeypot + time check included).
 */
export function ContactSlip() {
  const f = contactPage.form;
  const [startedAt] = useState(() => Date.now().toString());
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');
  const [error, setError] = useState('');
  const [selectedKind, setSelectedKind] = useState(f.kinds[0] ?? '');
  const [sent, setSent] = useState({ name: '', kind: '', token: '' });

  async function action(data: FormData) {
    setStatus('sending');
    setError('');
    const kind = String(data.get('leadType') || '');
    data.set('subject', `Website enquiry${kind ? `: ${kind}` : ''}`);
    const res = await sendEmail(data);
    if (res.success) {
      const name = String(data.get('name') || '').trim().split(/\s+/)[0];
      setSent({ name, kind: kind || 'Enquiry', token: String((Math.floor(Date.now() / 60000) % 900) + 100) });
      setStatus('done');
    } else {
      setError(res.error || f.error);
      setStatus('error');
    }
  }

  if (status === 'done') {
    return (
      <div className="kept" role="status">
        <div className="kept__record record">
          <p className="record__kind label"><span>Token {sent.token}</span><i>Copy</i></p>
          <p className="record__row recorded"><span>{sent.kind}</span><span>Received</span><span>Reply ≤ 24 h</span></p>
        </div>
        <h3 className="kept__title">{f.doneTitle}</h3>
        <p className="kept__body">{f.done(sent.name || 'there')}</p>
        <button type="button" className="link kept__again" onClick={() => setStatus('idle')}>{f.again}</button>
      </div>
    );
  }

  return (
    <form className="pad slip" action={action} aria-describedby="slip-note">
      <p className="pad__note" id="slip-note">{f.note}</p>
      <input type="hidden" name="formStartedAt" value={startedAt} readOnly />
      <div className="pad__trap" aria-hidden="true">
        <label>Leave this empty <input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <div className="pad__row pad__row--two">
        <label className="field">
          <span className="field__label label">{f.name}</span>
          <input name="name" aria-label={f.name} required autoComplete="name" maxLength={120} />
        </label>
        <label className="field">
          <span className="field__label label">{f.email}</span>
          <input name="email" aria-label={f.email} type="email" required autoComplete="email" inputMode="email" />
        </label>
      </div>
      <label className="field">
        <span className="field__label label">{f.phone} <em>({f.optional})</em></span>
        <input name="phone" aria-label={f.phone} type="tel" autoComplete="tel" inputMode="tel" maxLength={40} />
      </label>

      <fieldset className="field kinds">
        <legend className="field__label label">{f.kindLegend}</legend>
        <div className="kinds__list">
          {f.kinds.map((k) => (
            <label key={k} className="kind">
              <input
                type="radio"
                name="leadType"
                value={k}
                checked={selectedKind === k}
                onChange={() => setSelectedKind(k)}
              />
              <span>{k}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <label className="field">
        <span className="field__label label">{f.message}</span>
        <textarea name="message" aria-label={f.message} required rows={4} maxLength={5000} placeholder={f.placeholder} />
      </label>

      {status === 'error' ? <p className="pad__error" role="alert">{error}</p> : null}

      <div className="pad__foot">
        <p className="pad__preview recorded" aria-live="polite">
          <span>Slip queued: {selectedKind}</span>
          <span>Reply ≤ 24 h</span>
        </p>
        <button type="submit" className="btn" disabled={status === 'sending'}>
          <span className="btn__roll">
            <span>{status === 'sending' ? f.sending : f.submit}</span>
            <span aria-hidden="true">{status === 'sending' ? f.sending : f.submit}</span>
          </span>
          <span className="btn__arrow" aria-hidden="true">→</span>
        </button>
      </div>
    </form>
  );
}
