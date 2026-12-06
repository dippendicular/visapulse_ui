import { Accordion, Section, SectionHeading } from '@/components/ui';
import type { Faq } from '@/content/faqs';
import { JsonLd, faqSchema } from './JsonLd';

export function Faqs({ faqs, title = 'Frequently asked questions', id = 'faq' }: { faqs: Faq[]; title?: string; id?: string }) {
  return (
    <Section labelledBy={`${id}-title`} navLabel="FAQ">
      <SectionHeading id={`${id}-title`} eyebrow="FAQ" title={title} />
      <Accordion items={faqs.map((f, i) => ({ id: String(i), title: f.q, body: <p>{f.a}</p> }))} />
      <JsonLd data={faqSchema(faqs)} />
    </Section>
  );
}
