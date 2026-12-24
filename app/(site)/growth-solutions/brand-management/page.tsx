import type { Metadata } from 'next';
import '../../growth/posts.css';
import './brand.css';
import { brandPage } from '@/data/brand';
import { brand } from '@/data/pages';
import { buildSiteMetadata } from '@/lib/seoMetadata';
import { Button } from '@/components/site/Button';
import { Faq, NextPage } from '@/components/site/Page';
import { PageSchema } from '@/components/seo/PageSchema';
import { systemSchema } from '@/components/site/systemSchema';
import { Kit } from '@/components/site/brand/Kit';
import { Reel } from '@/components/site/brand/Reel';

export const metadata: Metadata = buildSiteMetadata({
  title: brand.meta.title,
  description: brand.meta.description,
  path: brand.path,
  image: { url: '/images/og/brand-management.png', width: 1200, height: 630, alt: 'BrandBase brand management' },
  keywords: [
    'brand management agency mumbai',
    'social media growth agency india',
    'short form video reels editing',
    'figma brand identity kit',
    'founder linkedin personal branding',
  ],
});

export default function BrandManagementPage() {
  const { hero, fit, faq } = brand;
  const { reel, gets, months, next } = brandPage;
  return (
    <div className="br">
      <section className="br-top" id="top" data-subject="brand" data-tone="lilac" aria-labelledby="page-title">
        <div className="br-top__say wrap grid head">
          <h1 className="h-hero" id="page-title" data-split="lines" data-intro>{hero.title}</h1>
          <div data-reveal="up" data-intro data-delay="0.2">
            <p className="lead">{hero.intro}</p>
            <Button href="/contact" arrow="→">Book a call</Button>
          </div>
        </div>
        <Kit />
      </section>

      <section className="br-reel" id="reels" data-tone="white" aria-labelledby="reel-title">
        <div className="wrap">
          <div className="grid head">
            <h2 className="h-xl" id="reel-title" data-split="lines">{reel.title}</h2>
            <p className="br-reel__line" data-reveal="up">{reel.line}</p>
          </div>
          <Reel />
        </div>
      </section>

      <section className="br-gets" id="inside" data-tone="ink" aria-labelledby="gets-title">
        <div className="wrap">
          <h2 className="h-xl" id="gets-title" data-split="lines">{gets.title}</h2>
          <dl>{gets.items.map(([name, line]) => <div key={name}><dt>{name}</dt><dd>{line}</dd></div>)}</dl>
        </div>
      </section>

      <section className="br-months" id="how" data-tone="white" aria-label="How it goes">
        {months.map((m) => (
          <div key={m.name}>
            <h2 className="h-xl">{m.name}</h2>
            <ol>{m.steps.map(([name, line]) => <li key={name}><h3>{name}</h3><p>{line}</p></li>)}</ol>
          </div>
        ))}
      </section>

      <section className="br-fit" id="fit" data-subject="brand" data-tone="lilac" aria-label={fit.title}>
        <div className="wrap grid">
          <div><h2 className="h-l">{fit.yesTitle}</h2><ul>{fit.yes.map((x) => <li key={x}>{x}</li>)}</ul></div>
          <div><h2 className="h-l">{fit.noTitle}</h2><ul>{fit.no.map((x) => <li key={x}>{x}</li>)}</ul></div>
        </div>
      </section>

      <Faq title={faq.title} note={faq.note} items={faq.items} />
      <NextPage {...next} />
      <PageSchema
        path={brand.path}
        title={brand.meta.title}
        description={brand.meta.description}
        crumbs={hero.crumb}
        imageUrl="/images/og/brand-management.png"
        imageCaption="BrandBase brand management: Figma kits, reels and pre-approved monthly calendars"
        dateModified="2026-12-24"
        speakableSelectors={['.h-hero', '.br-top__say .lead', '.faq__a']}
        extra={systemSchema(brand)}
      />
    </div>
  );
}
