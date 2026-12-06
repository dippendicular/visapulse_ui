import type { Metadata } from 'next';
import { AuthShell } from '@/components/auth/AuthShell';
import { ForgotPasswordForm } from '@/components/auth/ForgotPasswordForm';

export const metadata: Metadata = { title: 'Reset password — Client portal', robots: { index: false } };

export default function ForgotPasswordPage() {
  return (
    <AuthShell title="Reset your password" lead="Enter the email you registered with and we’ll send you a reset link." footer={<><a href="/portal" className="font-medium text-accent-2 hover:underline">← Back to sign in</a></>}>
      <ForgotPasswordForm />
    </AuthShell>
  );
}
