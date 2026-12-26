import type { Evidence } from '../data/types';
import './Quote.css';

export function Quote({ quote, attribution, date }: Evidence) {
  return (
    <figure className="quote">
      <blockquote className="quote__text">“{quote}”</blockquote>
      <figcaption className="quote__attribution">— {attribution}{date && ` · ${date}`}</figcaption>
    </figure>
  );
}
