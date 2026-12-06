import { CheckSquare } from 'lucide-react';
import type { Metadata } from 'next';
import { CtaBand } from '@/components/CtaBand';
import { DemoNotice } from '@/components/DemoBadge';
import { PageHero, Section } from '@/components/ui';
import { checklists } from '@/content/demo/checklists';

export const metadata: Metadata = { title: 'Document checklists', description: 'What to prepare for study permits, visitor visas, Express Entry and spouse sponsorship.' };

export default function ChecklistsPage() {
  return (
    <>
      <PageHero eyebrow="Resources" title="Document checklists" lead="A starting point for what to gather. Your consultant tailors the final list to your case." />
      <Section labelledBy="lists-title">
        <DemoNotice>These checklists are drafts pending review by our licensed consultant.</DemoNotice>
        <h2 id="lists-title" className="sr-only">Checklists</h2>
        <div data-reveal-group className="grid gap-6 md:grid-cols-2">
          {checklists.map((c) => (
            <section key={c.id} id={c.id} aria-labelledby={`${c.id}-h`} className="rounded-(--radius-panel) border border-line bg-card p-8">
              <h3 id={`${c.id}-h`} className="text-2xl">{c.title}</h3>
              <ul className="mt-6 space-y-3">{c.items.map((i) => <li key={i} className="flex gap-3"><CheckSquare size={18} className="mt-1 shrink-0 text-accent" aria-hidden />{i}</li>)}</ul>
            </section>
          ))}
        </div>
      </Section>
      <CtaBand title="Want a checklist made for your case?" />
    </>
  );
}
