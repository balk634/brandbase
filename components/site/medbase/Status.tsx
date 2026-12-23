import { medbase, type Stage } from '@/data/medbase';

const { stages } = medbase.queue;
const ORDER: Stage[] = ['waiting', 'doctor', 'checkout'];

/** Where the patient is now. It opens each section with the queue's own three stages, the current one filled in. */
export function Status({ stage }: { stage: Stage }) {
  return (
    <div className="mb-status" data-stage={stage} data-status>
      <p>{medbase.follow}</p>
      <ol>
        {ORDER.map((s) => <li key={s} aria-current={s === stage ? 'step' : undefined}><span>{stages[s].name}</span></li>)}
      </ol>
    </div>
  );
}
