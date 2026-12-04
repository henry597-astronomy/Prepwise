import { useLiveQuery } from 'dexie-react-hooks';
import { Flame, Target } from 'lucide-react';
import { db } from '@/db/schema';

export function DashboardPage() {
  const profile = useLiveQuery(() => db.profiles.get('local-demo'), [], undefined);
  const attempts = useLiveQuery(() => db.attempts.orderBy('updatedAt').reverse().limit(3).toArray(), [], []);
  const attemptRows = attempts ?? [];
  const displayName = String(profile?.displayName ?? 'Student');

  return <div className="page dashboard-page">
    <header className="topbar"><div className="wordmark">Prepwise<span>.</span></div><span className="home-label">Home</span></header>
    <section className="home-hero" aria-label="Prepwise study space">
      <img src="/study-banner.jpg" alt="Prepwise study campus" />
      <div className="home-hero-shade" />
      <div className="home-hero-copy"><p className="eyebrow">Your study space</p><h2>Build your next breakthrough.</h2><p>Learn steadily, practice confidently.</p></div>
    </section>
    <section className="welcome-row">
      <div className="avatar">{displayName.charAt(0)}</div>
      <div className="welcome-copy"><p className="eyebrow">Welcome back,</p><h1>{displayName}!</h1><p className="muted">Keep going towards your goals <span className="spark">✦</span></p></div>
      <div className="streak-card"><Flame size={18} fill="currentColor" /><strong>{profile?.streak ?? 0}</strong><span>Day streak</span></div>
    </section>
    <section className="goal-card"><div className="goal-icon"><Target size={30} /></div><div className="goal-content"><p className="eyebrow">Your goal</p><h2>{profile?.goal ?? 'Score 90%+ in the Matric Exam'}</h2></div></section>
    <section className="revision-card"><div><p className="eyebrow">Study overview</p><h2>{attemptRows.length ? 'You are building momentum.' : 'Your study space is ready.'}</h2><p className="muted">Use Practice to answer questions and Library to browse subjects and exam years. Your progress is saved on this device.</p></div></section>
  </div>;
}
