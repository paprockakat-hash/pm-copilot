import type { HTMLAttributes, ReactNode } from 'react';
import './Card.css';

type CardProps = HTMLAttributes<HTMLElement> & {
  as?: 'div' | 'li' | 'section' | 'article';
  children: ReactNode;
};

export function Card({ as: Tag = 'div', className = '', ...rest }: CardProps) {
  return <Tag className={`card ${className}`.trim()} {...rest} />;
}

/** 3-up grid (2-up on tablet, 1-up below). Renders a <ul> when `list` is set. */
export function CardGrid({ list = false, className = '', ...rest }: HTMLAttributes<HTMLElement> & { list?: boolean }) {
  const Tag = list ? 'ul' : 'div';
  return <Tag className={`card-grid ${className}`.trim()} {...rest} />;
}
