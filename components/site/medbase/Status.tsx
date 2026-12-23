import type { Stage } from '@/data/medbase';

/** The patient's card from the queue, small. It opens each section, so it is always clear where she is. */
export function Status({ stage, name, status }: { stage: Stage; name: string; status: string }) {
  return (
    <p className="mb-status" data-stage={stage} data-status>
      <b>{name}</b>
      <span>{status}</span>
    </p>
  );
}
