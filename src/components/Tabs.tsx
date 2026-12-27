import { useRef, type KeyboardEvent } from 'react';
import './Tabs.css';

export interface TabItem {
  id: string;
  label: string;
  /** Small second line under the label, e.g. "In progress". */
  status?: string;
}

interface TabsProps {
  items: TabItem[];
  selected: string;
  onSelect: (id: string) => void;
  label: string;
  /** id of the tab panel these tabs control. */
  panelId: string;
}

export const tabId = (id: string) => `tab-${id}`;

/** Tab list with roving focus: arrow keys, Home and End move between tabs. */
export function Tabs({ items, selected, onSelect, label, panelId }: TabsProps) {
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});

  const onKeyDown = (e: KeyboardEvent) => {
    const i = items.findIndex((t) => t.id === selected);
    const next =
      e.key === 'ArrowRight' ? (i + 1) % items.length
      : e.key === 'ArrowLeft' ? (i - 1 + items.length) % items.length
      : e.key === 'Home' ? 0
      : e.key === 'End' ? items.length - 1
      : -1;
    if (next < 0) return;
    e.preventDefault();
    onSelect(items[next].id);
    refs.current[items[next].id]?.focus();
  };

  return (
    <div className={`tabs${items.some((t) => t.status) ? ' tabs--with-status' : ''}`} role="tablist" aria-label={label} onKeyDown={onKeyDown}>
      {items.map((t) => (
        <button
          key={t.id}
          ref={(el) => { refs.current[t.id] = el; }}
          type="button"
          role="tab"
          id={tabId(t.id)}
          className="tabs__tab"
          aria-selected={t.id === selected}
          aria-controls={panelId}
          tabIndex={t.id === selected ? 0 : -1}
          onClick={() => onSelect(t.id)}
        >
          {t.label}
          {t.status && <span className="tabs__status">{t.status}</span>}
        </button>
      ))}
    </div>
  );
}
