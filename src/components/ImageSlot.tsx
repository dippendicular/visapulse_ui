import { ImageIcon } from 'lucide-react';
import { cn } from '@/components/ui';

export type Tone = 'red' | 'navy' | 'amber' | 'green' | 'sky' | 'stone';
const tones: Record<Tone, string> = {
  red: 'from-[#c8102e]/85 to-[#5c0715]', navy: 'from-[#1b3266] to-[#0b1430]', amber: 'from-[#e8a048] to-[#8a4b12]',
  green: 'from-[#2f7a55] to-[#0f2e21]', sky: 'from-[#5aa0d6] to-[#1b3f66]', stone: 'from-[#8a7d70] to-[#2e2621]',
};

/** Image area: shows the photo when `src` is set, otherwise a styled placeholder ready for one. */
export function ImageSlot({ src, alt, tone = 'stone', className, label }: { src?: string; alt: string; tone?: Tone; className?: string; label?: string }) {
  if (src) return <img src={src} alt={alt} loading="lazy" className={cn('size-full object-cover transition-transform duration-700 group-hover:scale-105', className)} />;
  return (
    <div role="img" aria-label={`${alt} (photo coming soon)`} className={cn('relative grid size-full place-items-center bg-gradient-to-br text-white', tones[tone], className)}>
      <div aria-hidden className="hero-grid absolute inset-0 opacity-40" />
      <span className="relative flex flex-col items-center gap-1 text-xs text-white/75"><ImageIcon aria-hidden className="size-7 opacity-80" />{label ?? 'Add photo'}</span>
    </div>
  );
}
