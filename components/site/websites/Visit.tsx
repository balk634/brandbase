// Forty seconds of one visit, as five small screens in a row. All of it is on the page from the start.
import Image from 'next/image';
import { staticPage } from '@/data/websites';
import { ChannelLogo } from '../growth/Logos';

const { visit: v, changes: { shop } } = staticPage;

const screens: Record<(typeof v.steps)[number]['id'], React.ReactNode> = {
  search: (
    <div className="vs vs--search">
      <p className="vs__q"><ChannelLogo name="Google" />{v.search.query}</p>
      <p className="vs__url">{shop.address}</p>
      <p className="vs__t">{v.search.title}</p>
      <p>{v.search.line}</p>
      <p><b>{v.search.open}</b> {v.search.hours}</p>
      <Image src={shop.threads.src} alt="" width={shop.threads.width} height={shop.threads.height} sizes="(min-width: 1100px) 16vw, (min-width: 600px) 38vw, 75vw" />
    </div>
  ),
  open: (
    <div className="vs vs--open">
      <p className="vs__name">{shop.name}</p>
      <p className="vs__line">{shop.line}</p>
      <Image src={shop.threads.src} alt="" width={shop.threads.width} height={shop.threads.height} sizes="(min-width: 1100px) 18vw, (min-width: 600px) 42vw, 83vw" />
    </div>
  ),
  check: (
    <div className="vs vs--check">
      <dl>{shop.prices.map(([k, p]) => <div key={k}><dt>{k}</dt><dd>{p}</dd></div>)}</dl>
      <svg viewBox="0 0 240 190" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="240" height="190" fill="#e6eadf" />
        <path d="M150 0h90v62l-90 14z" fill="#cfe3c4" /><path d="M0 128l88-14 10 76H0z" fill="#dfe3ee" />
        <path d="M-10 112 250 74M104-10l26 210M-10 40l130-16M196 70l22 130" fill="none" stroke="#fff" strokeWidth="13" />
        <path d="M24 107 110 94l7 58" fill="none" stroke="#23306b" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1 9" />
        <circle cx="24" cy="107" r="7" fill="#fff" stroke="#23306b" strokeWidth="4" />
        <path d="M117 154c-13-17-18-24-18-33a18 18 0 0 1 36 0c0 9-5 16-18 33z" fill="#e8562a" /><circle cx="117" cy="121" r="6.500" fill="#fff" />
      </svg>
      <p><b>{v.check.place}</b>{v.check.walk}</p>
    </div>
  ),
  ask: (
    <div className="vs vs--ask">
      <p>{v.ask.label}</p>
      <p className="vs__field">{v.ask.text}</p>
      <p className="vs__send">{v.ask.send}</p>
    </div>
  ),
  inbox: (
    <div className="vs vs--inbox">
      <p className="vs__from">{v.inbox.from}</p>
      <div className="vs__mail"><p className="vs__t">{v.inbox.subject}</p><p>{v.inbox.text}</p></div>
      <p className="vs__reply">{v.inbox.foot}</p>
    </div>
  ),
};

export function Visit() {
  return (
    <section className="ps-visit" id="visit" data-tone="ps-indigo" aria-labelledby="visit-title">
      <div className="wrap">
        <div className="grid head">
          <h2 className="h-xl" id="visit-title" data-split="lines">{v.title}</h2>
          <p data-reveal="up">{v.intro}</p>
        </div>
        <ol className="ps-visit__row" data-thread>
          {v.steps.map((s, i) => (
            <li key={s.id} data-reveal="up" data-delay={String(i * 0.12)}>
              <p className="ps-visit__at">{s.at}</p>
              <h3>{s.name}</h3>
              {screens[s.id]}
            </li>
          ))}
        </ol>
        <p className="ps-visit__note">{v.note}</p>
      </div>
    </section>
  );
}
