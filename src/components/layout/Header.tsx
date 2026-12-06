'use client';
import { ChevronDown, Menu, X } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { cn } from '@/components/ui';
import { mainNav, type NavGroup, type NavLink } from '@/content/nav';
import { Logo } from './Logo';

const isGroup = (i: NavGroup | NavLink): i is NavGroup => 'columns' in i;

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const overDarkHero = !scrolled;

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  useEffect(() => { setOpen(null); setMobile(false); }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(null); setMobile(false); } };
    const onClick = (e: MouseEvent) => { if (!navRef.current?.contains(e.target as Node)) setOpen(null); };
    document.addEventListener('keydown', onKey);
    document.addEventListener('click', onClick);
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('click', onClick); };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobile ? 'hidden' : '';
  }, [mobile]);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-40 transition-[background-color,padding,box-shadow] duration-300',
        overDarkHero && !open ? 'bg-transparent py-6 text-paper' : 'bg-paper/95 py-3 text-ink shadow-sm backdrop-blur',
      )}
    >
      <div className="mx-auto flex max-w-(--container-wide) items-center justify-between gap-6 px-5 md:px-8">
        <Logo />
        <nav ref={navRef} aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {mainNav.map((item) =>
              isGroup(item) ? (
                <li key={item.label} className="relative">
                  <button
                    type="button"
                    aria-expanded={open === item.label}
                    aria-controls={`mega-${item.label}`}
                    onClick={() => setOpen(open === item.label ? null : item.label)}
                    className="flex min-h-11 items-center gap-1 rounded-full px-4 text-sm hover:bg-current/10"
                  >
                    {item.label}
                    <ChevronDown size={16} aria-hidden className={cn('transition-transform', open === item.label && 'rotate-180')} />
                  </button>
                  <div
                    id={`mega-${item.label}`}
                    hidden={open !== item.label}
                    className="absolute left-1/2 top-full mt-3 w-max max-w-[min(90vw,960px)] -translate-x-1/2 rounded-(--radius-panel) border border-line bg-paper p-8 text-ink shadow-2xl"
                  >
                    <div className="grid grid-flow-col gap-10">
                      {item.columns.map((col) => (
                        <div key={col.heading} className="min-w-40">
                          <p className="text-xs uppercase tracking-[0.15em] text-muted">{col.heading}</p>
                          <ul className="mt-3 space-y-2">
                            {col.links.map((l) => (
                              <li key={l.href}><a href={l.href} className="text-sm hover:text-accent">{l.label}</a></li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </li>
              ) : (
                <li key={item.href}>
                  <a href={item.href} aria-current={pathname.startsWith(item.href) ? 'page' : undefined} className="flex min-h-11 items-center rounded-full px-4 text-sm hover:bg-current/10 aria-[current=page]:underline">
                    {item.label}
                  </a>
                </li>
              ),
            )}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <a href="/book" className="hidden min-h-11 items-center rounded-full bg-accent px-5 text-sm font-medium text-white hover:brightness-110 sm:inline-flex">
            Book consultation
          </a>
          <button type="button" className="grid size-11 place-items-center lg:hidden" aria-label="Open menu" aria-expanded={mobile} aria-controls="mobile-nav" onClick={() => setMobile(true)}>
            <Menu aria-hidden />
          </button>
        </div>
      </div>

      {mobile ? (
        <div id="mobile-nav" role="dialog" aria-modal="true" aria-label="Menu" className="fixed inset-0 z-50 overflow-y-auto bg-ink p-6 text-paper">
          <div className="flex items-center justify-between">
            <Logo />
            <button type="button" className="grid size-11 place-items-center" aria-label="Close menu" onClick={() => setMobile(false)} autoFocus>
              <X aria-hidden />
            </button>
          </div>
          <nav aria-label="Mobile" className="mt-10">
            <ul className="space-y-6">
              {mainNav.map((item) =>
                isGroup(item) ? (
                  <li key={item.label}>
                    <details>
                      <summary className="cursor-pointer list-none font-display text-3xl">{item.label}</summary>
                      <div className="mt-4 space-y-5 pl-2">
                        {item.columns.map((col) => (
                          <div key={col.heading}>
                            <p className="text-xs uppercase tracking-[0.15em] text-white/60">{col.heading}</p>
                            <ul className="mt-2 space-y-2">
                              {col.links.map((l) => <li key={l.href}><a href={l.href} className="text-lg">{l.label}</a></li>)}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </details>
                  </li>
                ) : (
                  <li key={item.href}><a href={item.href} className="font-display text-3xl">{item.label}</a></li>
                ),
              )}
              <li><a href="/contact" className="font-display text-3xl">Contact</a></li>
            </ul>
          </nav>
          <a href="/book" className="mt-10 inline-flex min-h-12 items-center rounded-full bg-accent px-6 font-medium text-white">Book consultation</a>
        </div>
      ) : null}
    </header>
  );
}
