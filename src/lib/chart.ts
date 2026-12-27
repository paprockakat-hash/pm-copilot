/** Geometry for the two metric charts. Values are percentages (0–100). */
export const CHART = { width: 480, height: 236, right: 468, top: 30, bottom: 200, labelY: 222 } as const;

export const yOf = (value: number) => CHART.bottom - (value / 100) * (CHART.bottom - CHART.top);

/** x of each point on a line chart: first and last sit on the plot edges. */
export const linePoints = (series: number[], left: number) =>
  series.map((v, i) => ({ x: left + ((CHART.right - left) / (series.length - 1)) * i, y: yOf(v), value: v }));

/** Centre of each bar: the plot is split into equal slots. */
export const barPoints = (values: number[], left: number) =>
  values.map((v, i) => ({ x: left + ((CHART.right - left) / values.length) * (i + 0.5), y: yOf(v), value: v }));

/** A bar with rounded top corners. */
export function barPath(x: number, y: number, half = 20, r = 4) {
  const b = CHART.bottom;
  return `M${x - half} ${b} V${y + r} Q${x - half} ${y} ${x - half + r} ${y} H${x + half - r} Q${x + half} ${y} ${x + half} ${y + r} V${b} Z`;
}

/** Which day the arrow, Home and End keys move to; null when the key isn't handled. */
export function nextDay(key: string, current: number | null, count: number): number | null {
  if (key === 'Home') return 0;
  if (key === 'End') return count - 1;
  if (key === 'ArrowRight') return current === null ? 0 : Math.min(current + 1, count - 1);
  if (key === 'ArrowLeft') return current === null ? count - 1 : Math.max(current - 1, 0);
  return null;
}
