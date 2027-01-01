import { useState, type KeyboardEvent, type ReactNode } from 'react';
import type { MetricChartData } from '../data/types';
import { barPath, barPoints, CHART, columnPath, linePoints, nextDay, rowPath, scaleY, tipBox, yOf } from '../lib/chart';
import './MetricChart.css';

type Data<T extends MetricChartData['type']> = Extract<MetricChartData, { type: T }>;

interface ScrubProps {
  measure: string;
  /** What the chart shows, for screen readers. */
  summary: string;
  /** "day", "week", "hour": what one step of the arrow keys moves by. */
  unitName: string;
  points: { x: number; y: number }[];
  /** Width of each point's hover area. */
  slot: number;
  /** Text of the tooltip for a point. */
  tip: (i: number) => string;
  children: ReactNode;
}

/** A chart whose points are read one at a time: hover, or focus it and use the arrow keys. */
function ScrubChart({ measure, summary, unitName, points, slot, tip, children }: ScrubProps) {
  const [index, setIndex] = useState<number | null>(null);
  const point = index === null ? null : points[index];
  const text = index === null ? '' : tip(index);
  const box = point ? tipBox(point.x, point.y, text) : null;

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape') { setIndex(null); return; }
    const next = nextDay(e.key, index, points.length);
    if (next === null) return;
    e.preventDefault();
    setIndex(next);
  };

  return (
    <div
      className="metric-chart"
      tabIndex={0}
      role="group"
      aria-label={`${measure}. Use the arrow keys to read each ${unitName}.`}
      onKeyDown={onKeyDown}
      onBlur={() => setIndex(null)}
    >
      <svg viewBox={`0 0 ${CHART.width} ${CHART.height}`} role="img" aria-label={summary} onMouseLeave={() => setIndex(null)}>
        {children}
        {point && box && (
          <g>
            <line className="metric-chart__cursor" x1={point.x} x2={point.x} y1={point.y} y2={CHART.bottom} />
            <circle className="metric-chart__dot" cx={point.x} cy={point.y} r={5} />
            <rect className="metric-chart__tip" x={box.x} y={box.y} width={box.width} height={26} rx={4} />
            <text className="metric-chart__tip-text" x={box.x + box.width / 2} y={box.y + 17} textAnchor="middle">{text}</text>
          </g>
        )}
        {points.map((p, i) => (
          <rect key={i} className="metric-chart__hit" x={p.x - slot / 2} y={10} width={slot} height={190} onMouseEnter={() => setIndex(i)} />
        ))}
      </svg>
      <span className="visually-hidden" aria-live="polite">{text}</span>
    </div>
  );
}

/** A chart with every value printed on it, so it needs no hover. */
function StaticChart({ summary, children }: { summary: string; children: ReactNode }) {
  return (
    <div className="metric-chart">
      <svg viewBox={`0 0 ${CHART.width} ${CHART.height}`} role="img" aria-label={summary}>{children}</svg>
    </div>
  );
}

const path = (points: { x: number; y: number }[]) => points.map((p, i) => `${i ? 'L' : 'M'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');

function Grid({ ticks, y, unit = '' }: { ticks: number[]; y: (v: number) => number; unit?: string }) {
  return ticks.map((v) => (
    <g key={v}>
      <line className={v === 0 ? 'metric-chart__axis' : 'metric-chart__grid'} x1={44} x2={CHART.right} y1={y(v)} y2={y(v)} />
      <text x={36} y={y(v) + 4} textAnchor="end">{v}{v ? unit : ''}</text>
    </g>
  ));
}

/** Usage over time, as a share of the first day. */
function LineChart({ measure, series }: Data<'line'>) {
  const left = 44;
  const points = linePoints(series, left);
  const last = points.length - 1;
  const line = path(points);

  return (
    <ScrubChart
      measure={measure}
      summary={`Line chart. ${measure}: falls from ${series[0]}% at signup to ${series[7]}% on day 7 and ${series[last]}% on day ${last}.`}
      unitName="day"
      points={points}
      slot={(CHART.right - left) / last}
      tip={(i) => `Day ${i} · ${series[i]}%`}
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
    </ScrubChart>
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

function CompareChart({ measure, seriesNames, unit, max, rows }: Data<'compare'>) {
  const x = (v: number) => 150 + (v / max) * 280;
  const y = (i: number) => 52 + i * 38;
  return (
    <StaticChart summary={`Dot chart. ${measure}: ${rows.map((r) => `${r.label}, ${seriesNames[0]} ${r.from}, ${seriesNames[1]} ${r.to}`).join('; ')}.`}>
      <circle className="metric-chart__dot metric-chart__dot--quiet" cx={156} cy={14} r={5} />
      <text x={168} y={18}>{seriesNames[0]}</text>
      <circle className="metric-chart__dot" cx={256} cy={14} r={5} />
      <text x={268} y={18}>{seriesNames[1]}</text>
      {rows.map((r, i) => (
        <g key={r.label}>
          <line className="metric-chart__link" x1={x(r.from)} x2={x(r.to)} y1={y(i)} y2={y(i)} />
          <circle className="metric-chart__dot metric-chart__dot--quiet" cx={x(r.from)} cy={y(i)} r={5} />
          <circle className="metric-chart__dot" cx={x(r.to)} cy={y(i)} r={5} />
          <text x={4} y={y(i) + 4}>{r.label}</text>
          <text x={x(r.from) - 10} y={y(i) + 4} textAnchor="end">{r.from}</text>
          <text className="metric-chart__value" x={x(r.to) + 10} y={y(i) + 4}>{r.to} {unit}</text>
        </g>
      ))}
    </StaticChart>
  );
}

function Histogram({ measure, max, highlightFrom, steps }: Data<'histogram'>) {
  const width = 464 / steps.length;
  const y = (v: number) => CHART.bottom - (v / max) * 170;
  return (
    <StaticChart summary={`Histogram. ${measure}: ${steps.map((s) => `${s.label} ${s.value}%`).join(', ')}.`}>
      <line className="metric-chart__axis" x1={4} x2={CHART.right} y1={CHART.bottom} y2={CHART.bottom} />
      {steps.map((s, i) => (
        <g key={s.label}>
          <path className={`metric-chart__bar${i >= highlightFrom ? ' metric-chart__bar--focus' : ''}`} d={columnPath(4 + i * width + 1, y(s.value), width - 2)} />
          <text className="metric-chart__value" x={4 + (i + 0.5) * width} y={y(s.value) - 8} textAnchor="middle">{s.value}%</text>
          <text x={4 + (i + 0.5) * width} y={CHART.labelY} textAnchor="middle">{s.label}</text>
        </g>
      ))}
    </StaticChart>
  );
}

function RankingChart({ measure, max, steps }: Data<'ranking'>) {
  return (
    <StaticChart summary={`Bar chart. ${measure}: ${steps.map((s) => `${s.label} ${s.value}`).join(', ')}.`}>
      {steps.map((s, i) => {
        const right = 120 + (s.value / max) * 300;
        return (
          <g key={s.label}>
            <path className={`metric-chart__bar${i === 0 ? ' metric-chart__bar--focus' : ''}`} d={rowPath(120, right, 14 + i * 44)} />
            <text x={4} y={30 + i * 44}>{s.label}</text>
            <text className="metric-chart__value" x={right + 8} y={31 + i * 44}>{s.value}</text>
          </g>
        );
      })}
    </StaticChart>
  );
}

function LinesChart({ measure, max, tickValues, unit, points, pointLabels, lines }: Data<'lines'>) {
  const n = points.length;
  const x = (i: number) => 44 + (424 / (n - 1)) * i;
  const y = (v: number) => scaleY(v, max);
  const series = lines.map((l, k) => ({ ...l, quiet: k < lines.length - 1, at: l.values.map((v, i) => ({ x: x(i), y: y(v) })) }));
  const main = series[series.length - 1];
  const named = (name: string, v: number) => `${name ? `${name} ` : ''}${v}${unit}`;

  return (
    <ScrubChart
      measure={measure}
      summary={`Line chart. ${measure}: ${lines.map((l) => `${l.name || 'Total'} goes from ${l.values[0]}${unit} to ${l.values[n - 1]}${unit}`).join('; ')}.`}
      unitName="point"
      points={main.at}
      slot={424 / (n - 1)}
      tip={(i) => [points[i], ...lines.map((l) => named(l.name, l.values[i]))].join(' · ')}
    >
      <Grid ticks={tickValues} y={y} unit={unit} />
      {series.map((l) => (
        <g key={l.name}>
          <path className={`metric-chart__line${l.quiet ? ' metric-chart__line--quiet' : ''}`} d={path(l.at)} />
          <circle className={`metric-chart__dot${l.quiet ? ' metric-chart__dot--quiet' : ''}`} cx={l.at[n - 1].x} cy={l.at[n - 1].y} r={5} />
          <text className="metric-chart__value" x={CHART.right} y={l.at[n - 1].y + (l.below ? 22 : -12)} textAnchor="end">{named(l.name, l.values[n - 1])}</text>
          {l.showFirst && <text className="metric-chart__value" x={48} y={l.at[0].y - 12}>{l.values[0]}{unit}</text>}
        </g>
      ))}
      {pointLabels.map((i) => (
        <text key={i} x={x(i)} y={CHART.labelY} textAnchor={i === 0 ? 'start' : i === n - 1 ? 'end' : 'middle'}>{points[i]}</text>
      ))}
    </ScrubChart>
  );
}

const clock = (hour: number) => `${String(hour).padStart(2, '0')}:00`;

function HoursChart({ measure, max, tickValues, limit, values }: Data<'hours'>) {
  const width = 424 / values.length;
  const points = values.map((v, i) => ({ x: 44 + (i + 0.5) * width, y: scaleY(v, max) }));
  const y = (v: number) => scaleY(v, max);
  const over = values.flatMap((v, i) => (v > limit ? [clock(i)] : []));

  return (
    <ScrubChart
      measure={measure}
      summary={`Column chart. ${measure}. Over the limit of ${limit} at ${over.join(', ')}.`}
      unitName="hour"
      points={points}
      slot={width}
      tip={(i) => `${clock(i)} · ${values[i]}`}
    >
      {/* The limit has its own line, so it gets no grid line of its own. */}
      <Grid ticks={tickValues.filter((v) => v !== limit)} y={y} />
      {points.map((p, i) => (
        <path key={i} className={`metric-chart__bar${values[i] > limit ? ' metric-chart__bar--focus' : ''}`} d={columnPath(p.x - width / 2 + 1, p.y, width - 2)} />
      ))}
      <line className="metric-chart__limit" x1={44} x2={CHART.right} y1={y(limit)} y2={y(limit)} />
      <text className="metric-chart__value" x={48} y={y(limit) - 8}>Limit {limit}</text>
      {[0, 6, 12, 18].map((i) => (
        <text key={i} x={points[i].x} y={CHART.labelY} textAnchor={i ? 'middle' : 'start'}>{clock(i)}</text>
      ))}
    </ScrubChart>
  );
}

export function MetricChart({ chart }: { chart: MetricChartData }) {
  switch (chart.type) {
    case 'line': return <LineChart {...chart} />;
    case 'bar': return <BarChart {...chart} />;
    case 'compare': return <CompareChart {...chart} />;
    case 'histogram': return <Histogram {...chart} />;
    case 'ranking': return <RankingChart {...chart} />;
    case 'lines': return <LinesChart {...chart} />;
    case 'hours': return <HoursChart {...chart} />;
  }
}
