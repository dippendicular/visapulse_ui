import type { Metadata } from 'next';
import { registry } from '@/calc';
import { Fsw67Calculator } from '@/components/calc/Fsw67Calculator';
import { Methodology } from '@/components/calc/Methodology';
import { CtaBand } from '@/components/CtaBand';
import { PageHero, Section } from '@/components/ui';

export const metadata: Metadata = { title: 'FSW 67-point calculator', description: 'Check whether you meet the Federal Skilled Worker 67-point selection grid.' };

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Tools" title="FSW 67-point calculator" lead="Check whether you meet the Federal Skilled Worker 67-point selection grid." />
      <Section labelledBy="calculator-title"><h2 id="calculator-title" className="sr-only">Calculator</h2><Fsw67Calculator /></Section>
      <Section labelledBy="methodology-title"><h2 id="methodology-title" className="mb-6 text-3xl">Methodology</h2><Methodology rules={registry.getRuleSet('ca-fsw67')} /></Section>
      <CtaBand title="Want a professional assessment?" />
    </>
  );
}
