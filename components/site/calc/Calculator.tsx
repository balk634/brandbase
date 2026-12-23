'use client';
// The studio's own quote tool for MedBase (not in the menus, not indexed). The prices live here and nowhere else.
import Image from 'next/image';
import { useState } from 'react';
import { pictures } from '@/data/subjects';
import { BtnBody, btnClass } from '../Button';

// Types
type SocialOption = 'none' | '5' | '10' | '15';
type DurationOption = 1 | 3 | 6 | 12;

interface CalculatorState {
  branches: number;
  software: boolean;
  website: boolean;
  social: SocialOption;
  duration: DurationOption;
}

// Pricing Data
const SOFTWARE_BY_BRANCH: Record<number, Record<DurationOption, number>> = {
  1: { 1: 1500, 3: 4200, 6: 7800, 12: 15000 },
  2: { 1: 2500, 3: 7000, 6: 13000, 12: 25000 },
  3: { 1: 3400, 3: 9500, 6: 17700, 12: 34000 },
  4: { 1: 4200, 3: 11700, 6: 21900, 12: 42000 },
  5: { 1: 4900, 3: 13700, 6: 25600, 12: 49000 },
};

const WEBSITE: Record<DurationOption, number> = {
  1: 500,
  3: 1400,
  6: 2600,
  12: 5000,
};

const SOCIAL: Record<string, Record<DurationOption, number>> = {
  5: { 1: 500, 3: 1400, 6: 2600, 12: 5000 },
  10: { 1: 800, 3: 2200, 6: 4200, 12: 8000 },
  15: { 1: 1100, 3: 3000, 6: 5700, 12: 11000 },
};

const DURATION_LABELS: Record<DurationOption, string> = {
  1: '1 month',
  3: '3 months',
  6: '6 months',
  12: '12 months',
};

// Helper Functions
function currency(n: number): string {
  return '₹' + n.toLocaleString('en-IN');
}

function computeQuote(state: CalculatorState) {
  const d = state.duration;
  const softwareCost = state.software ? SOFTWARE_BY_BRANCH[state.branches][d] : 0;
  const websiteCost = state.website ? WEBSITE[d] : 0;
  const socialCost = state.social !== 'none' ? SOCIAL[state.social][d] : 0;

  const servicesCount =
    (state.software ? 1 : 0) +
    (state.website ? 1 : 0) +
    (state.social !== 'none' ? 1 : 0);
  const discountRate =
    servicesCount >= 3 ? 0.1 : servicesCount === 2 ? 0.05 : 0;

  const subtotal = softwareCost + websiteCost + socialCost;
  const discountAmt = subtotal * discountRate;
  const afterDiscount = subtotal - discountAmt;
  const rounded = Math.round(afterDiscount / 100) * 100;
  const total = rounded;
  const freeSocialMonth = d === 12 && state.social !== 'none';

  return {
    softwareCost,
    websiteCost,
    socialCost,
    servicesCount,
    discountRate,
    subtotal,
    discountAmt,
    rounded,
    total,
    freeSocialMonth,
  };
}

const POSTS: { value: SocialOption; label: string }[] = [
  { value: 'none', label: 'None' }, { value: '5', label: '5 posts' }, { value: '10', label: '10 posts' }, { value: '15', label: '15 posts' },
];
const LENGTHS: DurationOption[] = [1, 3, 6, 12];
const branches = (n: number) => `${n} ${n > 1 ? 'branches' : 'branch'}`;

export function Calculator() {
  const [state, setState] = useState<CalculatorState>({ branches: 1, software: true, website: false, social: 'none', duration: 12 });
  const [copied, setCopied] = useState(false);
  const quote = computeQuote(state);
  const change = (next: Partial<CalculatorState>) => { setCopied(false); setState((s) => ({ ...s, ...next })); };

  async function copyQuote() {
    if (quote.servicesCount === 0) return;
    const lines = [
      'MEDBASE QUOTE',
      `Branches: ${state.branches}`,
      `Duration: ${DURATION_LABELS[state.duration]}`,
      '---',
    ];

    if (state.software) {
      lines.push(`Medbase software: ${currency(quote.softwareCost)}`);
    }
    if (state.website) {
      lines.push(`Website: ${currency(quote.websiteCost)}`);
    }
    if (state.social !== 'none') {
      lines.push(
        `Social (${state.social} posts/mo): ${currency(quote.socialCost)}`
      );
    }
    if (quote.discountRate > 0) {
      lines.push(
        `Bundle discount (${Math.round(quote.discountRate * 100)}%): −${currency(
          Math.round(quote.discountAmt)
        )}`
      );
    }
    lines.push('---');
    lines.push(
      `TOTAL: ${currency(quote.total)} (≈${currency(
        Math.round(quote.rounded / state.duration)
      )}/mo)`
    );
    if (quote.freeSocialMonth) {
      lines.push('+ First month of social posts free');
    }

    const text = lines.join('\n');

    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Older browsers: copy from a text box instead
      const box = document.createElement('textarea');
      box.value = text;
      document.body.appendChild(box);
      box.select();
      const ok = document.execCommand('copy');
      box.remove();
      if (!ok) return;
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  const rows = [
    state.software && { name: 'MedBase software', note: `${branches(state.branches)}, ${DURATION_LABELS[state.duration]}`, cost: currency(quote.softwareCost) },
    state.website && { name: 'Website', note: DURATION_LABELS[state.duration], cost: currency(quote.websiteCost) },
    state.social !== 'none' && { name: 'Social media', note: `${state.social} posts a month, ${DURATION_LABELS[state.duration]}`, cost: currency(quote.socialCost) },
    quote.discountRate > 0 && { name: 'Bundle discount', note: `${Math.round(quote.discountRate * 100)}% off`, cost: `−${currency(Math.round(quote.discountAmt))}` },
  ].filter((r) => !!r);

  return (
    <div className="qc__in">
      <div className="qc__form">
        <div className="qc__row" role="group" aria-labelledby="qc-branches">
          <div><h2 id="qc-branches">Branches</h2><p>The software is priced by branch. The website and the posts are not.</p></div>
          <div className="qc__step">
            <button type="button" onClick={() => change({ branches: state.branches - 1 })} disabled={state.branches === 1} aria-label="One branch fewer"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10h14" /></svg></button>
            <output aria-live="polite">{state.branches}</output>
            <button type="button" onClick={() => change({ branches: state.branches + 1 })} disabled={state.branches === 5} aria-label="One branch more"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10h14M10 3v14" /></svg></button>
          </div>
        </div>
        <fieldset className="qc__row">
          <legend>What they need</legend>
          <div className="picks">
            <label className="pick"><input className="sr-only" type="checkbox" checked={state.software} onChange={(e) => change({ software: e.target.checked })} /><span>MedBase software</span></label>
            <label className="pick"><input className="sr-only" type="checkbox" checked={state.website} onChange={(e) => change({ website: e.target.checked })} /><span>Website</span></label>
          </div>
        </fieldset>
        <fieldset className="qc__row">
          <legend>Social media posts a month</legend>
          <div className="picks">
            {POSTS.map((p) => <label key={p.value} className="pick"><input className="sr-only" type="radio" name="posts" checked={state.social === p.value} onChange={() => change({ social: p.value })} /><span>{p.label}</span></label>)}
          </div>
        </fieldset>
        <fieldset className="qc__row">
          <legend>How long</legend>
          <div className="picks">
            {LENGTHS.map((d) => <label key={d} className="pick"><input className="sr-only" type="radio" name="length" checked={state.duration === d} onChange={() => change({ duration: d })} /><span>{DURATION_LABELS[d]}</span></label>)}
          </div>
        </fieldset>
      </div>

      <section className="qc__bill" aria-labelledby="qc-quote">
        <Image className="qc__strip" src={pictures.strip.src} alt="" width={pictures.strip.width} height={pictures.strip.height} sizes="16rem" loading="eager" />
        <h2 id="qc-quote">Quote</h2>
        {quote.servicesCount === 0 ? <p className="qc__none">Pick at least one thing to see a price.</p> : (
          <>
            <dl>{rows.map((r) => <div key={r.name}><dt>{r.name}<small>{r.note}</small></dt><dd>{r.cost}</dd></div>)}</dl>
            <p className="qc__total" aria-live="polite"><span>Total</span><b key={quote.total}>{currency(quote.total)}</b></p>
            <p className="qc__month">About {currency(Math.round(quote.rounded / state.duration))} a month</p>
            {quote.freeSocialMonth ? <p className="qc__free">The first month of posts is free on a 12-month plan.</p> : null}
            <button type="button" className={btnClass({ arrow: '→' })} onClick={copyQuote}><BtnBody arrow="→">{copied ? 'Copied' : 'Copy quote as text'}</BtnBody></button>
          </>
        )}
      </section>
    </div>
  );
}
