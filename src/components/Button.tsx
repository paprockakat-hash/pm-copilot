import type { ButtonHTMLAttributes, Ref } from 'react';
import './Button.css';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: 'md' | 'sm';
  ref?: Ref<HTMLButtonElement>;
}

export function Button({ variant = 'primary', size = 'md', type = 'button', className = '', ...rest }: ButtonProps) {
  return (
    <button
      type={type}
      className={`button button--${variant}${size === 'sm' ? ' button--sm' : ''} ${className}`.trim()}
      {...rest}
    />
  );
}

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Accessible name — required because the button has no visible text. */
  label: string;
  ref?: Ref<HTMLButtonElement>;
}

export function IconButton({ label, type = 'button', className = '', ...rest }: IconButtonProps) {
  return <button type={type} aria-label={label} className={`icon-button ${className}`.trim()} {...rest} />;
}
