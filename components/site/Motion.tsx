'use client';
import { Engine } from '@/engine/next';
import { setup } from '@/engine/setup';

/** Render once, as the last child of <body>. */
export function Motion() {
  return <Engine setup={setup} />;
}
