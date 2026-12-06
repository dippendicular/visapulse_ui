import type { Metadata } from 'next';
import { AuthShell } from '@/components/auth/AuthShell';
import { RegisterForm } from '@/components/auth/RegisterForm';

export const metadata: Metadata = { title: 'Create account — Client portal', robots: { index: false } };

export default function RegisterPage() {
  return (
    <AuthShell title="Create your account" lead="Set up your portal to follow your application from start to finish." footer={<>Already have an account? <a href="/portal" className="font-medium text-accent-2 hover:underline">Sign in</a></>}>
      <RegisterForm />
    </AuthShell>
  );
}
