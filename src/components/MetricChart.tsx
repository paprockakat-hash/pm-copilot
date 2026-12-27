import { useState, type KeyboardEvent } from 'react';
import type { MetricChartData } from '../data/types';
import { barPath, barPoints, CHART, linePoints, nextDay, yOf } from '../lib/chart';
import './MetricChart.css';

type Data<T extends MetricChartData['type']> = Extract<MetricChartData, { type: T }>;

/** Usage over time. Hover, or focus it and use the arrow keys, to read a single day. */
function LineChart({ measure, series }: Data<'line'>) {
  const [day, setDay] = useState<number | null>(null);
  const left = 44;
  const points = linePoints(series, left);
  const last = points.length - 1;
  const line = points.map((p, i) => `${i ? 'L' : 'M'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
  const slot = (CHART.right - left) / last;
  const tip = day === null ? null : points[day];
  const boxWidth = 92;
  const boxX = tip ? Math.min(Math.max(tip.x - boxWidth / 2, left), CHART.right - boxWidth) : 0;

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape') { setDay(null); return; }
    const next = nextDay(e.key, day, series.length);
    if (next === null) return;
    e.preventDefault();
    setDay(next);
  };

  return (
    <div
      className="metric-chart"
      tabIndex={0}
      role="group"
      aria-label={`${measure}. Use the arrow keys to read each day.`}
      onKeyDown={onKeyDown}
      onBlur={() => setDay(null)}
    >
      <svg
        viewBox={`0 0 ${CHART.width} ${CHART.height}`}
        role="img"
        aria-label={`Line chart. ${measure}: falls from ${series[0]}% at signup to ${series[7]}% on day 7 and ${series[last]}% on day ${last}.`}
        onMouseLeave={() => setDay(null)}
      >
        {[0, 50, 100].map((v) => (
          <g key={v}>
            <line className={v === 0 ? 'metric-chart__axis' : 'metric-chart__grid'} x1={left} x2={CHART.right} y1={yOf(v)} y2={yOf(v)} />
            <text x={36} y={yOf(v) + 4} textAnchor="end">{v}%</text>
          </g>
        ))}
        <path className="metric-chart__area" d={`${line} L${CHART.right} ${CHART.bottom} L${left} ${CHART.bottom} Z`} />
        <path className="metric-chart__line" d={line} />
        <circle className="metric-chart__dot" cx={points[last].x} cy={points[last].y} r={5} />
        <text className="metric-chart__value" x={left + 4} y={points[0].y - 12}>{series[0]}%</text>
        <text className="metric-chart__value" x={CHART.right} y={points[last].y - 12} textAnchor="end">{series[last]}%</text>
        <text x={left} y={CHART.labelY}>Signup</text>
        <text x={points[7].x} y={CHART.labelY} textAnchor="middle">Day 7</text>
        <text x={CHART.right} y={CHART.labelY} textAnchor="end">Day {last}</text>
        {tip && (
          <g>
            <line className="metric-chart__cursor" x1={tip.x} x2={tip.x} y1={tip.y} y2={CHART.bottom} />
            <circle className="metric-chart__dot" cx={tip.x} cy={tip.y} r={5} />
            <rect className="metric-chart__tip" x={boxX} y={tip.y + 14} width={boxWidth} height={26} rx={4} />
            <text className="metric-chart__tip-text" x={boxX + boxWidth / 2} y={tip.y + 31} textAnchor="middle">Day {day} · {tip.value}%</text>
          </g>
        )}
        {points.map((p, i) => (
          <rect key={i} className="metric-chart__hit" x={p.x - slot / 2} y={10} width={slot} height={190} onMouseEnter={() => setDay(i)} />
        ))}
      </svg>
      <span className="visually-hidden" aria-live="polite">{tip ? `Day ${day}: ${tip.value}%` : ''}</span>
    </div>
  );
}

/** Funnel: every value is printed on the chart, so it needs no hover. */
function BarChart({ measure, steps }: Data<'bar'>) {
  const points = barPoints(steps.map((s) => s.value), 4);
  return (
    <div className="metric-chart">
      <svg
        viewBox={`0 0 ${CHART.width} ${CHART.height}`}
        role="img"
        aria-label={`Bar chart. ${measure}: ${steps.map((s) => `${s.label} ${s.value}%`).join(', ')}.`}
      >
        <line className="metric-chart__axis" x1={4} x2={CHART.right} y1={CHART.bottom} y2={CHART.bottom} />
        {points.map((p, i) => (
          <g key={steps[i].label}>
            <path className={`metric-chart__bar${i === points.length - 1 ? ' metric-chart__bar--focus' : ''}`} d={barPath(p.x, p.y)} />
            <text className="metric-chart__value" x={p.x} y={p.y - 8} textAnchor="middle">{p.value}%</text>
            <text x={p.x} y={CHART.labelY} textAnchor="middle">{steps[i].label}</text>
          </g>
        ))}
      </svg>
    </div>
  );
}

export function MetricChart({ chart }: { chart: MetricChartData }) {
  return chart.type === 'line' ? <LineChart {...chart} /> : <BarChart {...chart} />;
}
