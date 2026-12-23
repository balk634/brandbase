// The two plain lists every website page ends with: what is in it, and who it is for.
import type { SystemPage } from '@/data/pages';

export function Included({ title, items, id = 'inside' }: { title: string; items: SystemPage['modules']['items']; id?: string }) {
  return (
    <section className="wb-in" id={id} data-tone="white" aria-labelledby={`${id}-title`}>
      <div className="wrap grid">
        <h2 className="wb-in__title h-xl" id={`${id}-title`} data-split="lines">{title}</h2>
        <dl className="wb-in__list">
          {items.map((m) => (
            <div key={m.name} data-reveal="up"><dt>{m.name}</dt><dd>{m.line}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function Fit({ fit }: { fit: SystemPage['fit'] }) {
  return (
    <section className="wb-fit" id="fit" data-tone="white" aria-label={fit.title}>
      <div className="wrap">
        <div className="wb-fit__cols">
          <div><h2>{fit.yesTitle}</h2><ul>{fit.yes.map((x) => <li key={x}>{x}</li>)}</ul></div>
          <div><h2>{fit.noTitle}</h2><ul>{fit.no.map((x) => <li key={x}>{x}</li>)}</ul></div>
        </div>
      </div>
    </section>
  );
}
