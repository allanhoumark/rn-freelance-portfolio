import { ButtonHTMLAttributes } from 'react';

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'outline';
};

export function Button({ className = '', variant = 'primary', ...props }: Props) {
  const base = 'btn ' + (variant === 'primary' ? 'btn-primary' : 'btn-outline');
  return <button className={`${base} ${className}`} {...props} />;
}
