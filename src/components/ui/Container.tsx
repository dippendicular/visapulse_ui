import type { ElementType, ReactNode } from 'react';
import { cn } from './cn';

export function Container({ children, wide, className, as: Tag = 'div' }: {
  children: ReactNode; wide?: boolean; className?: string; as?: ElementType;
}) {
  return (
    <Tag className={cn('mx-auto w-full px-5 md:px-8', wide ? 'max-w-(--container-wide)' : 'max-w-(--container-site)', className)}>
      {children}
    </Tag>
  );
}
