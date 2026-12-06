import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react';
import { cn } from './cn';

type Variant = 'primary' | 'secondary' | 'ghost';
const styles: Record<Variant, string> = {
  primary: 'bg-accent text-white hover:brightness-110',
  secondary: 'border border-current hover:bg-ink hover:text-paper',
  ghost: 'underline-offset-4 hover:underline',
};
const base = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 text-sm font-medium transition-[filter,background-color,color] duration-200';

export function Button({ variant = 'primary', className, ...rest }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return <button type="button" className={cn(base, styles[variant], className)} {...rest} />;
}

/** Link-styled button. `href` is required and must be a real destination (CLAUDE.md rule 6). */
export function ButtonLink({ variant = 'primary', className, href, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; variant?: Variant }) {
  return <a href={href} className={cn(base, styles[variant], className)} {...rest} />;
}
