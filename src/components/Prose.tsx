import type { ReactNode } from 'react';

export function Prose({ children }: { children: ReactNode }) {
  return <div className="max-w-3xl space-y-5 text-lg leading-relaxed [&_a]:underline [&_h2]:mt-12 [&_h2]:text-3xl [&_li]:ml-5 [&_ul]:list-disc [&_ul]:space-y-2">{children}</div>;
}
