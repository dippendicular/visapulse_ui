import type { Metadata } from 'next';
import { BarChart } from '@/components/BarChart';
import { CtaBand } from '@/components/CtaBand';
import { DemoNotice } from '@/components/DemoBadge';
import { Card, PageHero, Section, SectionHeading } from '@/components/ui';
import { filesByProgram, filesByYear, kpis } from '@/content/demo/analytics';

export const metadata: Metadata = { title: 'Outcomes & analytics', description: 'How many files we handle, by program and year.' };

export default function AnalyticsPage() {
  return (
    <>
      <PageHero eyebrow="Success stories" title="Outcomes & analytics" lead="A transparent look at the work we do. Figures will be audited and dated before publication." />
      <Section labelledBy="kpis-title">
        <DemoNotice>All figures on this page are sample data for layout review.</DemoNotice>
        <h2 id="kpis-title" className="sr-only">Key figures</h2>
        <ul data-reveal-group className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {kpis.map((k) => (
            <li key={k.label}><Card><p className="text-sm text-muted">{k.label}</p><p className="mt-2 font-display text-5xl font-bold tabular-nums">{k.value}</p><p className="mt-2 text-xs text-muted">{k.note}</p></Card></li>
          ))}
        </ul>
      </Section>
      <Section tone="dark" labelledBy="charts-title">
        <SectionHeading id="charts-title" eyebrow="Breakdown" title="Files by program and year" />
        <div className="grid gap-6 lg:grid-cols-2 [&_figure]:text-fg">
          <BarChart title="Files handled by program (illustrative)" data={filesByProgram} />
          <BarChart title="Files handled per year (illustrative)" data={filesByYear} />
        </div>
        <p className="mt-6 text-sm text-band-fg/70">Approval decisions are made solely by government authorities. Past outcomes don’t predict future results.</p>
      </Section>
      <CtaBand />
    </>
  );
}
