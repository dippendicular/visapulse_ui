import type { ReactNode } from 'react';
import { cn } from './cn';
import { Container } from './Container';

export function Section({ children, tone = 'light', id, labelledBy, wide, className }: {
  children: ReactNode; tone?: 'light' | 'dark'; id?: string; labelledBy?: string; wide?: boolean; className?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn('py-(--section-py)', tone === 'dark' ? 'bg-ink text-paper' : 'bg-paper text-ink', className)}
    >
      <Container wide={wide}>{children}</Container>
    </section>
  );
}
