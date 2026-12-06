'use client';
import { useState, type FormEvent } from 'react';
import { messageFor, registerWithEmail } from '@/lib/auth';
import { GoogleButton } from './GoogleButton';
import { Divider, FormAlert, PasswordField, StrengthMeter, SubmitButton, TextField, passwordScore } from './fields';

type Errors = Partial<Record<'name' | 'email' | 'phone' | 'password' | 'confirm' | 'consent' | 'form', string>>;
const DASHBOARD = '/portal/dashboard';

export function RegisterForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [pending, setPending] = useState(false);
  const [password, setPassword] = useState('');

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get('name') ?? '').trim();
    const email = String(fd.get('email') ?? '').trim();
    const phone = String(fd.get('phone') ?? '').trim();
    const confirm = String(fd.get('confirm') ?? '');
    const errs: Errors = {};
    if (!name) errs.name = 'Enter your full name.';
    if (!/^\S+@\S+\.\S+$/.test(email)) errs.email = 'Enter a valid email address.';
    if (phone && !/^\+?[0-9 ()-]{6,20}$/.test(phone)) errs.phone = 'Enter a valid phone number with country code.';
    if (passwordScore(password) < 3) errs.password = 'Use at least 8 characters with a mix of letters, numbers and symbols.';
    if (confirm !== password) errs.confirm = 'Passwords don’t match.';
    if (fd.get('consent') !== 'on') errs.consent = 'Please accept the terms and privacy policy.';
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setPending(true);
    try {
      await registerWithEmail({ name, email, phone: phone || undefined, password });
      window.location.assign(DASHBOARD);
    } catch (err) {
      setErrors({ form: messageFor(err) });
    } finally {
      setPending(false);
    }
  }

  return (
    <>
      <GoogleButton label="Sign up with Google" onSuccess={() => window.location.assign(DASHBOARD)} onError={(m) => setErrors({ form: m })} />
      <Divider>or register with email</Divider>
      <form onSubmit={submit} noValidate className="space-y-5">
        <TextField label="Full name" name="name" autoComplete="name" required error={errors.name} />
        <TextField label="Email address" name="email" type="email" autoComplete="email" required error={errors.email} />
        <TextField label="Phone (optional)" name="phone" type="tel" autoComplete="tel" placeholder="+ country code" error={errors.phone} hint="For WhatsApp updates about your case." />
        <div>
          <PasswordField label="Password" name="password" autoComplete="new-password" required value={password} onChange={(e) => setPassword(e.target.value)} error={errors.password} />
          <StrengthMeter password={password} />
        </div>
        <PasswordField label="Confirm password" name="confirm" autoComplete="new-password" required error={errors.confirm} />
        <div>
          <label className="flex items-start gap-3 text-sm">
            <input type="checkbox" name="consent" className="mt-0.5 size-4 accent-accent" aria-invalid={errors.consent ? true : undefined} />
            <span>I agree to the <a href="/terms" className="underline">terms of service</a> and <a href="/privacy" className="underline">privacy policy</a>.</span>
          </label>
          {errors.consent ? <p className="mt-1.5 text-sm text-accent">{errors.consent}</p> : null}
        </div>
        {errors.form ? <FormAlert>{errors.form}</FormAlert> : null}
        <SubmitButton pending={pending}>Create account</SubmitButton>
      </form>
    </>
  );
}
