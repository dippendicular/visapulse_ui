'use client';
import { ArrowUpRight, Briefcase, Building2, GraduationCap, Home, Plane, Scale, Users } from 'lucide-react';
import { useRef } from 'react';
import { ImageSlot } from '@/components/ImageSlot';
import { Carousel } from '@/components/ui/Carousel';
import { Section, SectionHeading } from '@/components/ui';
import { goals, type GoalId } from '@/content/goals';
import { goalImages } from '@/content/images';
import { servicesByGoal } from '@/content/services';
import { useTilt } from '@/motion';

const icons: Record<GoalId, typeof Plane> = { study: GraduationCap, work: Briefcase, pr: Home, family: Users, visit: Plane, business: Building2, refusal: Scale };

function GoalCard({ id, label, description }: (typeof goals)[number]) {
  const ref = useRef<HTMLAnchorElement>(null);
  useTilt(ref, { max: 5, glare: true });
  const Icon = icons[id];
  const routes = servicesByGoal(id).length;
  const img = goalImages[id];
  return (
    <a ref={ref} href={`/services#${id}`} className="group flex h-full flex-col overflow-hidden rounded-(--radius-panel) border border-line bg-card transition-shadow hover:shadow-[0_24px_60px_-24px_rgb(80_40_10/0.35)]">
      <div className="relative aspect-[4/3] overflow-hidden">
        <ImageSlot src={img.src} alt={label} tone={img.tone} />
        <span className="absolute left-4 top-4 grid size-11 place-items-center rounded-xl bg-white/90 text-accent shadow-lg backdrop-blur"><Icon size={20} aria-hidden /></span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl">{label}</h3>
        <p className="mt-2 flex-1 text-sm text-muted">{description}</p>
        <p className="mt-6 flex items-center justify-between text-sm font-medium">
          <span>{routes} {routes === 1 ? 'route' : 'routes'}</span>
          <ArrowUpRight size={18} aria-hidden className="text-accent transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </p>
      </div>
    </a>
  );
}

export function GoalSelector() {
  return (
    <Section labelledBy="goals-title">
      <SectionHeading id="goals-title" eyebrow="Start with your goal" title="What do you want to do?" />
      <Carousel label="Goals">{goals.map((g) => <GoalCard key={g.id} {...g} />)}</Carousel>
    </Section>
  );
}
