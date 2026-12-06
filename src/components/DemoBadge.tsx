import type { ReactNode } from 'react';
/** Marks demo content (CLAUDE.md rule 1). Every demo source file carries TODO_CLIENT, so production builds fail until replaced. */
export function DemoBadge({ label = 'Demo content' }: { label?: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/40 bg-amber-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.15em] text-amber-700 dark:text-amber-400">
      <span aria-hidden className="size-1.5 rounded-full bg-current" />{label}
    </span>
  );
}

export function DemoNotice({ children = 'This page shows sample content for layout review. Real information will replace it before launch.' }: { children?: ReactNode }) {
  return (
    <p role="note" className="mb-10 flex flex-wrap items-center gap-3 rounded-(--radius-card) border border-amber-500/30 bg-amber-500/5 px-5 py-3 text-sm">
      <DemoBadge />{children}
    </p>
  );
}
