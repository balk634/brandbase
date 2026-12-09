import type { Metadata } from 'next';
import Image from 'next/image';
import { aboutPage } from '@/data/pages';
import { masterConfig } from '@/config/master';
import { buildSiteMetadata } from '@/lib/seoMetadata';
import { PageSchema } from '@/components/seo/PageSchema';
import { NextCounter, PageHero } from '@/components/site/Page';
import { SectionsDriver } from '@/components/site/SectionsDriver';
import { PagesDriver } from '@/components/site/PagesDriver';

export const metadata: Metadata = buildSiteMetadata({
  title: aboutPage.meta.title,
  description: aboutPage.meta.description,
  path: '/about',
  keywords: [
    'about brandbase',
    'mumbai software studio',
    'custom business software mumbai',
    'no per seat fee business software',
    'next.js web studio india',
  ],
});

const two = (n: number) => String(n).padStart(2, '0');

export default function AboutPage() {
  const { story, rules, stack, team } = aboutPage;
  // The team board stays off until masterConfig.about.showTeam is switched on.
  const people = masterConfig.about.showTeam ? masterConfig.about.team : [];
  return (
    <>
      <PageHero hero={aboutPage.hero} />

      <section className="story wrap" data-tone="front" data-where={story.title} aria-labelledby="story-title">
        <div className="grid">
          <h2 className="story__label label" id="story-title">{story.title}</h2>
          <p className="story__lead" data-split="lines">{story.lead}</p>
          <div className="story__body">
            {story.body.map((p, i) => <p key={i} data-reveal="up" data-delay={String(i * 0.06)}>{p}</p>)}
          </div>
        </div>
      </section>

      <section className="rules wrap" data-tone="counter" data-where="House rules" aria-labelledby="rules-title">
        <div className="rules__board">
          <div className="rules__head">
            <h2 className="rules__title h-xl" id="rules-title" data-split="lines">{rules.title}</h2>
            <div className="rules__aside">
              <p className="rules__intro" data-reveal="up">{rules.intro}</p>
              <p className="rules__counter recorded" aria-hidden="true" data-rule-active>01 / {two(rules.items.length)}</p>
            </div>
          </div>
          <ol className="rules__list">
            {rules.items.map((r, i) => (
              <li className="rule" key={r.rule} data-rule-item={i} data-on={i === 0 ? '' : undefined}>
                <span className="rule__no recorded" aria-hidden="true">{two(i + 1)}</span>
                <p className="rule__text" data-split="lines">{r.rule}</p>
                <p className="rule__why" data-reveal="up">{r.why}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="stack wrap" data-tone="back" data-where="Tools" aria-labelledby="stack-title">
        <div className="grid">
          <div className="stack__head">
            <h2 className="stack__title h-xl" id="stack-title" data-split="lines">{stack.title}</h2>
            <p className="stack__intro" data-reveal="up">{stack.intro}</p>
          </div>
          <dl className="stack__sheet recorded">
            {stack.rows.map((r) => (
              <div key={r.k} data-reveal="up"><dt>{r.k}</dt><dd>{r.v}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      {people.length ? (
        <section className="people wrap" data-tone="front" data-where={team.title} aria-labelledby="people-title">
          <h2 className="h-xl" id="people-title" data-split="lines">{team.title}</h2>
          <ul className="people__list">
            {people.map((p) => (
              <li key={p.name} className="person">
                <Image src={p.image} alt={`${p.name}, ${p.role} at BrandBase`} width={200} height={200} />
                <p className="person__name">{p.name}</p>
                <p className="person__role recorded">{p.role}</p>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <NextCounter label="Ready to talk?" name="Take a token" href="/contact" />
      <PageSchema
        path="/about"
        title={aboutPage.meta.title}
        description={aboutPage.meta.description}
        pageType="AboutPage"
        crumbs={aboutPage.hero.crumb}
      />
      <SectionsDriver />
      <PagesDriver />
    </>
  );
}
