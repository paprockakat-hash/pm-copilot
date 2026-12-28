import { describe, expect, it } from 'vitest';
import { DEFAULT_SOURCES } from '../../data/sample';
import { toggleSource } from './Connections';

describe('toggleSource', () => {
  it('reconnects a disconnected source', () => {
    const gong = toggleSource(toggleSource(DEFAULT_SOURCES, 'gong'), 'gong').find((s) => s.id === 'gong');
    expect(gong).toMatchObject({ connected: true });
  });

  it('disconnects a source', () => {
    const notion = toggleSource(DEFAULT_SOURCES, 'notion').find((s) => s.id === 'notion');
    expect(notion).toMatchObject({ connected: false });
  });

  it('leaves other sources alone', () => {
    const after = toggleSource(DEFAULT_SOURCES, 'gong');
    expect(after.filter((s) => s.id !== 'gong')).toEqual(DEFAULT_SOURCES.filter((s) => s.id !== 'gong'));
  });
});
