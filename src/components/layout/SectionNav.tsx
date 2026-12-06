'use client';
import { usePathname } from 'next/navigation';
import { useEffect, useState, type MouseEvent } from 'react';
import {
  AlertTriangle, BadgeCheck, BookA, BookOpen, Briefcase, Calculator, CalendarDays, Circle, Columns3, CreditCard,
  FileText, FlaskConical, Globe2, Footprints, GraduationCap, HelpCircle, Landmark, Layers, Link2, ListChecks, Mail, MapPin,
  Phone, Receipt, Rocket, RotateCcw, Route, ShieldCheck, Target, Timer, TrendingUp, UserRound, UsersRound, Wallet, type LucideIcon,
} from 'lucide-react';
import { cn } from '@/components/ui';

/** Icon per section id; unknown ids get a dot. */
const ICONS: Record<string, LucideIcon> = {
  credentials: BadgeCheck, goals: Target, tools: Calculator, 'explore-world': Globe2, compare: Columns3, programs: Layers, process: Route,
  'cost-of-living': Wallet, 'processing-times': Timer, draws: TrendingUp, universities: GraduationCap,
  'in-demand-jobs': Briefcase, fees: Receipt, commitments: ShieldCheck, team: UsersRound, resources: BookOpen,
  faq: HelpCircle, 'service-faq': HelpCircle, 'fees-faq': HelpCircle, 'get-started': Rocket,
  'who-its-for': UserRound, eligibility: ListChecks, steps: Footprints, documents: FileText, 'government-fees': Landmark,
  'refusal-reasons': AlertTriangle, 'related-programs': Link2, enquire: Mail, enquiry: Mail, consultations: CalendarDays,
  'payment-methods': CreditCard, 'refund-policy': RotateCcw, licence: BadgeCheck, office: MapPin, 'contact-options': Phone,
  calculator: Calculator, methodology: FlaskConical, terms: BookA, calculators: Calculator,
};
import { useLenis, useReducedMotion } from '@/motion';

interface Item { id: string; label: string }

const HEADER_OFFSET = 96;

function labelFor(el: HTMLElement): string {
  const explicit = el.dataset.navLabel;
  if (explicit) return explicit;
  const eyebrow = el.querySelector<HTMLElement>('[data-eyebrow]')?.textContent?.trim();
  if (eyebrow) return eyebrow;
  const headingId = el.getAttribute('aria-labelledby');
  const heading = (headingId && document.getElementById(headingId)) || el.querySelector('h1, h2');
  const text = heading?.textContent?.trim() ?? el.id;
  return text.length > 28 ? `${text.slice(0, 26)}…` : text;
}

/**
 * Left-side section switcher (desktop). Lists every [data-nav-section] on the page, highlights
 * the one in view, mirrors it into the URL hash, and restores that position on refresh.
 */
export function SectionNav() {
  const pathname = usePathname();
  const lenis = useLenis();
  const reduced = useReducedMotion();
  const [items, setItems] = useState<Item[]>([]);
  const [active, setActive] = useState<string | null>(null);
  const [pastHero, setPastHero] = useState(false);

  // Collect sections after render (data sections may stream in) and on route change.
  useEffect(() => {
    const collect = () => {
      const els = Array.from(document.querySelectorAll<HTMLElement>('main [data-nav-section][id]'));
      setItems(els.map((el) => ({ id: el.id, label: labelFor(el) })));
    };
    collect();
    const mo = new MutationObserver(collect);
    const main = document.getElementById('main');
    if (main) mo.observe(main, { childList: true, subtree: true });
    return () => mo.disconnect();
  }, [pathname]);

  // Show the rail only once the first section (hero) has left the viewport.
  useEffect(() => {
    const first = items[0] && document.getElementById(items[0].id);
    if (!first) return;
    const io = new IntersectionObserver(([e]) => setPastHero(!e!.isIntersecting), { rootMargin: '-80px 0px 0px 0px' });
    io.observe(first);
    return () => io.disconnect();
  }, [items]);

  // Highlight the section crossing the middle of the viewport; mirror into the hash.
  useEffect(() => {
    if (!items.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((e) => e.isIntersecting);
        if (!hit) return;
        const id = hit.target.id;
        setActive(id);
        const first = items[0]?.id;
        const url = id === first ? location.pathname + location.search : `#${id}`;
        if (url !== location.hash && !(id === first && !location.hash)) history.replaceState(null, '', url);
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    items.forEach((it) => { const el = document.getElementById(it.id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [items]);

  // On load/refresh: land on the hash once layout (fonts, pinned sections) has settled.
  useEffect(() => {
    const id = decodeURIComponent(location.hash.slice(1));
    if (!id) return;
    const go = () => {
      const el = document.getElementById(id);
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
      window.scrollTo({ top, behavior: 'auto' });
      lenis?.scrollTo(top, { immediate: true });
    };
    const t = window.setTimeout(go, 350);
    void document.fonts?.ready.then(() => window.setTimeout(go, 50));
    return () => window.clearTimeout(t);
  }, [pathname, lenis]);

  function jump(e: MouseEvent<HTMLAnchorElement>, id: string) {
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    if (lenis && !reduced) lenis.scrollTo(el, { offset: -HEADER_OFFSET });
    else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET, behavior: reduced ? 'auto' : 'smooth' });
    history.replaceState(null, '', `#${id}`);
    setActive(id);
    el.setAttribute('tabindex', '-1');
    el.focus({ preventScroll: true });
  }

  const list = items.slice(1); // the hero itself isn't listed
  if (list.length < 2) return null;
  return (
    <nav
      aria-label="Sections on this page"
      aria-hidden={!pastHero}
      className={cn(
        'fixed left-5 top-1/2 z-30 hidden -translate-y-1/2 transition-[opacity,transform] duration-500 min-[1440px]:block',
        pastHero ? 'translate-x-0 opacity-100' : 'pointer-events-none -translate-x-4 opacity-0',
      )}
    >
      <ul className="flex flex-col gap-1 rounded-full border border-line bg-card/80 p-1.5 shadow-[0_10px_40px_-15px_rgb(60_30_10/0.25)] backdrop-blur-xl">
        {list.map((it) => {
          const isActive = it.id === active;
          const Icon = ICONS[it.id] ?? Circle;
          return (
            <li key={it.id}>
              <a
                href={`#${it.id}`}
                tabIndex={pastHero ? 0 : -1}
                onClick={(e) => jump(e, it.id)}
                aria-label={it.label}
                title={it.label}
                aria-current={isActive ? 'location' : undefined}
                className={cn(
                  'grid size-9 place-items-center rounded-full transition-colors duration-300',
                  isActive ? 'bg-accent text-white shadow-[0_6px_16px_-6px_var(--color-accent)]' : 'text-muted hover:bg-band hover:text-fg',
                )}
              >
                <Icon size={16} strokeWidth={1.75} aria-hidden className={Icon === Circle ? 'size-2 fill-current' : undefined} />
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
