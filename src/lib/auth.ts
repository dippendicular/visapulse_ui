'use client';
/**
 * Auth adapter. Every portal screen calls ONLY these functions.
 * TODO (Firebase): implement each with the Firebase JS SDK, e.g.
 *   signInWithEmailAndPassword, createUserWithEmailAndPassword + updateProfile,
 *   sendPasswordResetEmail, signInWithPopup(new GoogleAuthProvider()), setPersistence.
 * Then send the Firebase ID token to cms (POST /auth/firebase) to create the portal session.
 */

export type AuthErrorCode =
  | 'not-configured' | 'invalid-credentials' | 'email-in-use' | 'weak-password'
  | 'user-not-found' | 'too-many-requests' | 'popup-closed' | 'network' | 'unknown';

export class AuthError extends Error {
  constructor(public readonly code: AuthErrorCode, message?: string) { super(message ?? code); }
}

export const authMessages: Record<AuthErrorCode, string> = {
  'not-configured': 'Sign-in isn’t available yet. Please check back soon.',
  'invalid-credentials': 'That email and password don’t match. Please try again.',
  'email-in-use': 'An account with this email already exists. Try signing in instead.',
  'weak-password': 'Please choose a stronger password.',
  'user-not-found': 'We couldn’t find an account with that email.',
  'too-many-requests': 'Too many attempts. Please wait a moment and try again.',
  'popup-closed': 'Google sign-in was cancelled.',
  network: 'Network problem. Check your connection and try again.',
  unknown: 'Something went wrong. Please try again.',
};

export const messageFor = (e: unknown) => authMessages[e instanceof AuthError ? e.code : 'unknown'];

const notConfigured = async (): Promise<never> => {
  await new Promise((r) => setTimeout(r, 600)); // keep loading states visible while unwired
  throw new AuthError('not-configured');
};

export async function signInWithEmail(_email: string, _password: string, _remember: boolean): Promise<void> { return notConfigured(); }
export async function registerWithEmail(_input: { name: string; email: string; phone?: string; password: string }): Promise<void> { return notConfigured(); }
export async function sendPasswordReset(_email: string): Promise<void> { return notConfigured(); }
export async function signInWithGoogle(): Promise<void> { return notConfigured(); }
