import { describe, expect, it } from 'vitest';
import { resolveTheme } from './theme';

describe('resolveTheme', () => {
  it('follows the system until a theme is chosen', () => {
    expect(resolveTheme(null, null, true)).toBe('dark');
    expect(resolveTheme(null, null, false)).toBe('light');
  });
  it('keeps the chosen theme whatever the system says', () => {
    expect(resolveTheme(null, 'light', true)).toBe('light');
    expect(resolveTheme(null, 'dark', false)).toBe('dark');
  });
  it('lets the URL override both', () => {
    expect(resolveTheme('dark', 'light', false)).toBe('dark');
  });
  it('ignores values it does not know', () => {
    expect(resolveTheme('blue', 42, false)).toBe('light');
  });
});
