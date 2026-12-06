import { CalendarDays, MessageCircle, Phone } from 'lucide-react';
import { phoneHref, whatsappHref } from '@/content/site';

/** Sticky mobile bar: WhatsApp / Call / Book. Items without configured contact data are hidden. */
export function MobileActionBar() {
  const items = [
    { href: whatsappHref(), label: 'WhatsApp', Icon: MessageCircle },
    { href: phoneHref(), label: 'Call', Icon: Phone },
    { href: '/book', label: 'Book', Icon: CalendarDays },
  ].filter((i): i is { href: string; label: string; Icon: typeof Phone } => Boolean(i.href));
  return (
    <nav aria-label="Quick actions" className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface/95 backdrop-blur md:hidden">
      <ul className="flex">
        {items.map(({ href, label, Icon }) => (
          <li key={label} className="flex-1">
            <a href={href} className="flex min-h-14 flex-col items-center justify-center gap-1 text-xs font-medium" {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
              <Icon size={20} aria-hidden />
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
