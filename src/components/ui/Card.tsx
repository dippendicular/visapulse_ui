import type { ReactNode } from 'react';
import { cn } from './cn';

export function Card({ children, className, href }: { children: ReactNode; className?: string; href?: string }) {
  const cls = cn('block h-full rounded-(--radius-card) border border-line bg-white p-6 transition-shadow duration-200', href && 'hover:shadow-lg focus-visible:shadow-lg', className);
  return href ? <a href={href} className={cls}>{children}</a> : <div className={cls}>{children}</div>;
}
