/** Geometry shared by the metric charts. */
export const CHART = { width: 480, height: 236, right: 468, top: 30, bottom: 200, labelY: 222 } as const;

export const yOf = (value: number) => CHART.bottom - (value / 100) * (CHART.bottom - CHART.top);

/** x of each point on a line chart: first and last sit on the plot edges. */
export const linePoints = (series: number[], left: number) =>
  series.map((v, i) => ({ x: left + ((CHART.right - left) / (series.length - 1)) * i, y: yOf(v), value: v }));

/** Centre of each bar: the plot is split into equal slots. */
export const barPoints = (values: number[], left: number) =>
  values.map((v, i) => ({ x: left + ((CHART.right - left) / values.length) * (i + 0.5), y: yOf(v), value: v }));

/** y of `value` on an axis that runs from 0 to `max`. */
export const scaleY = (value: number, max: number) => CHART.bottom - (value / max) * (CHART.bottom - CHART.top + 10);

/** A column from the baseline up to `y`, with rounded top corners. */
export function columnPath(x: number, y: number, width: number, r = 4) {
  const b = CHART.bottom;
  const c = Math.max(0, Math.min(r, width / 2, b - y));
  return `M${x} ${b} V${y + c} Q${x} ${y} ${x + c} ${y} H${x + width - c} Q${x + width} ${y} ${x + width} ${y + c} V${b} Z`;
}

/** A bar of the funnel chart, centred on `x`. */
export const barPath = (x: number, y: number, half = 20) => columnPath(x - half, y, half * 2);

/** A horizontal bar from `left` to `right`, with rounded end corners. */
export function rowPath(left: number, right: number, y: number, height = 24, r = 4) {
  const c = Math.max(0, Math.min(r, right - left, height / 2));
  return `M${left} ${y} H${right - c} Q${right} ${y} ${right} ${y + c} V${y + height - c} Q${right} ${y + height} ${right - c} ${y + height} H${left} Z`;
}

/** A tooltip box beside a point, kept inside the plot and flipped above when near the baseline. */
export function tipBox(x: number, y: number, text: string, left = 44) {
  const width = text.length * 7 + 20;
  return { width, x: Math.min(Math.max(x - width / 2, left), CHART.right - width), y: y > 150 ? y - 40 : y + 14 };
}

/** Which point the arrow, Home and End keys move to; null when the key isn't handled. */
export function nextDay(key: string, current: number | null, count: number): number | null {
  if (key === 'Home') return 0;
  if (key === 'End') return count - 1;
  if (key === 'ArrowRight') return current === null ? 0 : Math.min(current + 1, count - 1);
  if (key === 'ArrowLeft') return current === null ? count - 1 : Math.max(current - 1, 0);
  return null;
}
