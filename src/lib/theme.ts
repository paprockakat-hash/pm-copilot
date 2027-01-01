// The theme is data-theme on <html>; tokens.css swaps every semantic token under [data-theme="dark"].
// It follows the operating system until the top bar's switch is used; that choice is then remembered.
// A ?theme=light or ?theme=dark URL parameter overrides both (handy for checking).
import { useSyncExternalStore } from 'react';
import { readStored, writeStored } from './storage';

export type Theme = 'light' | 'dark';

const KEY = 'theme';
const isTheme = (value: unknown): value is Theme => value === 'light' || value === 'dark';

export function resolveTheme(forced: unknown, saved: unknown, systemDark: boolean): Theme {
  if (isTheme(forced)) return forced;
  if (isTheme(saved)) return saved;
  return systemDark ? 'dark' : 'light';
}

const setTheme = (theme: Theme) => { document.documentElement.dataset.theme = theme; };

export function applyTheme() {
  const forced = new URLSearchParams(window.location.search).get('theme');
  const query = window.matchMedia('(prefers-color-scheme: dark)');
  const apply = () => setTheme(resolveTheme(forced, readStored<unknown>(KEY, null), query.matches));
  apply();
  query.addEventListener('change', apply);
}

export function chooseTheme(theme: Theme) {
  writeStored(KEY, theme);
  setTheme(theme);
}

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  return () => observer.disconnect();
}

/** The theme on screen right now. */
export const useTheme = (): Theme =>
  useSyncExternalStore(subscribe, () => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'));
