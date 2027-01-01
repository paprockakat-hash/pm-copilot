import { describe, expect, it } from 'vitest';
import { barPoints, CHART, columnPath, linePoints, nextDay, rowPath, scaleY, tipBox, yOf } from './chart';

describe('chart geometry', () => {
  it('maps 0% to the baseline and 100% to the top', () => {
    expect([yOf(0), yOf(100)]).toEqual([CHART.bottom, CHART.top]);
  });
  it('puts the first and last line points on the plot edges', () => {
    const p = linePoints([100, 50, 0], 44);
    expect([p[0].x, p[2].x]).toEqual([44, CHART.right]);
  });
  it('centres bars in equal slots', () => {
    expect(barPoints([1, 2], 4).map((p) => p.x)).toEqual([120, 352]);
  });
});

describe('scales and shapes', () => {
  it('scales 0 to the baseline and the maximum to just above the top grid line', () => {
    expect([scaleY(0, 900), scaleY(900, 900)]).toEqual([CHART.bottom, 20]);
  });
  it('never rounds a column or bar by more than it is long', () => {
    expect(columnPath(0, CHART.bottom, 20)).toBe('M0 200 V200 Q0 200 0 200 H20 Q20 200 20 200 V200 Z');
    expect(rowPath(120, 122, 0)).toContain('H120 Q122 0 122 2');
  });
  it('keeps the tooltip inside the plot and above points near the baseline', () => {
    expect(tipBox(44, 30, '12345')).toEqual({ width: 55, x: 44, y: 44 });
    expect(tipBox(468, 190, '12345')).toEqual({ width: 55, x: 413, y: 150 });
  });
});

describe('nextDay', () => {
  it('steps with the arrows and stops at both ends', () => {
    expect(nextDay('ArrowRight', null, 15)).toBe(0);
    expect(nextDay('ArrowLeft', null, 15)).toBe(14);
    expect(nextDay('ArrowRight', 14, 15)).toBe(14);
    expect(nextDay('ArrowLeft', 0, 15)).toBe(0);
    expect(nextDay('End', 3, 15)).toBe(14);
    expect(nextDay('a', 3, 15)).toBeNull();
  });
});
