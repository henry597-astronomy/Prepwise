import { useEffect, useState } from 'react';
import { BookOpenCheck, Lightbulb, Target } from 'lucide-react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '@/db/schema';

const quotes = [
  ['Albert Einstein', 'The important thing is not to stop questioning.'],
  ['Thomas Edison', 'Our greatest weakness lies in giving up. The most certain way to succeed is always to try just one more time.'],
  ['Maya Angelou', 'You can’t use up creativity. The more you use, the more you have.'],
  ['Nelson Mandela', 'It always seems impossible until it’s done.'],
  ['Confucius', 'It does not matter how slowly you go as long as you do not stop.'],
];

let quoteShownThisAppSession = false;
const QUOTE_SPLASH_DURATION_MS = 16_000;

export function DashboardPage() {
  const profile = useLiveQuery(() => db.profiles.get('local-demo'), [], undefined);
  const attempts = useLiveQuery(() => db.attempts.orderBy('updatedAt').reverse().limit(3).toArray(), [], []);
  const attemptRows = attempts ?? [];
  const displayName = String(profile?.displayName ?? 'Student');
  const [activeWidget, setActiveWidget] = useState(0);
  const [quote] = useState(() => quotes[Math.floor(Math.random() * quotes.length)]);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [showQuote, setShowQuote] = useState(() => {
    if (quoteShownThisAppSession) return false;
    quoteShownThisAppSession = true;
    return true;
  });

  useEffect(() => {
    if (!showQuote) return;
    const timer = window.setTimeout(() => setShowQuote(false), QUOTE_SPLASH_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [showQuote]);

  useEffect(() => {
    if (!showQuote) return;
    const startedAt = performance.now();
    const timer = window.setInterval(() => {
      const elapsed = performance.now() - startedAt;
      setLoadingProgress(Math.min(100, Math.round((elapsed / QUOTE_SPLASH_DURATION_MS) * 100)));
    }, 100);
    return () => window.clearInterval(timer);
  }, [showQuote]);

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

  if (showQuote) return <div className="quote-splash quote-loading" role="status" aria-busy="true"><img className="quote-splash-logo" src="/icons/intetance-logo-192.png" alt="Intetance Exam Preparation" /><p className="eyebrow">Today’s thought</p><blockquote>“{quote[1]}”</blockquote><cite>— {quote[0]}</cite><div className="quote-loading-space" /><div className="quote-loading-status"><span>Preparing your study space…</span><strong>{loadingProgress}%</strong></div><div className="quote-loading-track" aria-hidden="true"><div style={{ width: `${loadingProgress}%` }} /></div></div>;

  return <div className="page dashboard-page">
    <header className="topbar"><div className="wordmark"><img src="/icons/intetance-logo-192.png" alt="" />Prepwise<span>.</span></div><span className="home-label">Home</span></header>
    <section className="home-hero" aria-label="Prepwise study space">
      <img src="/study-banner.jpg" alt="Prepwise study campus" />
      <div className="home-hero-shade" />
      <div className="home-hero-copy"><p className="eyebrow">Your study space</p><h2>Build your next breakthrough.</h2><p>Learn steadily, practice confidently.</p></div>
    </section>
    <section className="welcome-row">
      <div className="avatar">{displayName.charAt(0)}</div>
      <div className="welcome-copy"><p className="eyebrow">Welcome back,</p><h1>{displayName}!</h1><p className="muted">Keep going towards your goals <span className="spark">✦</span></p></div>
    </section>
    <section className={`daily-widget daily-widget-${widgets[activeWidget].tone}`} aria-live="polite"><div className="daily-widget-icon"><WidgetIcon size={31} /></div><div className="daily-widget-copy"><p className="eyebrow">{widgets[activeWidget].label}</p><h2>{widgets[activeWidget].title}</h2><p>{widgets[activeWidget].detail}</p></div><div className="daily-widget-dots" aria-label="Study widget slides">{widgets.map((widget, index) => <button key={widget.label} aria-label={`Show ${widget.label}`} className={index === activeWidget ? 'active' : ''} onClick={() => setActiveWidget(index)} />)}</div></section>
  </div>;
}
