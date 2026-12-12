import Link from 'next/link';
import type { ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  href: string;
  variant?: 'primary' | 'outline';
}

export function Button({
  children,
  href,
  variant = 'primary',
}: ButtonProps) {
  const styles =
    variant === 'primary'
      ? 'bg-brand text-white hover:bg-brand-hover'
      : 'border border-border text-foreground hover:bg-surface-muted';

  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center rounded-button px-7 py-3 text-sm font-medium transition-colors duration-300 ${styles}`}
    >
      {children}
    </Link>
  );
}