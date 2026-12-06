import type { ReactNode } from 'react';
import { Callout, PageHero, Section } from '@/components/ui';
import { Prose } from './Prose';

/** Legal page shell. Drafts must be reviewed by the client's legal adviser before launch. */
export function LegalPage({ title, lead, updated, children }: { title: string; lead?: string; updated?: string; children: ReactNode }) {
  return (
    <>
      <PageHero eyebrow="Legal" title={title} lead={lead} />
      <Section labelledBy="content-title">
        <h2 id="content-title" className="sr-only">{title}</h2>
        {updated ? <p className="mb-8 text-sm text-muted">Last updated: {updated}</p> : <div className="mb-10"><Callout tone="warning">This page is a draft and is being reviewed.</Callout></div>}
        <Prose>{children}</Prose>
      </Section>
    </>
  );
}
