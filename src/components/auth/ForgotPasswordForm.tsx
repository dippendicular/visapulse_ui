'use client';
import { MailCheck } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { messageFor, sendPasswordReset } from '@/lib/auth';
import { FormAlert, SubmitButton, TextField } from './fields';

export function ForgotPasswordForm() {
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [error, setError] = useState<string | undefined>();
  const [formError, setFormError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = String(new FormData(e.currentTarget).get('email') ?? '').trim();
    if (!/^\S+@\S+\.\S+$/.test(email)) { setError('Enter a valid email address.'); return; }
    setError(undefined); setFormError(null); setPending(true);
    try {
      await sendPasswordReset(email);
      setSentTo(email);
    } catch (err) {
      setFormError(messageFor(err));
    } finally {
      setPending(false);
    }
  }

  if (sentTo) {
    return (
      <div className="text-center" role="status">
        <span className="mx-auto grid size-14 place-items-center rounded-full bg-emerald-500/10 text-emerald-600"><MailCheck aria-hidden /></span>
        <h2 className="mt-4 text-2xl">Check your inbox</h2>
        {/* Same message whether or not the account exists (prevents email enumeration). */}
        <p className="mt-2 text-sm text-muted">If an account exists for <strong className="text-fg">{sentTo}</strong>, we’ve sent a link to reset your password. It may take a few minutes.</p>
        <button type="button" onClick={() => setSentTo(null)} className="mt-6 text-sm font-medium text-accent-2 hover:underline">Use a different email</button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <TextField label="Email address" name="email" type="email" autoComplete="email" required error={error} />
      {formError ? <FormAlert>{formError}</FormAlert> : null}
      <SubmitButton pending={pending}>Send reset link</SubmitButton>
    </form>
  );
}
