'use client';
import { useState, type FormEvent } from 'react';
import { messageFor, signInWithEmail } from '@/lib/auth';
import { GoogleButton } from './GoogleButton';
import { Divider, FormAlert, PasswordField, SubmitButton, TextField } from './fields';

const DASHBOARD = '/portal/dashboard';

export function SignInForm() {
  const [errors, setErrors] = useState<{ email?: string; password?: string; form?: string }>({});
  const [pending, setPending] = useState(false);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const email = String(fd.get('email') ?? '').trim();
    const password = String(fd.get('password') ?? '');
    const errs: typeof errors = {};
    if (!/^\S+@\S+\.\S+$/.test(email)) errs.email = 'Enter a valid email address.';
    if (!password) errs.password = 'Enter your password.';
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setPending(true);
    try {
      await signInWithEmail(email, password, fd.get('remember') === 'on');
      window.location.assign(DASHBOARD);
    } catch (err) {
      setErrors({ form: messageFor(err) });
    } finally {
      setPending(false);
    }
  }

  return (
    <>
      <GoogleButton onSuccess={() => window.location.assign(DASHBOARD)} onError={(m) => setErrors({ form: m })} />
      <Divider>or sign in with email</Divider>
      <form onSubmit={submit} noValidate className="space-y-5">
        <TextField label="Email address" name="email" type="email" autoComplete="email" required error={errors.email} />
        <PasswordField
          label="Password" name="password" autoComplete="current-password" required error={errors.password}
          labelAside={<a href="/portal/forgot-password" className="text-sm font-medium text-accent-2 hover:underline">Forgot password?</a>}
        />
        <label className="flex items-center gap-3 text-sm"><input type="checkbox" name="remember" defaultChecked className="size-4 accent-accent" />Keep me signed in on this device</label>
        {errors.form ? <FormAlert>{errors.form}</FormAlert> : null}
        <SubmitButton pending={pending}>Sign in</SubmitButton>
      </form>
    </>
  );
}
