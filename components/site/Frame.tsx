'use client';
import { usePage } from '@/engine/next';
import { initTone } from '@/motion/tone';

/** Page-wide frame logic: header tone and the "where am I" label follow the section under the header. */
export function Frame() {
  usePage(() => initTone());
  return null;
}
