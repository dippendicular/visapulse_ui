import type { Metadata } from 'next';
import { CtaBand } from '@/components/CtaBand';
import { Faqs } from '@/components/Faqs';
import { ButtonLink, Callout, Card, PageHero, Section, SectionHeading } from '@/components/ui';
import { getFees } from '@/lib/data';
import { formatBdt } from '@/lib/format';
import { FeePackages } from '../_sections/home/DataSections';

export const metadata: Metadata = { title: 'Fees', description: 'Fixed, transparent consultation and application fees, payment methods and refund policy.' };
export const revalidate = 3600;

const feeFaqs = [
  { q: 'Are government fees included?', a: 'No. Government fees are paid to the government and are listed separately with their official source.' },
  { q: 'Can I pay in instalments?', a: 'Instalment options depend on the package. We confirm them in writing in your quote.' },
  { q: 'What if my application is refused?', a: 'Our written refund policy explains exactly what is refundable. You receive it before you pay.' },
];

export default async function FeesPage() {
  const data = await getFees();
  return (
    <>
      <PageHero eyebrow="Fees" title="Fixed fees, in writing, before you pay" lead="No hidden charges. Government fees are always shown separately with their official source." />

      {data?.consultations.length ? (
        <Section labelledBy="consults">
          <SectionHeading id="consults" title="Consultations" />
          <ul className="grid gap-5 md:grid-cols-3">
            {data.consultations.map((c) => (
              <li key={c.id}>
                <Card>
                  <h3 className="font-sans text-xl font-medium">{c.name}</h3>
                  <p className="mt-1 text-sm text-muted">{c.durationMin} minutes</p>
                  <p className="mt-4 text-3xl">{formatBdt(c.priceBdt)}</p>
                  <ul className="mt-4 space-y-1 text-sm">{c.includes.map((i) => <li key={i}>✓ {i}</li>)}</ul>
                  <ButtonLink href="/book" className="mt-6">Book</ButtonLink>
                </Card>
              </li>
            ))}
          </ul>
        </Section>
      ) : (
        <Section labelledBy="consults">
          <SectionHeading id="consults" title="Consultations" />
          <Callout>Our current fee schedule is being finalised. <a href="/contact" className="underline">Contact us</a> for a written quote.</Callout>
        </Section>
      )}

      <FeePackages />

      <Section tone="dark" labelledBy="pay">
        <SectionHeading id="pay" title="Payment methods" />
        {/* SPEC-QUESTION: confirm which providers are live at launch. */}
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {['bKash', 'Nagad', 'Cards (via SSLCommerz)', 'International cards (via Stripe)'].map((m) => (
            <li key={m} className="rounded-(--radius-card) border border-white/15 p-5">{m}</li>
          ))}
        </ul>
      </Section>

      <Section labelledBy="refund">
        <SectionHeading id="refund" title="Refund policy" />
        {/* TODO_CLIENT: refund policy text or link. */}
        <Callout>Our full refund policy is provided in writing with every quote, before you pay.</Callout>
      </Section>

      <Faqs faqs={feeFaqs} id="fees-faq" />
      <CtaBand />
    </>
  );
}
