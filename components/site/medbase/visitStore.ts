'use client';
// The sample visit, shared by the record, the bill and the patient's phone further down the page.
import { useSyncExternalStore } from 'react';
import type { Kind } from '@/data/medbase';

type Visit = { kind: Kind; total: number };
const START: Visit = { kind: 'general', total: 970 };
let visit = START;
const listeners = new Set<() => void>();

export function shareVisit(kind: Kind, total: number) {
  if (visit.kind === kind && visit.total === total) return;
  visit = { kind, total };
  listeners.forEach((l) => l());
}

const subscribe = (l: () => void) => { listeners.add(l); return () => { listeners.delete(l); }; };

export const useVisit = () => useSyncExternalStore(subscribe, () => visit, () => START);
