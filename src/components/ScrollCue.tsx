'use client';
import { useEffect, useState } from 'react';

const COOKIE = 'vp_scrolled';

/**
 * "Scroll" cue at the bottom centre of the hero. Disappears on the visitor's first scroll and
 * never shows again (cookie, 1 year). Hidden until mounted so returning visitors never see a flash.
 */
export function ScrollCue({ target = 'credentials' }: { target?: string }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (document.cookie.split('; ').some((c) => c.startsWith(`${COOKIE}=`))) return;
    setVisible(true);
    const onScroll = () => {
      if (window.scrollY < 40) return;
      document.cookie = `${COOKIE}=1; max-age=${60 * 60 * 24 * 365}; path=/; samesite=lax`;
      setVisible(false);
      window.removeEventListener('scroll', onScroll);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <a
      href={`#${target}`}
      aria-label="Scroll to content"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      className={`absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3 text-xs uppercase tracking-[0.3em] text-white/75 transition-opacity duration-500 ${visible ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
    >
      <span className="flex h-10 w-6 justify-center rounded-full border border-white/50 pt-2">
        <span className="scroll-cue-dot block size-1.5 rounded-full bg-accent" />
      </span>
      Scroll
    </a>
  );
}
