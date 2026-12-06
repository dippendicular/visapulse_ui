import { Briefcase, Building2, GraduationCap, Home, Plane, Scale, Users, type LucideIcon } from 'lucide-react';
import type { GoalId } from '@/content/goals';
import { services } from '@/content/services';

const icons: Record<GoalId, LucideIcon> = { study: GraduationCap, work: Briefcase, pr: Home, family: Users, visit: Plane, business: Building2, refusal: Scale };

/** Brand ribbon ticker of programs. Pauses on hover/focus; static with reduced motion. */
export function ProgramsMarquee() {
  const items = [...services, ...services];
  return (
    <div className="relative overflow-hidden bg-gradient-to-r from-[#8f0b21] via-accent to-[#8f0b21] text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.15)]">
      <div className="flex items-center">
        <p className="relative z-10 hidden shrink-0 items-center gap-2 bg-black/25 py-4 pl-8 pr-6 text-[11px] font-semibold uppercase tracking-[0.18em] backdrop-blur md:flex">
          <span className="relative flex size-2"><span className="absolute inset-0 animate-ping rounded-full bg-white/70 motion-reduce:animate-none" /><span className="relative size-2 rounded-full bg-white" /></span>
          Explore pathways
        </p>
        <div className="marquee flex-1 overflow-hidden py-3" aria-label="Programs we handle">
          <ul className="marquee-track flex w-max gap-3">
            {items.map((s, i) => {
              const Icon = icons[s.goal];
              const dup = i >= services.length;
              return (
                <li key={`${s.slug}-${i}`} aria-hidden={dup || undefined}>
                  <a
                    href={`/services/${s.slug}`}
                    tabIndex={dup ? -1 : undefined}
                    className="flex items-center gap-2.5 whitespace-nowrap rounded-full border border-white/20 bg-white/10 py-2 pl-2 pr-5 text-sm font-medium backdrop-blur transition-colors hover:border-white/60 hover:bg-white hover:text-accent"
                  >
                    <span className="grid size-7 place-items-center rounded-full bg-white/15"><Icon size={14} aria-hidden /></span>
                    {s.title}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
