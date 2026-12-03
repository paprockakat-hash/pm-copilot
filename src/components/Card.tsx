import type { HTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router';
import './Card.css';

type CardProps = HTMLAttributes<HTMLElement> & {
  as?: 'div' | 'li' | 'section' | 'article';
  /** The whole card opens a page: stronger hover (shadow + border). Put a `CardLink` inside. */
  interactive?: boolean;
  children: ReactNode;
};

export function Card({ as: Tag = 'div', interactive = false, className = '', ...rest }: CardProps) {
  return <Tag className={`card${interactive ? ' card--interactive' : ''} ${className}`.trim()} {...rest} />;
}

/**
 * The link inside an interactive card. Its click area stretches over the whole card,
 * while screen readers still hear it as the card's title. Other controls in the card
 * (like a Menu) stay clickable on top of it.
 */
export function CardLink({ to, children }: { to: string; children: ReactNode }) {
  return <Link to={to} className="card__link">{children}</Link>;
}

type CardGridProps = HTMLAttributes<HTMLElement> & {
  /** Render as a <ul> (children should be <Card as="li">). */
  list?: boolean;
  /** Narrowest a card may get before the grid drops a column. */
  minCardWidth?: 'sm' | 'md';
};

const MIN_WIDTH = { sm: '200px', md: '260px' } as const;

/** Up to 3 columns, fewer when cards would get narrower than `minCardWidth`. */
export function CardGrid({ list = false, minCardWidth = 'sm', className = '', style, ...rest }: CardGridProps) {
  const Tag = list ? 'ul' : 'div';
  return (
    <Tag
      className={`card-grid ${className}`.trim()}
      style={{ ...style, ['--card-min' as string]: MIN_WIDTH[minCardWidth] }}
      {...rest}
    />
  );
}
