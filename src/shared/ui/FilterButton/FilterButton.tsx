import type { ButtonHTMLAttributes } from 'react';
import styles from './FilterButton.module.css';

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  active?: boolean;
};

export function FilterButton({
  active = false,
  children,
  className = '',
  ...rest
}: Props) {
  return (
    <button
      type='button'
      className={`${styles.button} ${active ? styles.active : ''} ${className}`}
      aria-pressed={active}
      {...rest}
    >
      {children}
    </button>
  );
}
