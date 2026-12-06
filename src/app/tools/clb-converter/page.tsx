import type { Metadata } from 'next';
import { registry } from '@/calc';
import { ClbConverter } from '@/components/calc/ClbConverter';
import { Methodology } from '@/components/calc/Methodology';
import { CtaBand } from '@/components/CtaBand';
import { PageHero, Section } from '@/components/ui';

export const metadata: Metadata = { title: 'Language score to CLB converter', description: 'Convert IELTS General Training and CELPIP scores to Canadian Language Benchmark levels.' };

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Tools" title="Language score to CLB converter" lead="Convert IELTS General Training and CELPIP scores to Canadian Language Benchmark levels." />
      <Section labelledBy="calculator-title"><h2 id="calculator-title" className="sr-only">Calculator</h2><ClbConverter /></Section>
      <Section labelledBy="methodology-title"><h2 id="methodology-title" className="mb-6 text-3xl">Methodology</h2><Methodology rules={registry.getRuleSet('lang-convert')} /></Section>
      <CtaBand title="Want a professional assessment?" />
    </>
  );
}
