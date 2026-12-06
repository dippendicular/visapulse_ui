'use client';
import { Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';
import { THEME_KEY } from './theme-script';

type Theme = 'light' | 'dark';

/** Sun/moon switch. Persists choice; until the user chooses, follows the OS setting. */
export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');
    const mql = matchMedia('(prefers-color-scheme: dark)');
    const onOs = () => {
      if (localStorage.getItem(THEME_KEY)) return;
      const t: Theme = mql.matches ? 'dark' : 'light';
      document.documentElement.dataset.theme = t;
      setTheme(t);
    };
    mql.addEventListener('change', onOs);
    return () => mql.removeEventListener('change', onOs);
  }, []);

  function toggle() {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    const root = document.documentElement;
    root.classList.add('theme-anim');
    root.dataset.theme = next;
    localStorage.setItem(THEME_KEY, next);
    setTheme(next);
    window.setTimeout(() => root.classList.remove('theme-anim'), 350);
  }

  const dark = theme === 'dark';
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
      aria-pressed={dark}
      className="grid size-11 place-items-center rounded-full border border-fg/20 hover:bg-current/10"
    >
      {/* Render nothing until mounted so server and client markup match. */}
      {theme === null ? <span className="size-5" /> : dark ? <Sun size={18} aria-hidden /> : <Moon size={18} aria-hidden />}
    </button>
  );
}
