import { describe, expect, it } from 'vitest';
import { readStored, writeStored } from './storage';

function memoryStore() {
  const data = new Map<string, string>();
  return {
    getItem: (k: string) => data.get(k) ?? null,
    setItem: (k: string, v: string) => void data.set(k, v),
  };
}

describe('storage', () => {
  it('returns the fallback when nothing is saved', () => {
    expect(readStored('leads', ['a'], memoryStore())).toEqual(['a']);
  });

  it('round-trips a saved value', () => {
    const store = memoryStore();
    writeStored('leads', [{ id: 'x' }], store);
    expect(readStored('leads', [], store)).toEqual([{ id: 'x' }]);
  });

  it('falls back on corrupt data', () => {
    const store = memoryStore();
    store.setItem('pm-copilot:leads', '{not json');
    expect(readStored('leads', 'fallback', store)).toBe('fallback');
  });

  it('works with no storage at all', () => {
    expect(() => writeStored('k', 1, null)).not.toThrow();
    expect(readStored('k', 2, null)).toBe(2);
  });
});
