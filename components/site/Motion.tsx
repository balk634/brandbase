'use client';
import { Engine } from '@/engine/next';
import { setup } from '@/motion/setup';

/** Render once, as the last child of <body>. */
export function Motion() {
  return <Engine setup={setup} />;
}
