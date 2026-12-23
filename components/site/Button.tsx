import Link from 'next/link';
import type { ReactNode } from 'react';

type Look = {
  variant?: 'ink' | 'pink' | 'ghost';
  onDark?: boolean;
  small?: boolean;
  arrow?: '→' | '↗' | '↓';
  className?: string;
};

const TURN = { '→': undefined, '↗': 'up', '↓': 'down' } as const;

/** One arrow for the whole site: drawn, so it is the same weight as the label beside it. */
export function Arrow({ dir = '→' }: { dir?: '→' | '↗' | '↓' }) {
  return (
    <svg className="arrow" data-turn={TURN[dir]} viewBox="0 0 20 20" aria-hidden="true" focusable="false">
      <path d="M2.5 10H17M11 4l6 6-6 6" />
    </svg>
  );
}

export const btnClass = ({ variant = 'ink', onDark, small, arrow, className }: Look) => [
  'btn',
  variant === 'pink' && 'btn--pink',
  variant === 'ghost' && 'btn--ghost',
  onDark && 'btn--on-dark',
  small && 'btn--small',
  arrow && 'btn--arrow',
  className,
].filter(Boolean).join(' ');

/** What goes inside a button: the label, and the arrow in a panel of its own. */
export function BtnBody({ children, arrow }: { children: ReactNode; arrow?: Look['arrow'] }) {
  return (
    <>
      <span className="btn__label">{children}</span>
      {arrow ? <span className="btn__cell" aria-hidden="true"><Arrow dir={arrow} /><Arrow dir={arrow} /></span> : null}
    </>
  );
}

/** Two small panels side by side: what happens, and the arrow. On hover the arrow's colour takes the whole button. */
export function Button({ href, children, newTab, ...look }: Look & { href: string; children: string; newTab?: boolean }) {
  const cls = btnClass(look);
  const inner = (
    <>
      <BtnBody arrow={look.arrow}>{children}</BtnBody>
      {newTab ? <span className="sr-only"> (opens in a new tab)</span> : null}
    </>
  );
  if (href.startsWith('/') && !newTab) return <Link prefetch={false} href={href} className={cls}>{inner}</Link>;
  return <a href={href} className={cls} {...(newTab ? { target: '_blank', rel: 'noopener' } : {})}>{inner}</a>;
}

/** A link on its own line that leads somewhere: underlined, with the same arrow. */
export function Go({ href, children, newTab, className }: { href: string; children: ReactNode; newTab?: boolean; className?: string }) {
  const cls = `go${className ? ` ${className}` : ''}`;
  const inner = <><span>{children}</span><Arrow dir={newTab ? '↗' : '→'} />{newTab ? <span className="sr-only"> (opens in a new tab)</span> : null}</>;
  if (href.startsWith('/') && !newTab) return <Link prefetch={false} href={href} className={cls}>{inner}</Link>;
  return <a href={href} className={cls} {...(newTab ? { target: '_blank', rel: 'noopener' } : {})}>{inner}</a>;
}
