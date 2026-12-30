import { useLayoutEffect, useRef, type TextareaHTMLAttributes } from 'react';
import './AutoTextArea.css';

/** A textarea that grows with its text. `tone` styles task titles and "Done when" lines. */
export function AutoTextArea({ tone, className = '', ...rest }: TextareaHTMLAttributes<HTMLTextAreaElement> & { tone?: 'strong' | 'soft' }) {
  const ref = useRef<HTMLTextAreaElement>(null);

  // Browsers without `field-sizing: content` get their height set from the text.
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || window.CSS?.supports?.('field-sizing', 'content')) return;
    el.style.height = 'auto';
    el.style.height = `${el.scrollHeight + 2}px`;
  }, [rest.value]);

  return (
    <textarea
      ref={ref}
      rows={1}
      className={`auto-textarea${tone ? ` auto-textarea--${tone}` : ''} ${className}`.trim()}
      {...rest}
    />
  );
}
