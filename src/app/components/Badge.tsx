type Props = {
  children: string;
  className?: string;
};

export function Badge({ children, className = '' }: Props) {
  return (
    <span className={`inline-flex items-center rounded-md bg-gray-100 px-2 py-0.5 text-xs text-gray-700 ${className}`}>
      {children}
    </span>
  );
}
