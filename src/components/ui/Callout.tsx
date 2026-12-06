import type { ReactNode } from 'react';
import { cn } from './cn';

export function Callout({ tone = 'info', title, children }: { tone?: 'info' | 'warning'; title?: string; children: ReactNode }) {
  return (
    <aside className={cn('rounded-(--radius-card) border-l-4 p-5', tone === 'warning' ? 'border-accent bg-accent/5' : 'border-accent-2 bg-accent-2/5')}>
      {title ? <p className="font-medium">{title}</p> : null}
      <div className="mt-1 text-sm">{children}</div>
    </aside>
  );
}
