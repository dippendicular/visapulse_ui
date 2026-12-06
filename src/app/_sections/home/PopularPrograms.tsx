import { ArrowUpRight } from 'lucide-react';
import { ImageSlot } from '@/components/ImageSlot';
import { Carousel } from '@/components/ui/Carousel';
import { Section, SectionHeading } from '@/components/ui';
import { programImages } from '@/content/images';
import { services } from '@/content/services';

export function PopularPrograms() {
  return (
    <Section tone="dark" labelledBy="programs-title">
      <SectionHeading id="programs-title" eyebrow="Programs" title="Popular programs" lead="Start with the route that fits your situation." />
      <Carousel label="Popular programs">
        {services.slice(0, 8).map((s) => {
          const img = programImages[s.slug];
          return (
            <a key={s.slug} href={`/services/${s.slug}`} data-spotlight className="group flex h-full flex-col overflow-hidden rounded-(--radius-panel) border border-band-fg/15 bg-band-fg/[0.03] transition-colors hover:border-band-fg/40">
              <div className="aspect-[16/10] overflow-hidden"><ImageSlot src={img?.src} alt={s.title} tone={img?.tone} /></div>
              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Canada</p>
                <h3 className="mt-2 text-2xl">{s.title}</h3>
                <p className="mt-3 flex-1 text-sm text-band-fg/70">{s.whoFor[0]}</p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold">Learn more <ArrowUpRight size={16} aria-hidden className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></span>
              </div>
            </a>
          );
        })}
      </Carousel>
    </Section>
  );
}
