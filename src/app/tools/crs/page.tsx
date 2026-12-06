import type { Metadata } from 'next';
import { registry } from '@/calc';
import { CrsCalculator } from '@/components/calc/CrsCalculator';
import { Methodology } from '@/components/calc/Methodology';
import { CtaBand } from '@/components/CtaBand';
import { PageHero, Section } from '@/components/ui';

export const metadata: Metadata = { title: 'Express Entry CRS calculator', description: 'Estimate your Comprehensive Ranking System score for Express Entry and see how to improve it.' };

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Tools" title="Express Entry CRS calculator" lead="Estimate your Comprehensive Ranking System score for Express Entry and see how to improve it." />
      <Section labelledBy="calculator-title"><h2 id="calculator-title" className="sr-only">Calculator</h2><CrsCalculator /></Section>
      <Section labelledBy="methodology-title"><h2 id="methodology-title" className="mb-6 text-3xl">Methodology</h2><Methodology rules={registry.getRuleSet('ca-crs')} /></Section>
      <CtaBand title="Want a professional assessment?" />
    </>
  );
}
