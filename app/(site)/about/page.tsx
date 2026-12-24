import type { Metadata } from 'next';
import Image from 'next/image';
import { aboutPage } from '@/data/pages';
import { pictures } from '@/data/subjects';
import { masterConfig } from '@/config/master';
import { buildSiteMetadata } from '@/lib/seoMetadata';
import { PageSchema } from '@/components/seo/PageSchema';
import { NextPage } from '@/components/site/Page';
import { StudioDriver } from '@/components/site/studio/StudioDriver';
import '../studio.css';

export const metadata: Metadata = buildSiteMetadata({
  title: aboutPage.meta.title,
  description: aboutPage.meta.description,
  path: '/about',
  image: {
    url: '/images/og/about.png',
    width: 1200,
    height: 630,
    alt: 'About BrandBase: a Mumbai studio building business software, websites and brand systems',
  },
  keywords: [
    'about brandbase',
    'mumbai software studio',
    'custom business software mumbai',
    'no per seat fee business software',
    'next.js web studio india',
  ],
});

/** The things on the desks of the people we build for */
const THINGS = ['strip', 'noodles', 'bell', 'tray', 'comb', 'carton', 'plate', 'sign'] as const;
/** One rule, one sheet, one object. The rules hold for every offer, so they use every offer's colour. */
const SHEETS = ['medbase', 'foodbase', 'custom', 'websites', 'growth'] as const;
/** Cut to fit, everyone gets a login, the keys are yours, quicker than the register, see it switched on */
const PROOF = ['tape', 'badges', 'keys', 'stopwatch', 'lightswitch'] as const;
const TONE = ['yellow', 'red', 'blue', 'mint', 'pink'];

export default function AboutPage() {
  const { hero, story, rules, stack, team } = aboutPage;
  // The people stay off until masterConfig.about.showTeam is switched on.
  const people = masterConfig.about.showTeam ? masterConfig.about.team : [];
  return (
    <>
      <section className="top top--about" id="top" data-tone="paper" aria-labelledby="page-title">
        <div className="top__in wrap grid head">
          <h1 className="h-hero" id="page-title" data-split="lines" data-intro>{hero.title}</h1>
          <p className="lead" data-reveal="up" data-intro data-delay="0.2">{hero.intro}</p>
        </div>
        <div className="things" aria-hidden="true">
          <ul data-things>
            {THINGS.map((k, i) => {
              const p = pictures[k];
              return <li key={k} className={`things__${k}`} style={{ '--i': i, '--turn': i % 2 ? '24deg' : '-24deg' } as React.CSSProperties}><Image src={p.src} alt="" width={p.width} height={p.height} sizes={k === 'comb' || k === 'bell' ? '(min-width: 800px) 19vw, 9.5rem' : '(min-width: 768px) 25vw, 12rem'} loading="eager" fetchPriority={i < 2 ? 'high' : 'low'} /></li>;
            })}
          </ul>
        </div>
      </section>

      <section className="story" data-tone="white" aria-labelledby="story-title">
        <div className="wrap grid">
          <h2 className="story__h" id="story-title">{story.title}</h2>
          <p className="story__lead h-xl" data-split="lines">{story.lead}</p>
          <div className="story__pic" data-reveal="up"><Image src={pictures.register.src} alt={story.picture} width={pictures.register.width} height={pictures.register.height} sizes="(min-width: 900px) 36vw, (min-width: 600px) 50vw, 70vw" /></div>
          <div className="story__body">{story.body.map((p) => <p key={p}>{p}</p>)}</div>
        </div>
      </section>

      <section className="rules" aria-labelledby="rules-title">
        <div className="rules__head wrap grid head" data-tone="white">
          <h2 className="h-hero" id="rules-title" data-split="lines">{rules.title}</h2>
          <p className="lead" data-reveal="up">{rules.intro}</p>
        </div>
        <ol>
          {rules.items.map((r, i) => {
            const p = pictures[PROOF[i]];
            return (
              <li key={r.rule} className="rule" data-subject={SHEETS[i]} data-tone={TONE[i]}>
                <div className="wrap grid">
                  <div className="rule__text"><p className="rule__say h-xl">{r.rule}</p><p className="lead">{r.why}</p></div>
                  <div className="rule__pic" aria-hidden="true"><Image data-proof src={p.src} alt="" width={p.width} height={p.height} sizes="(min-width: 600px) 36vw, 57vw" /></div>
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="tools" data-tone="ink" aria-labelledby="tools-title">
        <div className="wrap">
          <div className="grid head">
            <h2 className="h-xl" id="tools-title" data-split="lines">{stack.title}</h2>
            <p className="lead" data-reveal="up">{stack.intro}</p>
          </div>
          <dl>{stack.rows.map((r) => <div key={r.k}><dt>{r.k}</dt><dd>{r.v}</dd></div>)}</dl>
        </div>
      </section>

      {people.length ? (
        <section className="people" data-tone="white" aria-labelledby="people-title">
          <div className="wrap">
            <h2 className="h-xl" id="people-title" data-split="lines">{team.title}</h2>
            <ul>
              {people.map((p) => (
                <li key={p.name}>
                  <Image src={p.image} alt={`${p.name}, ${p.role} at BrandBase`} width={600} height={600} sizes="(min-width: 900px) 22vw, 44vw" />
                  <h3>{p.name}</h3><p>{p.role}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <NextPage label="See what we’ve made" name="Our work" href="/our-work" />
      <PageSchema
        path="/about"
        title={aboutPage.meta.title}
        description={aboutPage.meta.description}
        pageType="AboutPage"
        crumbs={aboutPage.hero.crumb}
        imageUrl="/images/og/about.png"
        imageCaption="About BrandBase: Mumbai studio building software, websites and brand systems"
        dateModified="2026-12-23"
        speakableSelectors={['.h-hero', '.lead', '.story__lead']}
      />
      <StudioDriver />
    </>
  );
}
