// The homepage after the opening sentence: three systems (half the page), websites, growth, then how it goes.
// Each panel is the full width of the page in the colour its subject owns, says one thing, and lets you try it.
import Image from 'next/image';
import Link from 'next/link';
import { home } from '@/data/home';
import { process } from '@/data/site';
import { pictures, subjects } from '@/data/subjects';
import { Arrow, Button } from '../Button';
import { Approve } from './Approve';
import { Booking } from './Booking';
import { ClinicQueue } from './ClinicQueue';
import { Kinds } from './Kinds';
import { Logins } from './Logins';
import { Shops } from './Shops';
import { Table } from './Table';

const { clinics, restaurants, office, logins, websites, growth } = home;

export function Clinics() {
  return (
    <section className="hp hp--clinics" data-subject="medbase" aria-labelledby="clinics-title">
      <div className="hp__in wrap grid">
        <div className="hp__copy">
          <span className="hp__slot" data-open-slot aria-hidden="true" />{/* where "clinics" comes to rest */}
          <p className="hp__name">{clinics.name}</p>
          <h2 className="h-xl" id="clinics-title">{clinics.title}</h2>
          <p className="hp__line">{clinics.line}</p>
          <div className="btns">
            <Button href="/medbase" arrow="→">{clinics.more}</Button>
            <Button href={clinics.demo.href} variant="ghost" arrow="↗" newTab>{clinics.demo.label}</Button>
          </div>
        </div>
        <ClinicQueue />
        <div className="hp__register" data-register><Image src="/images/medbase/opd-register.webp" alt={clinics.register} width={1240} height={1440} sizes="(min-width: 900px) 27vw, 53vw" /></div>
      </div>
    </section>
  );
}

export function Restaurants() {
  return (
    <section className="hp hp--food" data-subject="foodbase" data-tone="red" aria-labelledby="food-title">
      <div className="hp__in wrap grid">
        <div className="hp__copy">
          <p className="hp__name">{restaurants.name}</p>
          <h2 className="h-xl" id="food-title" data-split="lines">{restaurants.title}</h2>
          <p className="hp__line" data-reveal="up">{restaurants.line}</p>
          <div className="btns">
            <Button href="/foodbase" arrow="→">{restaurants.more}</Button>
            <Button href={restaurants.demo.href} variant="ghost" onDark arrow="↗" newTab>{restaurants.demo.label}</Button>
          </div>
        </div>
        <Table />
      </div>
    </section>
  );
}

export function Office() {
  return (
    <section className="hp hp--office" data-subject="custom" data-tone="blue" aria-labelledby="office-title">
      <div className="wrap">
        <div className="hp__wide grid head">
          <div>
            <p className="hp__name">{office.name}</p>
            <h2 className="h-hero" id="office-title" data-split="lines">{office.title}</h2>
          </div>
          <p className="hp__line" data-reveal="up">{office.line}</p>
        </div>
        <Kinds />
        <div className="hp__foot">
          <Button href="/custom-systems" variant="pink" arrow="→">{office.more}</Button>
          <p>{office.note}</p>
        </div>
      </div>
    </section>
  );
}

export function Fees() {
  return (
    <section className="hp hp--fees" data-tone="white" aria-labelledby="fees-title">
      <div className="wrap">
        <div className="hp__wide grid head">
          <h2 className="h-xl" id="fees-title" data-split="lines">{logins.title}</h2>
          <p className="hp__line" data-reveal="up">{logins.line}</p>
        </div>
        <Logins />
        <dl className="hl__facts">
          {logins.facts.map((f) => <div key={f.name}><dt>{f.name}</dt><dd>{f.line}</dd></div>)}
        </dl>
      </div>
    </section>
  );
}

export function Websites() {
  return (
    <section className="hp hp--web" id="websites" data-subject="websites" data-tone="mint" aria-labelledby="web-title">
      <div className="hp__in wrap grid">
        <div className="hp__copy">
          <p className="hp__name">{websites.name}</p>
          <h2 className="h-xl" id="web-title" data-split="lines">{websites.title}</h2>
          <p className="hp__line" data-reveal="up">{websites.line}</p>
        </div>
        <Booking />
      </div>
      <Shops />
      <ul className="ways ways--three wrap">
        {websites.kinds.map((k) => <Way key={k.href} {...k} />)}
      </ul>
    </section>
  );
}

/** A card for one page, with the object that page is known by */
function Way({ name, line, href }: { name: string; line: string; href: string }) {
  const pic = pictures[subjects[href].picture!];
  return (
    <li>
      <Link prefetch={false} href={href}>
        <h3>{name}</h3><p>{line}</p><Arrow />
        <span className="ways__pic" aria-hidden="true"><Image src={pic.src} alt="" width={pic.width} height={pic.height} sizes="(min-width: 900px) 20vw, (min-width: 600px) 31vw, 46vw" /></span>
      </Link>
    </li>
  );
}

export function Growth() {
  return (
    <section className="hp hp--growth" id="growth" data-subject="growth" data-tone="pink" aria-labelledby="growth-title">
      <div className="wrap">
        <div className="hp__wide grid head">
          <div>
            <p className="hp__name">{growth.name}</p>
            <h2 className="h-xl" id="growth-title" data-split="lines">{growth.title}</h2>
          </div>
          <p className="hp__line" data-reveal="up">{growth.line}</p>
        </div>
        <Approve />
        <ul className="ways">
          {growth.ways.map((k) => <Way key={k.href} {...k} />)}
        </ul>
      </div>
    </section>
  );
}

/** Five steps, and they are steps. */
export function How() {
  return (
    <section className="hp hp--how" id="how" data-tone="white" aria-labelledby="how-title">
      <div className="wrap">
        <h2 className="h-xl" id="how-title" data-split="lines">{process.title}</h2>
        <ol className="stairs" data-stairs style={{ '--n': process.steps.length } as React.CSSProperties}>
          {process.steps.map((s, i) => (
            <li key={s.name} style={{ '--i': i } as React.CSSProperties}><div><h3>{s.name}</h3><p>{s.line}</p></div></li>
          ))}
        </ol>
      </div>
    </section>
  );
}
