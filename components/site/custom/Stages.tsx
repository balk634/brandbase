// The same card at each step of the work: a note, an outline, the built thing, the thing in use.
import { custom } from '@/data/custom';
import { customSystems } from '@/data/pages';

const { start } = custom;
const { card } = start;

function Picture({ i }: { i: number }) {
  if (i === 0) {
    return (
      <div className="st st--map">
        <ul>
          {start.notes.map((n, k) => (
            <li key={n}>
              {n}
              {k === start.notes.length - 1 ? <svg viewBox="0 0 260 70" preserveAspectRatio="none"><path d="M18 40C10 14 90 6 150 8s104 8 100 30-70 26-140 25S8 54 22 28" pathLength="1" data-pen /></svg> : null}
            </li>
          ))}
        </ul>
        <p className="st__breaks">{start.breaks}</p>
      </div>
    );
  }
  if (i === 1) {
    return (
      <div className="st st--wire">
        <span className="st__box st__box--name" /><span className="st__box st__box--amount" /><span className="st__box st__box--btn" />
        <p className="st__comment">{start.comment}</p>
      </div>
    );
  }
  return (
    <div className={i === 2 ? 'st st--built' : 'st st--used'}>
      <p className="st__name">{i === 2 ? <span className="st__ghost" /> : card.name}</p>
      <p className="st__amount">{i === 2 ? '₹0' : card.amount}</p>
      <p className="st__btn">{i === 2 ? card.button : card.done}</p>
    </div>
  );
}

export function Stages() {
  return (
    <ol className="cs-steps">
      {customSystems.steps.items.map((s, i) => (
        <li key={s.name} data-stage>
          <div className="cs-steps__pic" aria-hidden="true"><Picture i={i} /></div>
          <h3>{s.name}</h3>
          <p>{s.line}</p>
        </li>
      ))}
    </ol>
  );
}
