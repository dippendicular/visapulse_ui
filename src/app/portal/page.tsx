import type { Metadata } from 'next';
import { AuthShell } from '@/components/auth/AuthShell';
import { SignInForm } from '@/components/auth/SignInForm';

export const metadata: Metadata = { title: 'Sign in — Client portal', robots: { index: false } };

export default function SignInPage() {
  return (
    <AuthShell title="Welcome back" lead="Sign in to track your case, upload documents and message your consultant." footer={<>New to Visa Pulse? <a href="/portal/register" className="font-medium text-accent-2 hover:underline">Create an account</a></>}>
      <SignInForm />
    </AuthShell>
  );
}
