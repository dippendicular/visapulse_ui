import { Card, Section, SectionHeading } from '@/components/ui';
import { commitments } from '@/content/commitments';

export function WhyUs() {
  return (
    <Section labelledBy="commitments-title">
      <SectionHeading id="commitments-title" eyebrow="Our commitments" title="What you can hold us to" />
      <ul data-reveal-group className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {commitments.map((c) => (
          <li key={c.title}><Card><h3 className="font-sans text-lg font-medium">{c.title}</h3><p className="mt-2 text-sm text-muted">{c.body}</p></Card></li>
        ))}
      </ul>
    </Section>
  );
}
