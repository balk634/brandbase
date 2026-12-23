import { Calculator } from '@/components/site/calc/Calculator';
import './calc.css';

/** MedBase quotes, for our own use on a call. Metadata (and noindex) is in layout.tsx. */
export default function CalcPage() {
  return (
    <section className="qc" id="top" data-subject="medbase" data-tone="yellow" aria-labelledby="page-title">
      <div className="wrap">
        <div className="grid head">
          <h1 className="h-hero" id="page-title" data-split="lines" data-intro>Pricing, plainly.</h1>
          <p className="lead" data-reveal="up" data-intro data-delay="0.2">Every plan has the whole of MedBase, with no limits on use. What changes is what else comes with it.</p>
        </div>
        <Calculator />
      </div>
    </section>
  );
}
