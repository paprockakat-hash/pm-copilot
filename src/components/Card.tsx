import type { HTMLAttributes, ReactNode } from 'react';
import './Card.css';

type CardProps = HTMLAttributes<HTMLElement> & {
  as?: 'div' | 'li' | 'section' | 'article';
  children: ReactNode;
};

export function Card({ as: Tag = 'div', className = '', ...rest }: CardProps) {
  return <Tag className={`card ${className}`.trim()} {...rest} />;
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
