'use client';
import { Eye, EyeOff } from 'lucide-react';
import { useId, useState, type InputHTMLAttributes, type ReactNode } from 'react';
import { cn } from '@/components/ui';

export const inputCls = 'mt-2 block min-h-12 w-full rounded-xl border border-line bg-surface px-4 text-fg outline-none transition focus:border-accent focus:ring-4 focus:ring-accent/15 aria-[invalid=true]:border-accent';

export function TextField({ label, error, hint, ...props }: InputHTMLAttributes<HTMLInputElement> & { label: string; error?: string; hint?: string }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium">{label}</label>
      <input id={id} aria-invalid={error ? true : undefined} aria-describedby={error ? `${id}-e` : hint ? `${id}-h` : undefined} className={inputCls} {...props} />
      {error ? <p id={`${id}-e`} className="mt-1.5 text-sm text-accent">{error}</p> : hint ? <p id={`${id}-h`} className="mt-1.5 text-xs text-muted">{hint}</p> : null}
    </div>
  );
}

export function PasswordField({ label, error, labelAside, ...props }: InputHTMLAttributes<HTMLInputElement> & { label: string; error?: string; labelAside?: ReactNode }) {
  const id = useId();
  const [show, setShow] = useState(false);
  return (
    <div>
      <div className="flex items-center justify-between"><label htmlFor={id} className="text-sm font-medium">{label}</label>{labelAside}</div>
      <div className="relative">
        <input id={id} type={show ? 'text' : 'password'} aria-invalid={error ? true : undefined} aria-describedby={error ? `${id}-e` : undefined} className={cn(inputCls, 'pr-12')} {...props} />
        <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? 'Hide password' : 'Show password'} aria-pressed={show} className="absolute right-1.5 top-[calc(50%+4px)] grid size-9 -translate-y-1/2 place-items-center rounded-lg text-muted hover:text-fg">
          {show ? <EyeOff size={18} aria-hidden /> : <Eye size={18} aria-hidden />}
        </button>
      </div>
      {error ? <p id={`${id}-e`} className="mt-1.5 text-sm text-accent">{error}</p> : null}
    </div>
  );
}

/** 0–4 score: length, mixed case, digit, symbol. */
export function passwordScore(pw: string) {
  let s = 0;
  if (pw.length >= 8) s++;
  if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) s++;
  if (/\d/.test(pw)) s++;
  if (/[^A-Za-z0-9]/.test(pw)) s++;
  return pw.length < 8 ? Math.min(s, 1) : s;
}

export function StrengthMeter({ password }: { password: string }) {
  const score = passwordScore(password);
  const labels = ['Too short', 'Weak', 'Fair', 'Good', 'Strong'];
  const colors = ['bg-accent', 'bg-accent', 'bg-amber-500', 'bg-emerald-500', 'bg-emerald-600'];
  if (!password) return null;
  return (
    <div className="mt-2" aria-live="polite">
      <div className="flex gap-1">{[0, 1, 2, 3].map((i) => <span key={i} className={cn('h-1 flex-1 rounded-full transition-colors', i < score ? colors[score] : 'bg-line')} />)}</div>
      <p className="mt-1 text-xs text-muted">Strength: {labels[score]} · use 8+ characters with upper & lower case, a number and a symbol</p>
    </div>
  );
}

export function Divider({ children = 'or' }: { children?: ReactNode }) {
  return <div className="my-6 flex items-center gap-4 text-xs uppercase tracking-[0.2em] text-muted"><span className="h-px flex-1 bg-line" />{children}<span className="h-px flex-1 bg-line" /></div>;
}

export function FormAlert({ tone = 'error', children }: { tone?: 'error' | 'success'; children: ReactNode }) {
  return <p role={tone === 'error' ? 'alert' : 'status'} className={cn('rounded-xl px-4 py-3 text-sm', tone === 'error' ? 'bg-accent/10 text-accent' : 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400')}>{children}</p>;
}

export function SubmitButton({ pending, children }: { pending: boolean; children: ReactNode }) {
  return (
    <button type="submit" disabled={pending} className="flex min-h-12 w-full items-center justify-center gap-2 btn-glow rounded-full bg-accent px-6 font-semibold text-white hover:brightness-110 disabled:opacity-60">
      {pending ? <span aria-hidden className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" /> : null}
      {children}
    </button>
  );
}
