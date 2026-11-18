import type { Evidence } from '../data/types';
import './Quote.css';

export function Quote({ quote, attribution }: Evidence) {
  return (
    <figure className="quote">
      <blockquote className="quote__text">“{quote}”</blockquote>
      <figcaption className="quote__attribution">— {attribution}</figcaption>
    </figure>
  );
}
