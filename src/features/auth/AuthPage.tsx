import { FormEvent, useState } from 'react';
import { LockKeyhole, ShieldCheck, UserRound } from 'lucide-react';
import { db, type StudentProfile } from '@/db/schema';

const ACCOUNT_KEY = 'prepwise-local-account';

export type LocalAccount = { displayName: string; password: string };

export function getLocalAccount(): LocalAccount | null {
  try {
    const raw = localStorage.getItem(ACCOUNT_KEY);
    return raw ? JSON.parse(raw) as LocalAccount : null;
  } catch {
    return null;
  }
}

export function hasLocalSession() {
  return localStorage.getItem('prepwise-local-session') === 'active';
}

export function clearLocalSession() {
  localStorage.removeItem('prepwise-local-session');
}

export function AuthPage({ onAuthenticated }: { onAuthenticated: () => void }) {
  const existingAccount = getLocalAccount();
  const [mode, setMode] = useState<'register' | 'login'>(existingAccount ? 'login' : 'register');
  const [name, setName] = useState(existingAccount?.displayName ?? '');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const cleanName = name.trim();
    if (cleanName.length < 2) return setError('Enter at least two characters for your name.');
    if (password.length < 4) return setError('Use a password with at least four characters.');

    const account = getLocalAccount();
    if (mode === 'login') {
      if (!account || account.displayName !== cleanName || account.password !== password) {
        return setError('That name and password do not match this device.');
      }
    } else {
      sessionStorage.removeItem('prepwise-welcome-seen-v1');
      localStorage.setItem(ACCOUNT_KEY, JSON.stringify({ displayName: cleanName, password }));
      const current = await db.profiles.get('local-demo');
      const profile: StudentProfile = {
        ...(current ?? { id: 'local-demo', grade: 'Grade 12', goal: 'Score 90%+ in the Matric Exam', streak: 0, avatarColor: '#2667f5', localOnly: true }),
        displayName: cleanName,
        localOnly: true,
        updatedAt: Date.now(),
      };
      await db.profiles.put(profile);
    }
    localStorage.setItem('prepwise-local-session', 'active');
    onAuthenticated();
  }

  return <main className="auth-shell">
    <section className="auth-card">
      <div className="auth-brand"><img src="/icons/intetance-logo-192.png" alt="Intetance Exam Preparation" /><span>Prepwise.</span></div>
      <div className="auth-icon"><ShieldCheck size={25} /></div>
      <p className="eyebrow">Private on this device</p>
      <h1>{mode === 'register' ? 'Start your study space' : 'Welcome back'}</h1>
      <p className="muted">Your account stays on this device. No mobile data or online login is needed.</p>
      <form onSubmit={handleSubmit}>
        <label className="auth-label" htmlFor="name">Your name</label>
        <div className="auth-input"><UserRound size={17} /><input id="name" value={name} onChange={(event) => setName(event.target.value)} placeholder="e.g. Henok" autoComplete="name" /></div>
        <label className="auth-label" htmlFor="password">Password</label>
        <div className="auth-input"><LockKeyhole size={17} /><input id="password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="At least 4 characters" autoComplete={mode === 'register' ? 'new-password' : 'current-password'} /></div>
        {error && <p className="auth-error" role="alert">{error}</p>}
        <button className="primary-button auth-submit" type="submit">{mode === 'register' ? 'Create local account' : 'Log in'}</button>
      </form>
      <button className="auth-switch" type="button" onClick={() => { setError(''); setMode(mode === 'register' ? 'login' : 'register'); }}>{mode === 'register' ? 'Already have an account? Log in' : 'New to Prepwise? Create an account'}</button>
    </section>
  </main>;
}
