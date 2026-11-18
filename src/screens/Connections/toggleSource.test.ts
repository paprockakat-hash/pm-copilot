import { describe, expect, it } from 'vitest';
import { DEFAULT_SOURCES } from '../../data/sample';
import { toggleSource } from './Connections';

describe('toggleSource', () => {
  it('connects a source and marks it just synced', () => {
    const gong = toggleSource(DEFAULT_SOURCES, 'gong').find((s) => s.id === 'gong');
    expect(gong).toMatchObject({ connected: true, syncedLabel: 'Last synced just now' });
  });

  it('disconnects a source and clears the sync label', () => {
    const notion = toggleSource(DEFAULT_SOURCES, 'notion').find((s) => s.id === 'notion');
    expect(notion).toMatchObject({ connected: false, syncedLabel: null });
  });

  it('leaves other sources alone', () => {
    const after = toggleSource(DEFAULT_SOURCES, 'gong');
    expect(after.filter((s) => s.id !== 'gong')).toEqual(DEFAULT_SOURCES.filter((s) => s.id !== 'gong'));
  });
});
