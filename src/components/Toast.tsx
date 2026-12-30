import { useEffect, useId, useRef } from 'react';
import { Button, IconButton } from './Button';
import './Toast.css';

/**
 * A message with one action. It stays until used or dismissed, so there is time to reach it.
 * Focus moves to the action, because the control that triggered it is usually gone.
 */
export function Toast({ message, actionLabel, onAction, onDismiss }: { message: string; actionLabel: string; onAction: () => void; onDismiss: () => void }) {
  const actionRef = useRef<HTMLButtonElement>(null);
  const messageId = useId();
  useEffect(() => { actionRef.current?.focus({ preventScroll: true }); }, [message]);
  return (
    <div className="toast" onKeyDown={(e) => { if (e.key === 'Escape') onDismiss(); }}>
      <p role="status" id={messageId}>{message}</p>
      <Button ref={actionRef} aria-describedby={messageId} variant="ghost" size="sm" onClick={onAction}>{actionLabel}</Button>
      <IconButton label="Dismiss" onClick={onDismiss}>✕</IconButton>
    </div>
  );
}
