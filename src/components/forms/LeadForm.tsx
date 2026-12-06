'use client';
import { useRouter, useSearchParams } from 'next/navigation';
import { useId, useState, type FormEvent } from 'react';
import { z } from 'zod';
import { Button } from '@/components/ui';
import { api } from '@/lib/api';
import { track } from '@/lib/analytics';
import { goals } from '@/content/goals';

const schema = z.object({
  name: z.string().trim().min(1, 'Please enter your name.').max(120),
  email: z.string().trim().email('Please enter a valid email address.'),
  phone: z.string().trim().regex(/^\+?[0-9 ()-]{6,20}$/, 'Please enter a valid phone number with country code.').or(z.literal('')),
  goal: z.string().optional(),
  destination: z.string().optional(),
  message: z.string().trim().max(2000).optional(),
  consent: z.literal(true, { message: 'Please agree so we can contact you.' }),
});
type Errors = Partial<Record<keyof z.infer<typeof schema> | 'form', string>>;

const field = 'mt-2 block min-h-12 w-full rounded-(--radius-input) border border-line bg-card px-4 text-fg';

/** Native lead form: zod validation, honeypot, consent timestamp, UTM capture (docs/07). */
export function LeadForm({ formType = 'contact', sourcePage }: { formType?: 'contact' | 'booking'; sourcePage: string }) {
  const id = useId();
  const router = useRouter();
  const params = useSearchParams();
  const [errors, setErrors] = useState<Errors>({});
  const [pending, setPending] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    if (fd.get('company')) return; // honeypot
    const parsed = schema.safeParse({
      name: fd.get('name'), email: fd.get('email'), phone: fd.get('phone') ?? '',
      goal: fd.get('goal') || undefined, destination: fd.get('destination') || undefined,
      message: fd.get('message') || undefined, consent: fd.get('consent') === 'on',
    });
    if (!parsed.success) {
      const errs: Errors = {};
      for (const issue of parsed.error.issues) errs[issue.path[0] as keyof Errors] ??= issue.message;
      setErrors(errs);
      return;
    }
    setErrors({});
    setPending(true);
    const utm = Object.fromEntries([...params.entries()].filter(([k]) => k.startsWith('utm_')));
    try {
      await api('/leads', {
        method: 'POST',
        headers: { 'Idempotency-Key': crypto.randomUUID() },
        body: JSON.stringify({ ...parsed.data, phone: parsed.data.phone || undefined, formType, sourcePage, utm, consentAt: new Date().toISOString() }),
      });
      track('lead_submitted', { formType, sourcePage });
      router.push(`/thank-you?form=${formType}`);
    } catch {
      setErrors({ form: 'We couldn’t send your message just now. Please try again in a moment, or contact us directly using the details on this page.' });
    } finally {
      setPending(false);
    }
  }

  const err = (k: keyof Errors) => (errors[k] ? <p id={`${id}-${k}-err`} className="mt-1 text-sm text-accent">{errors[k]}</p> : null);
  const aria = (k: keyof Errors) => (errors[k] ? { 'aria-invalid': true, 'aria-describedby': `${id}-${k}-err` } : {});

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5 md:grid-cols-2">
      <div aria-hidden className="absolute left-[-9999px]">
        <label>Company<input name="company" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <label className="text-sm font-medium">Full name
        <input name="name" autoComplete="name" required className={field} {...aria('name')} />{err('name')}
      </label>
      <label className="text-sm font-medium">Email
        <input name="email" type="email" autoComplete="email" required className={field} {...aria('email')} />{err('email')}
      </label>
      <label className="text-sm font-medium">Phone (with country code)
        <input name="phone" type="tel" autoComplete="tel" placeholder="+ country code" className={field} {...aria('phone')} />{err('phone')}
      </label>
      <label className="text-sm font-medium">Your goal
        <select name="goal" className={field} defaultValue="">
          <option value="">Select a goal</option>
          {goals.map((g) => <option key={g.id} value={g.id}>{g.label}</option>)}
        </select>
      </label>
      <label className="text-sm font-medium">Destination
        <select name="destination" className={field} defaultValue="canada">
          <option value="canada">Canada</option>
          <option value="other">Other / not sure</option>
        </select>
      </label>
      <label className="text-sm font-medium md:col-span-2">Message
        <textarea name="message" rows={5} className={`${field} py-3`} />
      </label>
      <label className="flex items-start gap-3 text-sm md:col-span-2">
        <input name="consent" type="checkbox" className="mt-1 size-5 accent-accent" {...aria('consent')} />
        <span>I agree that Visa Pulse may contact me about my enquiry and store my details as described in the <a href="/privacy" className="underline">privacy policy</a>.</span>
      </label>
      {err('consent')}
      {errors.form ? <p role="alert" className="text-sm text-accent md:col-span-2">{errors.form}</p> : null}
      <div className="md:col-span-2">
        <Button type="submit" disabled={pending}>{pending ? 'Sending…' : 'Send enquiry'}</Button>
      </div>
    </form>
  );
}
