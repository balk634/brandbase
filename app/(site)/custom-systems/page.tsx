import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import './custom.css';
import { customSystems } from '@/data/pages';
import { custom } from '@/data/custom';
import { buildSiteMetadata } from '@/lib/seoMetadata';
import { PageSchema } from '@/components/seo/PageSchema';
import { Button } from '@/components/site/Button';
import { Faq, NextPage } from '@/components/site/Page';
import { systemSchema } from '@/components/site/systemSchema';
import { CustomDriver } from '@/components/site/custom/CustomDriver';
import { Sheet } from '@/components/site/custom/Sheet';
import { Sorted } from '@/components/site/custom/Sorted';
import { Stages } from '@/components/site/custom/Stages';
import { Tool } from '@/components/site/custom/Tools';

export const metadata: Metadata = buildSiteMetadata({
  title: customSystems.meta.title,
  description: customSystems.meta.description,
  path: customSystems.path,
  image: { url: '/images/og/custom-systems.png', width: 1200, height: 630, alt: 'BrandBase custom systems: management systems, CRMs, apps and B2B software' },
  keywords: [
    'custom business management software',
    'custom software development mumbai',
    'approval workflow software',
    'custom crm and erp india',
    'dispatch and inventory management system',
    'whatsapp business automation software',
    'replace spreadsheets with software',
  ],
});

const { hero, build, parts, examples, start, next } = custom;
const screens = customSystems.demo!.screens;

/**
 * Custom systems: from the spreadsheet a business runs on to the tool that replaces it. The sheet is black on white;
 * colour arrives only with the finished software. DESIGN.md, "Custom systems".
 */
export default function CustomSystemsPage() {
  return (
    <div className="cs">
      <section className="cs-hero" data-tone="cs-paper" aria-labelledby="page-title">
        <Sheet>
          <h1 className="cs-hero__title" id="page-title" data-split="lines" data-intro>{hero.title}</h1>
          <p className="cs-hero__intro" data-reveal="up" data-intro data-delay="0.15">{hero.intro}</p>
          <div className="cs-hero__ctas" data-reveal="up" data-intro data-delay="0.25">
            <Button href="/contact" arrow="→">Book a call</Button>
            <Button href={hero.more.href} variant="ghost" arrow="↓">{hero.more.label}</Button>
          </div>
        </Sheet>
      </section>

      <Sorted />

      <section className="cs-build" id="build" aria-labelledby="build-title">
        <div className="cs-build__head wrap" data-tone="cs-paper"><h2 className="cs-title h-xl" id="build-title" data-split="lines">{build.title}</h2></div>
        {build.kinds.map((k) => (
          <article className="kindof" key={k.id} data-kind={k.id} data-tone={`cs-${k.id}`}>
            <div className="kindof__in wrap">
              <div className="kindof__copy">
                <p className="kindof__was">{build.was} <s>{k.was}</s></p>
                <h3 className="kindof__name">{k.name}</h3>
                <p className="kindof__line">{k.line}</p>
              </div>
              <div className="kindof__tool"><Tool id={k.id} /></div>
            </div>
          </article>
        ))}
      </section>

      <section className="cs-parts" id="parts" data-tone="cs-paper" aria-labelledby="parts-title">
        <div className="wrap">
          <h2 className="cs-parts__title h-l" id="parts-title" data-split="lines">{parts.title}</h2>
          <dl>{parts.items.map((p) => <div key={p.name} data-reveal="up"><dt>{p.name}</dt><dd>{p.line}</dd></div>)}</dl>
        </div>
      </section>

      <section className="cs-real" id="demo" data-tone="ink" aria-labelledby="demo-title">
        <div className="wrap">
          <div className="cs-real__head">
            <h2 className="cs-title h-xl" id="demo-title" data-split="lines">{examples.title}</h2>
            <p className="cs-intro" data-reveal="up">{examples.intro}</p>
          </div>
          {examples.items.map((x) => (
            <article className="made" key={x.name}>
              <div className="made__copy" data-reveal="up"><h3>{x.name}</h3><p>{x.line}</p></div>
              <ul data-n={x.shots.length}>
                {x.shots.map((i) => {
                  const s = screens[i];
                  return (
                    <li key={s.src} data-reveal="up" data-strip={s.strip || undefined}>
                      <span className="made__frame"><Image src={s.src} alt={s.alt} width={s.width} height={s.height} sizes={s.strip ? '(min-width: 900px) 92vw, 161vw' : x.shots.length === 1 ? '92vw' : '(min-width: 900px) 45vw, 92vw'} /></span>
                    </li>
                  );
                })}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="cs-start" id="how" data-tone="cs-crm" aria-labelledby="how-title">
        <div className="wrap">
          <h2 className="cs-title h-xl" id="how-title" data-split="lines">{start.title}</h2>
          <Stages />
          <div className="cs-start__deal">
            <p className="cs-start__price">{start.price}</p>
            <ul>{start.points.map((p) => <li key={p}>{p}</li>)}</ul>
            <div className="cs-start__ctas">
              <Button href="/contact" arrow="→">Book a call</Button>
              <Link prefetch={false} href={start.priceLink.href}>{start.priceLink.label}</Link>
            </div>
          </div>
          <div className="cs-fit" id="fit">
            <div><h3>{customSystems.fit.yesTitle}</h3><ul>{customSystems.fit.yes.map((x) => <li key={x}>{x}</li>)}</ul></div>
            <div><h3>{customSystems.fit.noTitle}</h3><ul>{customSystems.fit.no.map((x) => <li key={x}>{x}</li>)}</ul></div>
          </div>
        </div>
      </section>

      <Faq title={customSystems.faq.title} note={customSystems.faq.note} items={customSystems.faq.items} />
      <NextPage {...next} />

      <PageSchema
        path={customSystems.path}
        title={customSystems.meta.title}
        description={customSystems.meta.description}
        crumbs={customSystems.hero.crumb}
        imageUrl="/images/og/custom-systems.png"
        imageCaption="BrandBase custom systems: management systems, CRMs, apps and B2B software"
        dateModified="2026-12-24"
        speakableSelectors={['.cs-hero__title', '.cs-hero__intro', '.faq__a']}
        extra={systemSchema(customSystems)}
      />
      <CustomDriver />
    </div>
  );
}
