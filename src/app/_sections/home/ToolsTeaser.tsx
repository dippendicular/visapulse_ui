import { ButtonLink, Section, SectionHeading } from '@/components/ui';
import { calculators } from '@/content/tools';

/** Tools teaser (stands in for MiniCRSWidget + QuizTeaser for now). */
export function ToolsTeaser() {
  return (
    <Section tone="dark" labelledBy="tools-title">
      <SectionHeading id="tools-title" eyebrow="Free tools" title="See where you stand" lead="Estimate your points and compare your options against the official rules." />
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {calculators.slice(0, 6).map((c) => (
          <li key={c.id}>
            <a href={c.href ?? '/tools'} className="block h-full rounded-(--radius-card) border border-white/15 p-6 hover:border-white/50">
              <h3 className="font-sans text-lg font-medium">{c.name}</h3>
              <p className="mt-2 text-sm text-white/70">{c.description}</p>
              <p className="mt-4 text-xs text-white/60">{c.href ? 'Open calculator →' : 'Coming soon'}</p>
            </a>
          </li>
        ))}
      </ul>
      <ButtonLink href="/tools" className="mt-10">Explore all tools</ButtonLink>
    </Section>
  );
}
