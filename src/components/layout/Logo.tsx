import { siteName } from '@/content/site';

// TODO_CLIENT: replace wordmark with the client's logo asset.
export function Logo() {
  return (
    <a href="/" className="font-display text-2xl tracking-tight" aria-label={`${siteName} home`}>
      Visa<span className="text-accent">Pulse</span>
    </a>
  );
}
