import { useEffect, useRef, type FormEvent, type ReactNode } from 'react';
import { IconButton } from './Button';
import './Dialog.css';

interface BaseDialogProps {
  open: boolean;
  onClose: () => void;
  labelledBy: string;
  className: string;
  children: ReactNode;
}

/**
 * Native <dialog> opened with showModal(): the browser traps focus, closes on Escape
 * and renders the scrim (::backdrop). We add backdrop-click closing and focus return.
 */
function BaseDialog({ open, onClose, labelledBy, className, children }: BaseDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      returnFocus.current = document.activeElement as HTMLElement | null;
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    if (!open && returnFocus.current) {
      returnFocus.current.focus();
      returnFocus.current = null;
    }
  }, [open]);

  return (
    <dialog
      ref={ref}
      className={className}
      aria-labelledby={labelledBy}
      onClose={() => open && onClose()}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      {open && children}
    </dialog>
  );
}

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  /** Short helper text under the title. */
  description?: string;
  /** When set, the body is a form and Enter submits it. */
  onSubmit?: () => void;
  footer: ReactNode;
  width?: 'md' | 'lg' | 'xl';
  /** When set, shows a close (✕) button with this name next to a larger title. */
  closeLabel?: string;
  children?: ReactNode;
}

export function Modal({ open, onClose, title, description, onSubmit, footer, width = 'md', closeLabel, children }: ModalProps) {
  const titleId = `modal-${title.replace(/\W+/g, '-').toLowerCase()}`;
  const body = (
    <>
      {closeLabel ? (
        <div className="modal__head">
          <h2 id={titleId} className="modal__title modal__title--lg">{title}</h2>
          <IconButton label={closeLabel} onClick={onClose} className="modal__close">✕</IconButton>
        </div>
      ) : (
        <h2 id={titleId} className="modal__title">{title}</h2>
      )}
      {description && <p className="modal__description">{description}</p>}
      {children}
      <div className="modal__footer">{footer}</div>
    </>
  );
  const handleSubmit = (e: FormEvent) => { e.preventDefault(); onSubmit?.(); };
  return (
    <BaseDialog open={open} onClose={onClose} labelledBy={titleId} className={`modal modal--${width}`}>
      {onSubmit ? <form className="modal__inner" onSubmit={handleSubmit}>{body}</form> : <div className="modal__inner">{body}</div>}
    </BaseDialog>
  );
}

interface SidePanelProps {
  open: boolean;
  onClose: () => void;
  title: string;
  closeLabel: string;
  /** Shown under the title, e.g. a confidence badge. */
  meta?: ReactNode;
  /** `sm` is the narrower drawer with a smaller title (evidence panel). */
  size?: 'md' | 'sm';
  children: ReactNode;
}

export function SidePanel({ open, onClose, title, closeLabel, meta, size = 'md', children }: SidePanelProps) {
  const titleId = 'side-panel-title';
  return (
    <BaseDialog open={open} onClose={onClose} labelledBy={titleId} className={`side-panel side-panel--${size}`}>
      <div className="side-panel__inner">
        <div className="side-panel__head">
          <div>
            <h2 id={titleId} className="side-panel__title">{title}</h2>
            {meta}
          </div>
          <IconButton label={closeLabel} onClick={onClose} className="side-panel__close">✕</IconButton>
        </div>
        {children}
      </div>
    </BaseDialog>
  );
}

/** Small uppercase heading inside a side panel ("Sources", "Evidence"). */
export function PanelSubhead({ children }: { children: ReactNode }) {
  return <h3 className="side-panel__subhead">{children}</h3>;
}
