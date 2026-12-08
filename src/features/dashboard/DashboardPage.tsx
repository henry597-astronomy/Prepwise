import { useEffect, useState } from 'react';
import { BookOpenCheck, Lightbulb, Target } from 'lucide-react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '@/db/schema';

const WELCOME_SESSION_KEY = 'prepwise-welcome-seen-v1';
const WELCOME_DURATION_MS = 25_000;

export function DashboardPage() {
  const profile = useLiveQuery(() => db.profiles.get('local-demo'), [], undefined);
  const attempts = useLiveQuery(() => db.attempts.orderBy('updatedAt').reverse().limit(3).toArray(), [], []);
  const attemptRows = attempts ?? [];
  const displayName = String(profile?.displayName ?? 'Student');
  const [activeWidget, setActiveWidget] = useState(0);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [showWelcome, setShowWelcome] = useState(() => sessionStorage.getItem(WELCOME_SESSION_KEY) !== 'true');
  const [welcomeLine, setWelcomeLine] = useState(0);

  useEffect(() => {
    if (!showWelcome) return;
    sessionStorage.setItem(WELCOME_SESSION_KEY, 'true');
    const lines = [
      window.setTimeout(() => setWelcomeLine(1), 3_000),
      window.setTimeout(() => setWelcomeLine(2), 9_000),
      window.setTimeout(() => setWelcomeLine(3), 16_000),
      window.setTimeout(() => setWelcomeLine(0), 23_000),
    ];
    const timer = window.setTimeout(() => setShowWelcome(false), WELCOME_DURATION_MS);
    return () => { lines.forEach(window.clearTimeout); window.clearTimeout(timer); };
  }, [showWelcome]);

  useEffect(() => {
    if (!showWelcome) return;
    const startedAt = performance.now();
    const timer = window.setInterval(() => {
      const elapsed = performance.now() - startedAt;
      setLoadingProgress(Math.min(100, Math.round((elapsed / WELCOME_DURATION_MS) * 100)));
    }, 100);
    return () => window.clearInterval(timer);
  }, [showWelcome]);

  useEffect(() => {
    const timer = window.setInterval(() => setActiveWidget((value) => (value + 1) % 3), 5200);
    return () => window.clearInterval(timer);
  }, []);

  const widgets = [
    { icon: Target, label: 'Your focus', title: profile?.goal ?? 'Score 90%+ in the Matric Exam', detail: 'Small focused sessions turn into strong results.', tone: 'focus' },
    { icon: BookOpenCheck, label: 'Practice next', title: attemptRows.length ? 'Keep building momentum' : 'Start your first practice session', detail: 'Choose a subject and work through one question at a time.', tone: 'practice' },
    { icon: Lightbulb, label: 'Study tip', title: 'Recall before you reread', detail: 'Close your notes and write what you remember before checking the page.', tone: 'tip' },
  ];
  const WidgetIcon = widgets[activeWidget].icon;

  if (showWelcome) return <div className="quote-splash quote-loading welcome-splash" role="status" aria-busy="true">
    <div className="welcome-brand"><img className="quote-splash-logo" src="/icons/intetance-logo-192.png" alt="" /><span>Prepwise<span>.</span></span></div>
    <div className="welcome-cat-intro" aria-hidden="true"><img className="welcome-cat-tail" src="/icons/assistant-professor-cat-tail.png" alt="" /><img className="welcome-cat-body" src="/icons/assistant-professor-cat-body.png" alt="" /></div>
    <div className="welcome-particles" aria-hidden="true">{Array.from({ length: 16 }, (_, index) => <i key={index} />)}</div>
    <div className="welcome-conversation" role="status" aria-live="polite">
      {welcomeLine === 1 && <p key="name" className="welcome-bubble">Hi, {displayName}!</p>}
      {welcomeLine === 2 && <p key="hello" className="welcome-bubble">Welcome to Prepwise!</p>}
      {welcomeLine === 3 && <p key="help" className="welcome-bubble">I can help you understand topics, practice questions, and plan your study sessions.</p>}
    </div>
    <div className="quote-loading-status"><span>Your study buddy is here…</span><strong>{loadingProgress}%</strong></div>
    <div className="quote-loading-track" aria-hidden="true"><div style={{ width: `${loadingProgress}%` }} /></div>
  </div>;

  return <div className="page dashboard-page">
    <header className="topbar"><div className="wordmark"><img src="/icons/intetance-logo-192.png" alt="" />Prepwise<span>.</span></div><span className="home-label">Home</span></header>
    <section className="home-hero" aria-label="Prepwise study space">
      <img src="/study-banner.jpg" alt="Prepwise study campus" />
      <div className="home-hero-shade" />
      <div className="home-hero-welcome"><div className="avatar">{displayName.charAt(0)}</div><div className="welcome-copy"><p className="eyebrow">Welcome back,</p><h1>{displayName}!</h1><p>Ready for your next breakthrough?</p></div></div>
      <div className="home-hero-copy"><p className="eyebrow">Your study space</p><h2>Build your next breakthrough.</h2><p>Learn steadily, practice confidently.</p></div>
    </section>
    <section className={`daily-widget daily-widget-${widgets[activeWidget].tone}`} aria-live="polite"><div className="daily-widget-icon"><WidgetIcon size={31} /></div><div className="daily-widget-copy"><p className="eyebrow">{widgets[activeWidget].label}</p><h2>{widgets[activeWidget].title}</h2><p>{widgets[activeWidget].detail}</p></div><div className="daily-widget-dots" aria-label="Study widget slides">{widgets.map((widget, index) => <button key={widget.label} aria-label={`Show ${widget.label}`} className={index === activeWidget ? 'active' : ''} onClick={() => setActiveWidget(index)} />)}</div></section>
  </div>;
}
