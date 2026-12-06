import { Carousel } from '@/components/ui/Carousel';
import { Section, SectionHeading } from '@/components/ui';
import { services } from '@/content/services';

export function PopularPrograms() {
  return (
    <Section tone="dark" labelledBy="programs-title">
      <SectionHeading id="programs-title" eyebrow="Canada" title="Popular programs" lead="Start with the route that fits your situation." />
      <Carousel label="Popular programs">
        {services.slice(0, 8).map((s) => (
          <a key={s.slug} href={`/services/${s.slug}`} className="flex h-full flex-col rounded-(--radius-card) border border-white/15 p-6 hover:border-white/50">
            <p className="text-xs uppercase tracking-[0.15em] text-white/60">Canada</p>
            <h3 className="mt-3 text-2xl">{s.title}</h3>
            <p className="mt-3 flex-1 text-sm text-white/75">{s.whoFor[0]}</p>
            <span className="mt-6 text-sm underline underline-offset-4">Learn more</span>
          </a>
        ))}
      </Carousel>
    </Section>
  );
}
