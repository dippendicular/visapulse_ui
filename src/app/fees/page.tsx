import { Check, Minus } from 'lucide-react';
import type { Metadata } from 'next';
import { CtaBand } from '@/components/CtaBand';
import { DemoBadge, DemoNotice } from '@/components/DemoBadge';
import { Faqs } from '@/components/Faqs';
import { ButtonLink, Callout, Card, PageHero, Section, SectionHeading } from '@/components/ui';
import { pricingCurrency } from '@/content/site';
import { formatMoney } from '@/lib/format';

const price = (n: number) => formatMoney(n, pricingCurrency);

export const metadata: Metadata = { title: 'Fees', description: 'Fixed, transparent consultation and service fees, government fees, payment methods and refund policy.' };

// TODO_CLIENT: demo fee schedule — replace with the client's real fees (or serve from cms) before launch.
const consultations = [
  { id: 'quick', name: 'Quick call', minutes: 20, price: 25, includes: ['One question answered', 'Next-step recommendation'] },
  { id: 'assessment', name: 'Full assessment', minutes: 60, price: 90, includes: ['Profile review', 'All eligible routes', 'Written summary', 'Fixed-fee quote'], featured: true },
  { id: 'refusal', name: 'Refusal review', minutes: 45, price: 75, includes: ['Refusal letter review', 'GCMS notes guidance', 'Re-application plan'] },
];
const packages = [
  { id: 'consult', name: 'Guided DIY', price: 290, summary: 'You apply; we check everything before you submit.', features: { review: true, checklist: true, forms: false, submit: false, portal: true, followup: false } },
  { id: 'application', name: 'Application', price: 850, summary: 'We prepare and submit your application.', features: { review: true, checklist: true, forms: true, submit: true, portal: true, followup: false }, featured: true },
  { id: 'full', name: 'Full representation', price: 1500, summary: 'End-to-end representation until a decision.', features: { review: true, checklist: true, forms: true, submit: true, portal: true, followup: true } },
];
const featureRows: { key: keyof (typeof packages)[number]['features']; label: string }[] = [
  { key: 'review', label: 'Document review by a licensed consultant' },
  { key: 'checklist', label: 'Personalised document checklist' },
  { key: 'forms', label: 'Forms prepared for you' },
  { key: 'submit', label: 'Submission on your behalf' },
  { key: 'portal', label: 'Client portal access' },
  { key: 'followup', label: 'Officer requests & follow-up until decision' },
];

const feeFaqs = [
  { q: 'Are government fees included?', a: 'No. Government fees are paid to the government and listed separately with their official source.' },
  { q: 'Can I pay in instalments?', a: 'For application and full-representation packages, instalments can be agreed in your written quote.' },
  { q: 'What if my application is refused?', a: 'Our written refund policy explains exactly what is refundable. You receive it before you pay.' },
];

export default function FeesPage() {
  return (
    <>
      <PageHero eyebrow="Fees" title="Fixed fees, in writing, before you pay" lead="No hidden charges. Government fees are always shown separately with their official source.">
        <ButtonLink href="#consultations">Consultations</ButtonLink>
        <ButtonLink href="#packages" variant="secondary">Service packages</ButtonLink>
      </PageHero>

      <Section labelledBy="consultations-title">
        <DemoNotice>Prices below are sample figures for layout review. Final fees will be confirmed by Visa Pulse.</DemoNotice>
        <SectionHeading id="consultations-title" eyebrow="Start here" title="Consultations" lead="Book a session with a licensed consultant. The assessment fee is credited if you go ahead with a package." />
        <ul data-reveal-group className="grid gap-5 md:grid-cols-3">
          {consultations.map((c) => (
            <li key={c.id}>
              <Card className={c.featured ? 'flex h-full flex-col border-accent/50 ring-1 ring-accent/20' : 'flex h-full flex-col'}>
                <div className="flex items-center justify-between"><h3 className="text-xl">{c.name}</h3>{c.featured ? <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-white">Most booked</span> : null}</div>
                <p className="mt-1 text-sm text-muted">{c.minutes} minutes · online or in person</p>
                <p className="mt-6 font-display text-4xl font-bold">{price(c.price)}</p>
                <ul className="mt-6 flex-1 space-y-2 text-sm">{c.includes.map((i) => <li key={i} className="flex gap-2"><Check size={16} className="mt-0.5 shrink-0 text-accent" aria-hidden />{i}</li>)}</ul>
                <ButtonLink href="/book" variant={c.featured ? 'primary' : 'secondary'} className="mt-8">Book {c.name.toLowerCase()}</ButtonLink>
              </Card>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="dark" labelledBy="packages-title">
        <SectionHeading id="packages-title" eyebrow="Service packages" title="Choose how much we handle" />
        <ul data-reveal-group className="grid gap-5 lg:grid-cols-3">
          {packages.map((p) => (
            <li key={p.id} className={`flex flex-col rounded-(--radius-panel) border p-8 ${p.featured ? 'border-accent bg-accent/10' : 'border-band-fg/15'}`}>
              <h3 className="text-2xl">{p.name}</h3>
              <p className="mt-2 text-sm text-band-fg/70">{p.summary}</p>
              <p className="mt-8 text-sm text-band-fg/60">From</p>
              <p className="font-display text-5xl font-bold">{price(p.price)}</p>
              <p className="mt-1 text-xs text-band-fg/60">per application · plus government fees</p>
              <ButtonLink href="/book" variant={p.featured ? 'primary' : 'secondary'} className="mt-8">Get a quote</ButtonLink>
            </li>
          ))}
        </ul>
      </Section>

      <Section labelledBy="compare-title">
        <SectionHeading id="compare-title" eyebrow="Compare" title="What each package includes" />
        <div className="overflow-x-auto rounded-(--radius-card) border border-line bg-card">
          <table className="w-full min-w-[640px] text-sm">
            <thead><tr className="border-b border-line"><th scope="col" className="p-4 text-left font-medium text-muted">Included</th>{packages.map((p) => <th key={p.id} scope="col" className="p-4 text-center font-semibold">{p.name}</th>)}</tr></thead>
            <tbody>
              {featureRows.map((r) => (
                <tr key={r.key} className="border-b border-line last:border-0">
                  <th scope="row" className="p-4 text-left font-normal">{r.label}</th>
                  {packages.map((p) => <td key={p.id} className="p-4 text-center">{p.features[r.key] ? <Check className="mx-auto text-accent" size={18} aria-label="Included" /> : <Minus className="mx-auto text-muted" size={18} aria-label="Not included" />}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section tone="dark" labelledBy="government-fees-title">
        <SectionHeading id="government-fees-title" eyebrow="Paid to the government" title="Government fees" lead="These are set by IRCC, change from time to time, and are paid directly to the government." />
        <Callout>Current government fees are listed on IRCC’s official fee page: <a href="https://ircc.canada.ca/english/information/fees/fees.asp" target="_blank" rel="noopener noreferrer" className="underline">IRCC — Fee list ↗</a>. We confirm the exact amounts in your quote.</Callout>
      </Section>

      <Section labelledBy="payment-methods-title">
        <SectionHeading id="payment-methods-title" eyebrow="Pay your way" title="Payment methods" />
        {/* SPEC-QUESTION: confirm which providers are live at launch. */}
        <ul data-reveal-group className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[['International cards', 'Visa, Mastercard, Amex via Stripe'], ['Bank transfer', 'Details on your invoice'], ['Local cards (Bangladesh)', 'Via SSLCommerz'], ['Mobile wallets (Bangladesh)', 'bKash, Nagad']].map(([m, d]) => (
            <li key={m}><Card><p className="font-semibold">{m}</p><p className="mt-1 text-sm text-muted">{d}</p></Card></li>
          ))}
        </ul>
      </Section>

      <Section tone="dark" labelledBy="refund-policy-title">
        <SectionHeading id="refund-policy-title" eyebrow="Fair terms" title="Refund policy" />
        <div className="flex items-center gap-3"><DemoBadge label="Draft" /><p className="text-band-fg/80">Our full refund policy is provided in writing with every quote, before you pay.</p></div>
      </Section>

      <Faqs faqs={feeFaqs} id="fees-faq" />
      <CtaBand />
    </>
  );
}
