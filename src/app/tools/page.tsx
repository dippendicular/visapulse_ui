import type { Metadata } from 'next';
import { CtaBand } from '@/components/CtaBand';
import { Callout, Card, PageHero, Section } from '@/components/ui';
import { calculators } from '@/content/tools';

export const metadata: Metadata = { title: 'Eligibility tools & calculators', description: 'CRS calculator, FSW 67-point grid, language converter, proof of funds, study cost estimator and program finder.' };

export default function ToolsPage() {
  return (
    <>
      <PageHero eyebrow="Tools" title="Check where you stand" lead="Free calculators based on the official rules, each showing the date its rules took effect." />
      <Section labelledBy="calculators-title">
        <h2 id="calculators-title" className="sr-only">Calculators</h2>
        <Callout>Results are estimates only; final eligibility is decided by the government authority. More calculators are on the way.</Callout>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {calculators.map((c) => (
            <li key={c.id}>
              <Card href={c.href}>
                <p className="text-xs uppercase tracking-[0.15em] text-muted">{c.country}</p>
                <h3 className="mt-2 font-sans text-lg font-medium">{c.name}</h3>
                <p className="mt-2 text-sm text-muted">{c.description}</p>
                <p className="mt-4 text-xs font-medium text-accent">{c.href ? 'Open calculator →' : 'Coming soon'}</p>
              </Card>
            </li>
          ))}
        </ul>
      </Section>
      <CtaBand title="Prefer to talk it through?" />
    </>
  );
}
