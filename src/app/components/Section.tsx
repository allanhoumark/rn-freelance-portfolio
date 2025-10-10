import { PropsWithChildren } from 'react';

type Props = PropsWithChildren<{
  id?: string;
  title?: string;
  subtitle?: string;
  className?: string;
}>;

export function Section({ id, title, subtitle, className = '', children }: Props) {
  return (
    <section id={id} className={`section ${className}`}>
      <div className="container-narrow">
        {title && (
          <div className="mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">{title}</h2>
            {subtitle && <p className="mt-2 text-gray-600">{subtitle}</p>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
