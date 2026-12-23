'use client';
import { usePage } from '@/engine/next';
import { initTone } from '@/engine/tone';

/** The header takes the colour of the section under it. */
export function Frame() {
  usePage(() => initTone());
  return null;
}
