'use client';
import { ArrowUpRight, Briefcase, Building2, GraduationCap, Home, Plane, Scale, Users } from 'lucide-react';
import { useRef } from 'react';
import { Section, SectionHeading } from '@/components/ui';
import { goals, type GoalId } from '@/content/goals';
import { servicesByGoal } from '@/content/services';
import { useReveal, useTilt } from '@/motion';

const icons: Record<GoalId, typeof Plane> = { study: GraduationCap, work: Briefcase, pr: Home, family: Users, visit: Plane, business: Building2, refusal: Scale };

function GoalCard({ id, label, description }: (typeof goals)[number]) {
  const ref = useRef<HTMLAnchorElement>(null);
  useTilt(ref, { max: 6, glare: true });
  const Icon = icons[id];
  const routes = servicesByGoal(id).length;
  return (
    <a ref={ref} href={`/services#${id}`} className="group flex h-full flex-col rounded-(--radius-card) border border-line bg-white p-6 transition-shadow hover:shadow-xl">
      <Icon className="text-accent" aria-hidden />
      <h3 className="mt-6 font-sans text-xl font-medium">{label}</h3>
      <p className="mt-2 flex-1 text-sm text-muted">{description}</p>
      <p className="mt-6 flex items-center justify-between text-sm">
        <span>{routes} {routes === 1 ? 'route' : 'routes'}</span>
        <ArrowUpRight size={18} aria-hidden className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </p>
    </a>
  );
}

export function GoalSelector() {
  const grid = useRef<HTMLDivElement>(null);
  useReveal(grid, { stagger: 0.12, distance: 24 });
  return (
    <Section labelledBy="goals-title">
      <SectionHeading id="goals-title" eyebrow="Start with your goal" title="What do you want to do?" />
      <div ref={grid} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {goals.map((g) => <GoalCard key={g.id} {...g} />)}
      </div>
    </Section>
  );
}
