import type { MetricChartData, MetricEvidence } from '../data/types';
import { Card } from './Card';
import { MetricChart } from './MetricChart';
import './MetricCard.css';

type MetricCardProps = MetricEvidence & { chart: MetricChartData; opportunity: string };

export function MetricCard({ text, measuredAt, chart, opportunity }: MetricCardProps) {
  return (
    <Card as="li" className="metric-card">
      <p className="metric-card__text">{text}</p>
      <p className="metric-card__measure">{chart.measure}</p>
      <MetricChart chart={chart} />
      <p className="metric-card__meta">For {opportunity} · Measured {measuredAt}</p>
    </Card>
  );
}
