import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  BarChart3,
  Bookmark,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock3,
  Flame,
  History,
  LogOut,
  Moon,
  Settings2,
  ShieldCheck,
  Sun,
  Sparkles,
  Target,
  TrendingUp,
  UserRound,
  X,
} from 'lucide-react';
import { useLiveQuery } from 'dexie-react-hooks';
import { useNavigate } from 'react-router-dom';
import {
  db,
  toggleBookmark,
  type Attempt,
  type Bookmark as BookmarkRecord,
  type Exam,
  type Question,
  type Response as PracticeResponse,
  type Subject,
} from '@/db/schema';
import { PET_AVATARS, PET_THEMES, type PetAvatar, type PetTheme } from '@/components/petPreferences';

type Props = {
  theme: 'dark' | 'light';
  onThemeChange: (theme: 'dark' | 'light') => void;
  onLogout: () => void;
  petAvatar: PetAvatar;
  petTheme: PetTheme;
  onPetAvatarChange: (avatar: PetAvatar) => void;
  onPetThemeChange: (theme: PetTheme) => void;
};

type SavedQuestion = { bookmark: BookmarkRecord; question: Question; exam?: Exam; subject?: Subject };
type SubjectInsight = { subject: Subject; answered: number; scored: number; accuracy: number; completed: number };

function formatActivityDate(timestamp: number) {
  return new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric' }).format(timestamp);
}

function getInitials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  return (parts.length > 1 ? `${parts[0][0]}${parts[parts.length - 1][0]}` : name.charAt(0) || 'S').toUpperCase();
}

export function ProfilePage({ theme, onThemeChange, onLogout, petAvatar, petTheme, onPetAvatarChange, onPetThemeChange }: Props) {
  const navigate = useNavigate();
  const profile = useLiveQuery(() => db.profiles.get('local-demo'), [], undefined);
  const attempts = useLiveQuery(() => db.attempts.where('profileId').equals('local-demo').toArray(), [], [] as Attempt[]) ?? [];
  const responses = useLiveQuery(() => db.responses.toArray(), [], [] as PracticeResponse[]) ?? [];
  const exams = useLiveQuery(() => db.exams.toArray(), [], [] as Exam[]) ?? [];
  const subjects = useLiveQuery(() => db.subjects.toArray(), [], [] as Subject[]) ?? [];
  const questions = useLiveQuery(() => db.questions.toArray(), [], [] as Question[]) ?? [];
  const pendingSync = useLiveQuery(() => db.syncQueue.where('status').equals('pending').count(), [], 0) ?? 0;
  const savedQuestions = useLiveQuery(async () => {
    const records = await db.bookmarks.where('profileId').equals('local-demo').sortBy('createdAt');
    const rows = await Promise.all(records.map(async (bookmark): Promise<SavedQuestion | null> => {
      const question = await db.questions.get(bookmark.questionId);
      if (!question) return null;
      const exam = await db.exams.get(question.examId);
      const subject = exam ? await db.subjects.get(exam.subjectId) : undefined;
      return { bookmark, question, exam, subject };
    }));
    return rows.filter((row): row is SavedQuestion => row !== null).reverse();
  }, [], [] as SavedQuestion[]) ?? [];
  const [customizeOpen, setCustomizeOpen] = useState(false);

  const displayName = profile?.displayName ?? 'Student';
  const selectedAvatar = PET_AVATARS.find((option) => option.id === petAvatar) ?? PET_AVATARS[0];
  const attemptById = useMemo(() => new Map(attempts.map((attempt) => [attempt.id, attempt])), [attempts]);
  const examById = useMemo(() => new Map(exams.map((exam) => [exam.id, exam])), [exams]);
  const profileResponses = useMemo(
    () => responses.filter((response) => attemptById.has(response.attemptId)),
    [responses, attemptById],
  );
  const answerableQuestionIds = useMemo(
    () => new Set(questions.filter((question) => question.answerIndex !== null).map((question) => question.id)),
    [questions],
  );
  const scoredResponses = useMemo(
    () => profileResponses.filter((response) => answerableQuestionIds.has(response.questionId)),
    [profileResponses, answerableQuestionIds],
  );
  const completedAttempts = useMemo(() => attempts.filter((attempt) => attempt.completedAt), [attempts]);
  const recentAttempts = useMemo(() => [...attempts]
    .sort((a, b) => (b.completedAt ?? b.updatedAt ?? b.startedAt) - (a.completedAt ?? a.updatedAt ?? a.startedAt))
    .slice(0, 4), [attempts]);
  const accuracy = scoredResponses.length
    ? Math.round((scoredResponses.filter((response) => response.isCorrect).length / scoredResponses.length) * 100)
    : 0;
  const subjectInsights = useMemo<SubjectInsight[]>(() => subjects.map((subject) => {
    const examIds = new Set(exams.filter((exam) => exam.subjectId === subject.id).map((exam) => exam.id));
    const subjectAttempts = attempts.filter((attempt) => examIds.has(attempt.examId));
    const subjectResponses = profileResponses.filter((response) => {
      const attempt = attemptById.get(response.attemptId);
      return attempt ? examIds.has(attempt.examId) : false;
    });
    const subjectScored = subjectResponses.filter((response) => answerableQuestionIds.has(response.questionId));
    return {
      subject,
      answered: subjectResponses.length,
      scored: subjectScored.length,
      accuracy: subjectScored.length
        ? Math.round((subjectScored.filter((response) => response.isCorrect).length / subjectScored.length) * 100)
        : 0,
      completed: subjectAttempts.filter((attempt) => attempt.completedAt).length,
    };
  }).filter((insight) => insight.answered > 0 || insight.completed > 0)
    .sort((a, b) => b.answered - a.answered || b.accuracy - a.accuracy)
    .slice(0, 4), [subjects, exams, attempts, profileResponses, answerableQuestionIds, attemptById]);

  useEffect(() => {
    if (!customizeOpen) return;
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') setCustomizeOpen(false);
    }
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [customizeOpen]);

  const stats = [
    { label: 'Questions answered', value: profileResponses.length, detail: 'Across your practice sessions', icon: BarChart3, tone: 'violet' },
    { label: 'Accuracy', value: scoredResponses.length ? `${accuracy}%` : '—', detail: `${scoredResponses.filter((response) => response.isCorrect).length} correct of ${scoredResponses.length} scored`, icon: Target, tone: 'mint' },
    { label: 'Completed sets', value: completedAttempts.length, detail: 'Finished practice or exam sets', icon: CheckCircle2, tone: 'blue' },
    { label: 'Saved questions', value: savedQuestions.length, detail: 'Ready for another review', icon: Bookmark, tone: 'amber' },
  ];

  return <>
    <div className="page profile-page" aria-label="Profile and study progress">
      <header className="profile-page-header">
        <div><p className="eyebrow">Your account</p><h1>Profile & progress</h1><p className="muted">Your study journey, preferences, and saved work in one place.</p></div>
        <button type="button" className="icon-button subtle" aria-label="Back to home" onClick={() => navigate('/')}><ArrowLeft size={20} /></button>
      </header>

      <section className="profile-identity-card">
        <div className="profile-identity-main">
          <div className="profile-identity-avatar">{getInitials(displayName)}</div>
          <div className="profile-identity-copy"><p className="eyebrow">Welcome back</p><h2>{displayName}</h2><span><UserRound size={14} /> {profile?.grade ?? 'Grade 12'} · Local learner</span></div>
        </div>
        <div className="profile-streak-chip"><Flame size={17} /><strong>{profile?.streak ?? 0}</strong><span>day streak</span></div>
        <div className="profile-goal-row"><Target size={18} /><div><p className="eyebrow">Current goal</p><strong>{profile?.goal ?? 'Score 90%+ in the Matric Exam'}</strong></div><span className="profile-local-badge"><ShieldCheck size={14} /> On this device</span></div>
      </section>

      <section className="profile-stats-grid" aria-label="Study statistics">
        {stats.map(({ icon: Icon, ...stat }) => <article className={`profile-stat-card profile-stat-${stat.tone}`} key={stat.label}>
          <span className="profile-stat-icon"><Icon size={18} /></span><div><strong>{stat.value}</strong><h2>{stat.label}</h2><p>{stat.detail}</p></div>
        </article>)}
      </section>

      <div className="profile-dashboard-grid">
        <section className="profile-dashboard-card profile-activity-card">
          <div className="profile-card-heading"><div><p className="eyebrow">History</p><h2>Recent activity</h2></div><History size={19} /></div>
          {recentAttempts.length ? <div className="profile-activity-list">{recentAttempts.map((attempt) => {
            const exam = examById.get(attempt.examId);
            const subject = subjects.find((item) => item.id === exam?.subjectId);
            const isComplete = Boolean(attempt.completedAt);
            return <button type="button" className="profile-activity-row" key={attempt.id} disabled={!exam} onClick={() => exam && navigate(`/practice?exam=${encodeURIComponent(exam.id)}&mode=practice`)}>
              <span className={`profile-activity-icon${isComplete ? ' complete' : ''}`}>{isComplete ? <CheckCircle2 size={17} /> : <Clock3 size={17} />}</span>
              <span className="profile-activity-copy"><strong>{exam?.title ?? 'Exam unavailable'}</strong><small>{subject?.name ?? 'Study session'} · {formatActivityDate(attempt.completedAt ?? attempt.updatedAt ?? attempt.startedAt)}</small></span>
              <span className="profile-activity-score">{attempt.total ? `${attempt.score}/${attempt.total}` : isComplete ? 'Done' : 'In progress'}</span><ChevronRight size={16} />
            </button>;
          })}</div> : <div className="profile-empty"><Sparkles size={22} /><strong>No study activity yet</strong><p>Your first practice session will appear here.</p><button type="button" className="primary-button" onClick={() => navigate('/practice')}>Start practicing</button></div>}
        </section>

        <section className="profile-dashboard-card profile-insights-card">
          <div className="profile-card-heading"><div><p className="eyebrow">Insights</p><h2>Subject pulse</h2></div><TrendingUp size={19} /></div>
          {subjectInsights.length ? <div className="profile-insight-list">{subjectInsights.map((insight) => <div className="profile-insight-row" key={insight.subject.id}>
            <div className="profile-insight-heading"><span>{insight.subject.shortName}</span><strong>{insight.scored ? `${insight.accuracy}%` : '—'}</strong></div>
            <div className="profile-insight-track"><span style={{ width: `${insight.accuracy}%` }} /></div>
            <small>{insight.answered} answered{insight.completed ? ` · ${insight.completed} completed` : ''}</small>
          </div>)}</div> : <div className="profile-empty profile-empty-compact"><TrendingUp size={22} /><strong>Insights are taking shape</strong><p>Answer a few questions to see your subject progress.</p></div>}
        </section>
      </div>

      <section className="profile-dashboard-card profile-saved-card">
        <div className="profile-card-heading"><div><p className="eyebrow">Review later</p><h2>Saved questions</h2></div><span className="profile-count">{savedQuestions.length}</span></div>
        {savedQuestions.length ? <div className="profile-saved-list">{savedQuestions.map(({ bookmark, question, exam, subject }) => <div className="profile-saved-row" key={bookmark.id}>
          <button type="button" className="profile-saved-open" onClick={() => exam && navigate(`/practice?exam=${encodeURIComponent(exam.id)}&mode=practice&question=${encodeURIComponent(question.id)}`)} disabled={!exam}><strong>{question.prompt}</strong><small>{subject?.shortName ?? 'Question'}{exam ? ` · ${exam.year}` : ''} · Q{question.order}</small></button>
          <button type="button" className="profile-saved-remove" aria-label={`Remove bookmark for question ${question.order}`} onClick={() => void toggleBookmark('local-demo', question.id)}><X size={16} /></button>
        </div>)}</div> : <div className="profile-empty profile-empty-compact"><Bookmark size={22} /><strong>No saved questions yet</strong><p>Bookmark a question while practicing to keep it here.</p><button type="button" className="secondary-button" onClick={() => navigate('/practice')}>Find a question</button></div>}
      </section>

      <section className="profile-dashboard-card profile-preferences-card">
        <div className="profile-card-heading"><div><p className="eyebrow">Make it yours</p><h2>Preferences</h2></div><Settings2 size={19} /></div>
        <div className="profile-preference-row"><div><strong>Appearance</strong><p>Choose how Prepwise looks on this device.</p></div><div className="theme-toggle" role="group" aria-label="Theme"><button className={theme === 'light' ? 'theme-option active' : 'theme-option'} onClick={() => onThemeChange('light')}><Sun size={16} /> Light</button><button className={theme === 'dark' ? 'theme-option active' : 'theme-option'} onClick={() => onThemeChange('dark')}><Moon size={16} /> Dark</button></div></div>
        <button type="button" className="profile-pet-row" onClick={() => setCustomizeOpen(true)}>
          <span className={`customize-pet-preview pet-theme-${petTheme}`} aria-hidden="true">{petAvatar === 'cat' ? <img src="/icons/assistant-professor-cat.png" alt="" /> : selectedAvatar.emoji}</span>
          <span className="profile-pet-copy"><strong>AI pet</strong><small>{selectedAvatar.label} · {PET_THEMES.find((option) => option.id === petTheme)?.label} aura</small></span><ChevronRight size={18} />
        </button>
      </section>

      <section className="profile-dashboard-card profile-account-card">
        <div className="profile-card-heading"><div><p className="eyebrow">Privacy & data</p><h2>Local account</h2></div><ShieldCheck size={19} /></div>
        <div className="profile-privacy-row"><div><strong>Your data stays here</strong><p>Your profile and study activity are stored on this device.</p></div><span className={`profile-sync-pill${pendingSync ? ' pending' : ''}`}>{pendingSync ? `${pendingSync} pending` : 'Saved locally'}</span></div>
        <button className="profile-logout" onClick={onLogout}><LogOut size={17} /> Log out on this device</button>
      </section>
    </div>

    {customizeOpen && <div className="pet-customize-layer">
      <button type="button" className="pet-customize-backdrop" aria-label="Close AI pet customization" onClick={() => setCustomizeOpen(false)} />
      <section className="pet-customize-dialog" role="dialog" aria-modal="true" aria-labelledby="pet-customize-title">
        <header className="pet-customize-header"><div><p className="eyebrow">Make it yours</p><h2 id="pet-customize-title">Customize AI pet</h2></div><button autoFocus type="button" className="icon-button subtle" aria-label="Close customization" onClick={() => setCustomizeOpen(false)}><X size={19} /></button></header>
        <div className="pet-customize-content">
          <p className="pet-customize-section-label">Choose a character</p>
          <div className="pet-avatar-options" role="group" aria-label="AI pet character">
            {PET_AVATARS.map((avatar) => <button key={avatar.id} type="button" className={`pet-avatar-option${petAvatar === avatar.id ? ' active' : ''}`} aria-pressed={petAvatar === avatar.id} onClick={() => onPetAvatarChange(avatar.id)}>
              <span className="pet-avatar-preview">{avatar.id === 'cat' ? <img src="/icons/assistant-professor-cat.png" alt="" /> : avatar.emoji}</span><span>{avatar.label}</span>{petAvatar === avatar.id && <Check size={14} className="pet-avatar-check" />}
            </button>)}
          </div>
          <p className="pet-customize-section-label">Aura color</p>
          <div className="pet-theme-options" role="group" aria-label="AI pet aura color">
            {PET_THEMES.map((option) => <button key={option.id} type="button" className={`pet-theme-option pet-theme-${option.id}${petTheme === option.id ? ' active' : ''}`} aria-label={`${option.label} aura`} aria-pressed={petTheme === option.id} onClick={() => onPetThemeChange(option.id)}><span style={{ background: option.color }} />{petTheme === option.id && <Check size={13} />}</button>)}
          </div>
        </div>
      </section>
    </div>}
  </>;
}
