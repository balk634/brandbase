import Image from 'next/image';
import { PageSchema } from '@/components/seo/PageSchema';
import { Arrow, Button } from '@/components/site/Button';
import { NextPage } from '@/components/site/Page';
import { decksPage } from '@/data/decks';
import { buildSiteMetadata } from '@/lib/seoMetadata';
import './decks.css';

export const metadata = buildSiteMetadata({
    title: "Investor Pitch Deck Design | BrandBase",
    description:
        "Narrative-driven pitch deck design services for startups and growth companies seeking institutional capital.",
    path: "/pitchdecks",
    keywords: [
        "investor pitch deck design",
        "startup pitch deck agency india",
        "fundraising presentation design",
        "brandbase pitch decks",
    ],
});

const cover = (n: number) => `/images/pitchdecks/deck-${n}-cover.jpg`;
/** Dealt out at the top of the page, back to front */
const HAND = [9, 3, 2];

export default function PitchDecksPage() {
  const { title, intro, listTitle, listNote, decks, board } = decksPage;
  return (
    <>
      <section className="pd" id="top" data-subject="brand" data-tone="lilac" aria-labelledby="page-title">
        <div className="wrap pd__in">
          <div className="pd__say">
            <h1 className="h-hero" id="page-title" data-split="lines" data-intro>{title}</h1>
            <p className="lead" data-reveal="up" data-intro data-delay="0.2">{intro}</p>
            <div className="btns"><Button href="/contact" arrow="→">Book a call</Button><Button href="#decks" variant="ghost" arrow="↓">See the decks</Button></div>
          </div>
          <ul className="pd__hand" aria-hidden="true">
            {HAND.map((n) => <li key={n}><Image src={cover(n)} alt="" width={800} height={450} sizes="(min-width: 900px) 38vw, (min-width: 600px) 44vw, 90vw" loading="eager" fetchPriority="high" /></li>)}
          </ul>
        </div>
      </section>

      <section className="pl" id="decks" data-tone="white" aria-labelledby="decks-title">
        <div className="wrap">
          <div className="grid head">
            <h2 className="h-xl" id="decks-title" data-split="lines">{listTitle}</h2>
            <p className="lead" data-reveal="up">{listNote}</p>
          </div>
          <ul className="pl__all">
            {decks.map((d) => (
              <li key={d.n}>
                <a href={`/documents/pitchdecks/deck-${d.n}.pdf`} target="_blank" rel="noopener">
                  <span className="pl__pic"><Image src={cover(d.n)} alt="" width={800} height={450} sizes="(min-width: 900px) 28vw, (min-width: 600px) 44vw, 90vw" /></span>
                  <span className="pl__name">{d.look}<Arrow dir="↗" /></span>
                  <span className="pl__what">{d.pages} slides, {d.mb} MB</span>
                  <span className="sr-only"> (PDF, opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="pb" data-tone="ink" aria-labelledby="board-title">
        <div className="wrap">
          <div className="grid head">
            <h2 className="h-xl" id="board-title" data-split="lines">{board.title}</h2>
            <p className="lead" data-reveal="up">{board.line}</p>
          </div>
          <div className="pb__pics">{board.pics.map((p) => <Image key={p.src} src={p.src} alt={p.alt} width={p.width} height={p.height} sizes="(min-width: 900px) 46vw, 92vw" />)}</div>
        </div>
      </section>

      <NextPage label="Need the brand first?" name="Brand management" href="/growth-solutions/brand-management" />
      <PageSchema path="/pitchdecks" title={metadata.title as string} description={metadata.description as string} crumbs={[{ label: 'Home', href: '/' }, { label: 'Pitch decks' }]} />
    </>
  );
}
