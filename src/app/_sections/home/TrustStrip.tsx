import { BadgeCheck, LayoutDashboard, LineChart, Receipt, type LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { Container } from '@/components/ui';
import { compliance } from '@/content/site';

const pending = (v: string) => v.startsWith('TODO_CLIENT');

interface Item { Icon: LucideIcon; title: string; body: ReactNode; color: string }

export function TrustStrip() {
  const items: Item[] = [
    {
      Icon: BadgeCheck, color: '#c8102e', title: 'CICC licensed',
      body: <>{pending(compliance.licenceNumber) ? 'Licence number coming soon' : <>Licence <strong className="text-fg">{compliance.licenceNumber}</strong></>} · <a href={compliance.regulatorRegisterUrl} target="_blank" rel="noopener noreferrer" className="font-medium text-accent-2 underline-offset-4 hover:underline">Verify ↗</a></>,
    },
    { Icon: Receipt, color: '#e08a1e', title: 'Fixed fees', body: 'Written quote before you pay. No hidden charges.' },
    { Icon: LineChart, color: '#3b63d6', title: 'Official data', body: 'Every figure shows its source and date.' },
    { Icon: LayoutDashboard, color: '#16a06a', title: 'Client portal', body: 'Track your case and documents online.' },
  ];
  return (
    <section id="credentials" data-nav-section="" data-nav-label="Credentials" aria-label="Credentials" className="relative bg-surface py-14">
      <Container wide>
        <ul data-reveal-group className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(({ Icon, title, body, color }, i) => (
            <li key={title} style={{ ['--c' as string]: color }} className="group relative rounded-[20px] bg-[linear-gradient(135deg,color-mix(in_oklab,var(--c)_55%,transparent),transparent_45%,color-mix(in_oklab,var(--c)_25%,transparent))] p-px transition-transform duration-300 hover:-translate-y-1">
              <div data-spotlight className="relative h-full overflow-hidden rounded-[19px] bg-card p-6">
                <div aria-hidden className="absolute -right-10 -top-10 size-32 rounded-full bg-[color-mix(in_oklab,var(--c)_18%,transparent)] blur-2xl transition-opacity group-hover:opacity-150" />
                <span aria-hidden className="absolute right-5 top-4 font-display text-4xl font-bold text-[color-mix(in_oklab,var(--c)_14%,transparent)]">0{i + 1}</span>
                <span className="relative grid size-14 place-items-center rounded-2xl text-white shadow-[0_12px_28px_-10px_var(--c)]" style={{ background: `linear-gradient(135deg, ${color}, color-mix(in oklab, ${color} 60%, black))` }}>
                  <Icon size={24} strokeWidth={1.75} aria-hidden />
                </span>
                <p className="relative mt-5 font-display text-lg font-semibold">{title}</p>
                <p className="relative mt-1.5 text-sm leading-relaxed text-muted">{body}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
