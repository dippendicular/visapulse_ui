'use client';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import { MotionProvider, PageEnhancer } from '@/motion';

export function Providers({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return (
    <MotionProvider pathname={pathname}>
      <PageEnhancer />
      {children}
    </MotionProvider>
  );
}
