import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BarChart3,
  Bookmark,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock3,
  Flame,
  History,
  Settings2,
  Sparkles,
  Target,
  TrendingUp,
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

type SavedQuestion = { bookmark: BookmarkRecord; question: Question; exam?: Exam; subject?: Subject };
type SubjectInsight = { subject: Subject; answered: number; scored: number; accuracy: number; completed: number };

function formatActivityDate(timestamp: number) {
  return new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric' }).format(timestamp);
}

function getInitials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  return (parts.length > 1 ? `${parts[0][0]}${parts[parts.length - 1][0]}` : name.charAt(0) || 'S').toUpperCase();
}

export function ProfilePage() {
  const navigate = useNavigate();
  const profile = useLiveQuery(() => db.profiles.get('local-demo'), [], undefined);
  const attempts = useLiveQuery(() => db.attempts.where('profileId').equals('local-demo').toArray(), [], [] as Attempt[]) ?? [];
  const responses = useLiveQuery(() => db.responses.toArray(), [], [] as PracticeResponse[]) ?? [];
  const exams = useLiveQuery(() => db.exams.toArray(), [], [] as Exam[]) ?? [];
  const subjects = useLiveQuery(() => db.subjects.toArray(), [], [] as Subject[]) ?? [];
  const questions = useLiveQuery(() => db.questions.toArray(), [], [] as Question[]) ?? [];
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
  const [historyOpen, setHistoryOpen] = useState(true);
  const [savedOpen, setSavedOpen] = useState(false);

  const displayName = profile?.displayName ?? 'Student';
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

  const stats = [
    { label: 'Questions answered', value: profileResponses.length, detail: 'Across your practice sessions', icon: BarChart3, tone: 'violet' },
    { label: 'Accuracy', value: scoredResponses.length ? `${accuracy}%` : '—', detail: `${scoredResponses.filter((response) => response.isCorrect).length} correct of ${scoredResponses.length} scored`, icon: Target, tone: 'mint' },
    { label: 'Completed sets', value: completedAttempts.length, detail: 'Finished practice or exam sets', icon: CheckCircle2, tone: 'blue' },
    { label: 'Saved questions', value: savedQuestions.length, detail: 'Ready for another review', icon: Bookmark, tone: 'amber' },
  ];

  return <div className="page profile-page" aria-label="Profile and study progress">
    <header className="profile-page-header">
      <div><p className="eyebrow">Your account</p><h1>Profile & progress</h1></div>
      <div className="profile-header-actions">
        <button type="button" className="icon-button subtle" aria-label="Open settings" onClick={() => navigate('/settings')}><Settings2 size={20} /></button>
        <button type="button" className="icon-button subtle" aria-label="Back to home" onClick={() => navigate('/')}><ArrowLeft size={20} /></button>
      </div>
    </header>

    <section className="profile-identity-card">
      <div className="profile-identity-main">
        <div className="profile-identity-avatar">{getInitials(displayName)}</div>
        <div className="profile-identity-copy"><h2>{displayName}</h2></div>
      </div>
      <div className="profile-streak-chip"><Flame size={17} /><strong>{profile?.streak ?? 0}</strong><span>day streak</span></div>
      <div className="profile-goal-row"><Target size={18} /><div><p className="eyebrow">Current goal</p><strong>{profile?.goal ?? 'Score 90%+ in the Matric Exam'}</strong></div></div>
    </section>

    <section className="profile-stats-grid" aria-label="Study statistics">
      {stats.map(({ icon: Icon, ...stat }) => <article className={`profile-stat-card profile-stat-${stat.tone}`} key={stat.label}>
        <span className="profile-stat-icon"><Icon size={18} /></span><div><strong>{stat.value}</strong><h2>{stat.label}</h2><p>{stat.detail}</p></div>
      </article>)}
    </section>

    <div className="profile-dashboard-grid">
      <section className="profile-dashboard-card profile-activity-card">
        <button type="button" className="profile-card-heading profile-section-toggle" aria-expanded={historyOpen} aria-controls="profile-history-content" onClick={() => setHistoryOpen((open) => !open)}>
          <div><p className="eyebrow">History</p><h2>Recent activity</h2></div>
          <span className="profile-section-toggle-icon"><History size={19} /><ChevronDown size={17} className={historyOpen ? 'rotated' : ''} /></span>
        </button>
        {historyOpen && <div id="profile-history-content" className="profile-section-content">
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
        </div>}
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
      <button type="button" className="profile-card-heading profile-section-toggle" aria-expanded={savedOpen} aria-controls="profile-saved-content" onClick={() => setSavedOpen((open) => !open)}>
        <div><p className="eyebrow">Review later</p><h2>Saved questions</h2></div>
        <span className="profile-section-toggle-icon"><span className="profile-count">{savedQuestions.length}</span><ChevronDown size={17} className={savedOpen ? 'rotated' : ''} /></span>
      </button>
      {savedOpen && <div id="profile-saved-content" className="profile-section-content">
        {savedQuestions.length ? <div className="profile-saved-list">{savedQuestions.map(({ bookmark, question, exam, subject }) => <div className="profile-saved-row" key={bookmark.id}>
          <button type="button" className="profile-saved-open" onClick={() => exam && navigate(`/practice?exam=${encodeURIComponent(exam.id)}&mode=practice&question=${encodeURIComponent(question.id)}`)} disabled={!exam}><strong>{question.prompt}</strong><small>{subject?.shortName ?? 'Question'}{exam ? ` · ${exam.year}` : ''} · Q{question.order}</small></button>
          <button type="button" className="profile-saved-remove" aria-label={`Remove bookmark for question ${question.order}`} onClick={() => void toggleBookmark('local-demo', question.id)}><X size={16} /></button>
        </div>)}</div> : <div className="profile-empty profile-empty-compact"><Bookmark size={22} /><strong>No saved questions yet</strong><p>Bookmark a question while practicing to keep it here.</p><button type="button" className="secondary-button" onClick={() => navigate('/practice')}>Find a question</button></div>}
      </div>}
    </section>

    <button type="button" className="profile-settings-link" onClick={() => navigate('/settings')}>
      <span className="profile-settings-link-icon"><Settings2 size={20} /></span>
      <span className="profile-settings-link-copy"><strong>Settings & preferences</strong><small>Theme, text size, AI pet, and account</small></span>
      <ChevronRight size={18} />
    </button>
  </div>;
}
