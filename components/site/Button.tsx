import Link from 'next/link';
import type { ReactNode } from 'react';

type Props = {
  href: string;
  children: string;
  variant?: 'ink' | 'copy' | 'ghost';
  onBack?: boolean;
  small?: boolean;
  arrow?: '→' | '↗' | '↓';
  className?: string;
  newTab?: boolean;
};

/** A pill handed across the counter: the fill rises from the bottom edge, the label rolls up. */
export function Button({ href, children, variant = 'ink', onBack, small, arrow, className, newTab }: Props) {
  const cls = [
    'btn',
    variant === 'copy' && 'btn--copy',
    variant === 'ghost' && 'btn--ghost',
    onBack && 'btn--on-back',
    small && 'btn--small',
    className,
  ].filter(Boolean).join(' ');
  const inner = (
    <>
      <span className="btn__roll">
        <span>{children}</span>
        <span aria-hidden="true">{children}</span>
      </span>
      {arrow ? <span className="btn__arrow" aria-hidden="true">{arrow}</span> : null}
      {newTab ? <span className="sr-only"> (opens in a new tab)</span> : null}
    </>
  );
  const internal = href.startsWith('/') && !newTab;
  if (internal) return <Link prefetch={false} href={href} className={cls}>{inner}</Link>;
  return (
    <a href={href} className={cls} {...(newTab ? { target: '_blank', rel: 'noopener' } : {})}>
      {inner}
    </a>
  );
}

/** Nav label that rises through its baseline. */
export function Roll({ children }: { children: ReactNode }) {
  return (
    <span className="roll">
      <span>{children}</span>
      <span aria-hidden="true">{children}</span>
    </span>
  );
}
