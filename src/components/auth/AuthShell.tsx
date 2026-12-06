import { BadgeCheck, FileLock2, MessageSquareText, Route } from 'lucide-react';
import type { ReactNode } from 'react';

const perks = [
  { Icon: Route, text: 'Track every step of your case in real time' },
  { Icon: FileLock2, text: 'Upload documents to encrypted, private storage' },
  { Icon: MessageSquareText, text: 'Message your consultant in one place' },
  { Icon: BadgeCheck, text: 'Handled by a CICC-licensed consultant' },
];

/** Split layout for portal auth screens: brand panel (desktop) + form card. */
export function AuthShell({ title, lead, children, footer }: { title: string; lead: ReactNode; children: ReactNode; footer?: ReactNode }) {
  return (
    <section className="relative isolate bg-surface pb-20 pt-32 md:pt-36">
      <div className="mx-auto grid max-w-(--container-site) gap-10 px-5 md:px-8 lg:grid-cols-[1fr_1.05fr] lg:items-stretch">
        <aside className="relative hidden overflow-hidden rounded-(--radius-panel) bg-[#0b0d12] p-10 text-[#f7f5f0] lg:flex lg:flex-col">
          <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_80%_10%,rgba(200,16,46,.45),transparent_70%),radial-gradient(50%_50%_at_10%_100%,rgba(232,160,72,.3),transparent_70%)]" />
          <div aria-hidden className="hero-grid absolute inset-0 -z-10 opacity-60" />
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white/60">Visa Pulse client portal</p>
          <h2 className="mt-4 max-w-sm text-4xl">Your application, organised and in view.</h2>
          <ul className="mt-10 space-y-5">
            {perks.map(({ Icon, text }) => (
              <li key={text} className="flex items-center gap-4 text-white/85">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/10 ring-1 ring-white/15"><Icon size={18} aria-hidden /></span>
                {text}
              </li>
            ))}
          </ul>
          <p className="mt-auto pt-10 text-xs text-white/50">Your data is only visible to you and your assigned consultant.</p>
        </aside>

        <div className="flex flex-col justify-center">
          <div className="mx-auto w-full max-w-md">
            <h1 className="text-4xl md:text-5xl">{title}</h1>
            <p className="mt-3 text-muted">{lead}</p>
            <div className="mt-8 rounded-(--radius-panel) border border-line bg-card p-6 shadow-[0_30px_80px_-40px_rgb(80_40_10/0.35)] sm:p-8">{children}</div>
            {footer ? <div className="mt-6 text-center text-sm text-muted">{footer}</div> : null}
          </div>
        </div>
      </div>
    </section>
  );
}
