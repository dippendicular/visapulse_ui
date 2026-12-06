import type { ReactNode } from 'react';
import { cn } from './cn';

export function Card({ children, className, href }: { children: ReactNode; className?: string; href?: string }) {
  const cls = cn('block h-full rounded-(--radius-card) border border-line bg-card p-6 transition-[box-shadow,transform] duration-300', href && 'hover:-translate-y-1 hover:shadow-[0_24px_60px_-24px_rgb(80_40_10/0.28)] focus-visible:shadow-lg', className);
  return href ? <a href={href} data-spotlight className={cls}>{children}</a> : <div data-spotlight className={cls}>{children}</div>;
}
