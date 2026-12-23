'use client';
import { useEffect } from 'react';
import { broken, site } from '@/data/shell';
import { BtnBody, Button, btnClass } from '@/components/site/Button';

/** A page that failed to load: say so, offer another try and a person to ask. */
export default function SiteError({ reset }: { error: Error; reset: () => void }) {
  // The page was rebuilt without its animations, so nothing may stay hidden waiting for one
  useEffect(() => { document.documentElement.classList.remove('motion'); }, []);
  return (
    <section className="lost__say lost__say--error" data-subject="growth" data-tone="pink">
      <h1 className="h-hero">{broken.title}</h1>
      <p>{broken.body}</p>
      <div className="btns">
        <button type="button" className={btnClass({ arrow: '→' })} onClick={reset}><BtnBody arrow="→">{broken.retry}</BtnBody></button>
        <Button href={site.whatsapp} variant="ghost" arrow="↗" newTab>{broken.whatsapp}</Button>
      </div>
    </section>
  );
}
