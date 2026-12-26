import type { MetricEvidence } from '../data/types';
import './Metric.css';

export function Metric({ text, source, measuredAt }: MetricEvidence) {
  return (
    <figure className="metric">
      <div className="metric__text">{text}</div>
      <figcaption className="metric__source">— {source} · Measured {measuredAt}</figcaption>
    </figure>
  );
}
