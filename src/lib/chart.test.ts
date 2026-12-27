import { describe, expect, it } from 'vitest';
import { barPoints, CHART, linePoints, nextDay, yOf } from './chart';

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
