// Follows the operating system's light/dark setting by setting data-theme on <html>.
// tokens.css swaps every semantic token under [data-theme="dark"].
// A ?theme=light or ?theme=dark URL parameter overrides it (handy for checking both).
export function applySystemTheme() {
  const root = document.documentElement;
  const forced = new URLSearchParams(window.location.search).get('theme');
  if (forced === 'light' || forced === 'dark') {
    root.dataset.theme = forced;
    return;
  }
  const query = window.matchMedia('(prefers-color-scheme: dark)');
  const apply = () => { root.dataset.theme = query.matches ? 'dark' : 'light'; };
  apply();
  query.addEventListener('change', apply);
}
