'use client';
// The sign on the shop door. It arrives closed, swings, and turns to Open; press it and it turns over.
import Image from 'next/image';
import { useState } from 'react';
import { staticPage } from '@/data/websites';

const { sign } = staticPage.hero;

export function Sign() {
  const [closed, setClosed] = useState(false);
  return (
    <button type="button" className="ps-sign" aria-pressed={closed} aria-label="Turn the shop sign over" onClick={() => setClosed(!closed)}>
      <span className="ps-sign__turn" data-closed={closed || undefined}>
        <Image src={sign.open.src} alt="" width={sign.open.width} height={sign.open.height} sizes="(min-width: 900px) 43vw, 62vw" loading="eager" />
        <Image src={sign.closed.src} alt="" width={sign.closed.width} height={sign.closed.height} sizes="(min-width: 900px) 43vw, 62vw" priority />
      </span>
    </button>
  );
}
