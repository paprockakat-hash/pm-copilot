import { useId, type ReactNode, type Ref } from 'react';
import './FileRow.css';

interface FileRowProps {
  title: string;
  summary: string;
  badge: ReactNode;
  /** Extra control beside the badge, e.g. "Copy spec". It stays clickable above the row. */
  action?: ReactNode;
  /** Names the expand button: "Spec details: …". */
  toggleLabel: string;
  open: boolean;
  onToggle: () => void;
  toggleRef?: Ref<HTMLButtonElement>;
  children: ReactNode;
}

/** A spec file: a header that expands to show its contents. The whole header toggles it. */
export function FileRow({ title, summary, badge, action, toggleLabel, open, onToggle, toggleRef, children }: FileRowProps) {
  const bodyId = useId();
  return (
    <li className={`file-row${open ? ' file-row--open' : ''}`}>
      <div className="file-row__head">
        <div className="file-row__text">
          <h3 className="h3 file-row__title">{title}</h3>
          <p className="caption">{summary}</p>
        </div>
        {badge}
        {action && <div className="file-row__action">{action}</div>}
        <button
          ref={toggleRef}
          type="button"
          className="file-row__toggle"
          aria-label={toggleLabel}
          aria-expanded={open}
          aria-controls={open ? bodyId : undefined}
          onClick={onToggle}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M3 6L8 11L13 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
      {open && <div className="file-row__body" id={bodyId}>{children}</div>}
    </li>
  );
}
