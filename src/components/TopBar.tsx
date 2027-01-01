import type { ReactNode } from 'react';
import { chooseTheme, useTheme } from '../lib/theme';
import './TopBar.css';

const stroke = { stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

function Icon({ children }: { children: ReactNode }) {
  return <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">{children}</svg>;
}

/** The bar above every screen. Only the theme switch works; company, search, notifications and profile are placeholders. */
export function TopBar() {
  const dark = useTheme() === 'dark';
  const label = dark ? 'Switch to light mode' : 'Switch to dark mode';

  return (
    <header className="top-bar">
      <div className="top-bar__company">
        <span className="top-bar__company-mark" aria-hidden="true">T</span>
        <span>Tidewell</span>
        <svg className="top-bar__chevron" width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M3 6L8 11L13 6" {...stroke} strokeWidth={1.6} />
        </svg>
      </div>
      <div className="top-bar__group">
        <span className="top-bar__slot" role="img" aria-label="Search">
          <Icon><circle cx="9" cy="9" r="6" {...stroke} /><path d="M13.5 13.5L17.5 17.5" {...stroke} /></Icon>
        </span>
        <span className="top-bar__divider" aria-hidden="true" />
        <button type="button" className="top-bar__slot top-bar__theme" aria-label={label} title={label} onClick={() => chooseTheme(dark ? 'light' : 'dark')}>
          <Icon>
            {dark ? (
              <>
                <circle cx="10" cy="10" r="3.5" {...stroke} />
                <path d="M10 2V3.5M10 16.5V18M2 10H3.5M16.5 10H18M4.3 4.3L5.4 5.4M14.6 14.6L15.7 15.7M15.7 4.3L14.6 5.4M5.4 14.6L4.3 15.7" {...stroke} />
              </>
            ) : (
              <path d="M16.5 11.8A7 7 0 1 1 8.2 3.5A5.6 5.6 0 0 0 16.5 11.8Z" {...stroke} />
            )}
          </Icon>
        </button>
        <span className="top-bar__slot" role="img" aria-label="Notifications, new">
          <Icon><path d="M4 14.5H16L14.5 12.5V8.5A4.5 4.5 0 0 0 5.5 8.5V12.5L4 14.5ZM8.25 17H11.75M10 4V2.5" {...stroke} /></Icon>
          <span className="top-bar__dot" aria-hidden="true" />
        </span>
        <span className="top-bar__profile" role="img" aria-label="Alex Chen">AC</span>
      </div>
    </header>
  );
}
