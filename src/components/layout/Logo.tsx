import Image from 'next/image';
import { cn } from '@/components/ui';
import { siteName } from '@/content/site';
import logoDark from '../../../public/assets/logo-dark.png';
import logoLight from '../../../public/assets/logo-trimmed.png';

/**
 * Brand logo on a transparent background.
 * - `auto`: navy artwork in light theme, cream artwork (public/assets/logo-dark.png) in dark theme.
 * - `onDark`: always the cream artwork, for surfaces that are dark in both themes (footer).
 */
export function Logo({ className = 'h-12 w-auto', variant = 'auto' }: { className?: string; variant?: 'auto' | 'onDark' }) {
  return (
    <a href="/" aria-label={`${siteName} home`} className="inline-flex shrink-0 items-center">
      {variant === 'onDark' ? (
        <Image src={logoDark} alt={siteName} className={className} sizes="160px" />
      ) : (
        <>
          <Image src={logoLight} alt={siteName} priority className={cn(className, 'logo-for-light')} sizes="160px" />
          <Image src={logoDark} alt="" aria-hidden className={cn(className, 'logo-for-dark')} sizes="160px" />
        </>
      )}
    </a>
  );
}
