import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import './(site)/site.css';
import { fontVars } from './(site)/fonts';
import { notFound, site } from '@/data/site';
import { pictures, subjects } from '@/data/subjects';
import { BtnBody, btnClass } from '@/components/site/Button';
import { Logo } from '@/components/site/Logo';

export const metadata: Metadata = {
  title: `Page not found | ${site.name}`,
  description: notFound.body,
  robots: { index: false },
};

/** 404: say so, then lay out the five places somebody was probably looking for. Plain HTML, no motion engine. */
export default function GlobalNotFound() {
  return (
    <html lang="en-IN" className={fontVars}>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <header className="hdr"><Link href="/" className="hdr__logo" aria-label="BrandBase, home"><Logo title={null} /></Link></header>
        <main className="lost" id="main">
          <div className="lost__say">
            <h1 className="h-hero">{notFound.title}</h1>
            <p>{notFound.body}</p>
            <Link className={btnClass({ arrow: '→' })} href="/"><BtnBody arrow="→">{notFound.back}</BtnBody></Link>
          </div>
          <nav className="lost__bands" aria-label={notFound.more}>
            {notFound.places.map((p) => {
              const pic = pictures[subjects[p.href].picture!];
              return <a key={p.href} href={p.href} data-subject={p.subject}><Image src={pic.src} alt="" width={pic.width} height={pic.height} sizes="(min-width: 900px) 16vw, 6rem" /><span>{p.label}</span></a>;
            })}
          </nav>
        </main>
      </body>
    </html>
  );
}
