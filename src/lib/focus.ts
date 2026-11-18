import { useEffect, useRef } from 'react';

/**
 * When `flag` turns true, focus the returned ref (usually a confirmation that replaces the
 * button the user just pressed, so keyboard focus isn't lost). Waits one frame so a modal
 * that closed in the same update has released the rest of the page (it is inert while open).
 */
export function useFocusWhenTurnedOn<T extends HTMLElement>(flag: boolean) {
  const ref = useRef<T>(null);
  const previous = useRef(flag);
  useEffect(() => {
    const turnedOn = flag && !previous.current;
    previous.current = flag;
    if (!turnedOn) return;
    const frame = requestAnimationFrame(() => ref.current?.focus());
    return () => cancelAnimationFrame(frame);
  }, [flag]);
  return ref;
}
