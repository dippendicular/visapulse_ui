import type { ReactNode } from 'react';

/** Native <details> accordion — keyboard accessible and works without JS. */
export function Accordion({ items }: { items: { id: string; title: string; body: ReactNode }[] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((it) => (
        <details key={it.id} className="group py-5">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-lg font-medium [&::-webkit-details-marker]:hidden">
            {it.title}
            <span aria-hidden className="mt-1 text-2xl leading-none transition-transform duration-200 group-open:rotate-45">+</span>
          </summary>
          <div className="mt-3 max-w-3xl text-muted">{it.body}</div>
        </details>
      ))}
    </div>
  );
}
