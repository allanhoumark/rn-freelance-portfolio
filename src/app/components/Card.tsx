import { PropsWithChildren } from 'react';

type Props = PropsWithChildren<{
  className?: string;
}>;

export function Card({ className = '', children }: Props) {
  return <div className={`card p-6 ${className}`}>{children}</div>;
}
