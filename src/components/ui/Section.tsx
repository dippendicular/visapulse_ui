import type { ReactNode } from 'react';
import { cn } from './cn';
import { Container } from './Container';

/**
 * Page section. Its id (and URL hash) comes from `id`, or from `labelledBy` minus "-title"
 * (labelledBy="faq-title" → #faq). Sections with an id appear in the left section switcher;
 * `navLabel` overrides the label, which otherwise comes from the eyebrow or heading.
 */
export function Section({ children, tone = 'light', id, labelledBy, navLabel, wide, className }: {
  children: ReactNode; tone?: 'light' | 'dark'; id?: string; labelledBy?: string; navLabel?: string; wide?: boolean; className?: string;
}) {
  const sectionId = id ?? (labelledBy?.endsWith('-title') ? labelledBy.slice(0, -'-title'.length) : undefined);
  return (
    <section
      id={sectionId}
      aria-labelledby={labelledBy}
      data-nav-section={sectionId ? '' : undefined}
      data-nav-label={navLabel}
      className={cn('py-(--section-py)', tone === 'dark' ? 'bg-band text-band-fg' : 'bg-surface text-fg', className)}
    >
      <Container wide={wide}>{children}</Container>
    </section>
  );
}
