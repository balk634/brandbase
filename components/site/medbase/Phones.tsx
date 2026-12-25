'use client';
// What the patient sees: the WhatsApp chat with the clinic, and her visit page, which really changes language.
import { useId, useState } from 'react';
import { medbase } from '@/data/medbase';
import { swap } from '@/engine/swap';
import { rupees } from './Queue';
import { useVisit } from './visitStore';

const { home } = medbase;
type Lang = (typeof home.langs)[number]['id'];

export function Phones() {
  const id = useId();
  const [lang, setLang] = useState<Lang>('en');
  const t = home.app[lang];
  const { kind, total } = useVisit();
  const [reason, dose] = home.visits[kind][lang];
  return (
    <div className="phones" data-phones>
      <figure className="ph1" data-phone>
        <div className="ph1__bar"><span className="ph1__face" aria-hidden="true">YC</span><span>{home.chat.clinic}</span></div>
        <ol className="ph1__chat">
          {home.chat.messages.map((m) => (
            <li key={m.time} data-msg>
              {m.day ? <p className="ph1__day">{m.day}</p> : null}
              <div className="ph1__msg">
                {m.files?.map((f) => <p className="ph1__file" key={f}><i aria-hidden="true">PDF</i>{f}</p>)}
                <p>{m.text}</p>
                <p className="ph1__time">{m.time}</p>
              </div>
            </li>
          ))}
        </ol>
        <figcaption className="sr-only">WhatsApp messages from the clinic to the patient</figcaption>
      </figure>

      <div className="ph2wrap">
        <fieldset className="langs">
          <legend>{home.langTitle}</legend>
          {home.langs.map((l) => (
            <label key={l.id} lang={l.id}>
              <input type="radio" name={`${id}-lang`} value={l.id} checked={lang === l.id} onChange={() => swap(() => setLang(l.id))} />
              <span>{l.name}</span>
            </label>
          ))}
        </fieldset>
        <div className="ph2" lang={lang} data-phone>
          <p className="ph2__clinic" lang="en">{home.chat.clinic}</p>
          <p className="ph2__hello">{t.hello}</p>
          <div className="ph2__card">
            <p className="ph2__k">{t.visit}</p>
            <p className="ph2__v">{reason}</p>
            <p>{t.by}</p>
          </div>
          <div className="ph2__card">
            <p className="ph2__k">{t.meds}</p>
            <p className="ph2__v" lang="en">{medbase.consult.records[kind].rx.name}</p>
            <p>{dose}</p>
          </div>
          <div className="ph2__card ph2__card--row"><p className="ph2__v">{rupees(total)}</p><p className="ph2__ok">{t.paid}</p></div>
          <p className="ph2__btn">{t.book}</p>
        </div>
      </div>
    </div>
  );
}
