import { useEffect, useMemo, useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Clock3, RotateCcw, Save, Star } from 'lucide-react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { completeAttempt, createAttempt, db, toggleBookmark, type Exam, type Question, type Response as PracticeResponse, type Subject } from '@/db/schema';
import { answerQuestion, loadPracticeQuestions } from './practice-data';
import { IconBadge } from '@/components/IconBadge';

type SessionMode = 'practice' | 'exam';

function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60).toString().padStart(2, '0');
  const remaining = (seconds % 60).toString().padStart(2, '0');
  return `${minutes}:${remaining}`;
}

function PracticeChooser({ subjects, exams, onChoose }: { subjects: Subject[]; exams: Exam[]; onChoose: (examId: string) => void }) {
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>();
  const selectedSubject = subjects.find((subject) => subject.id === selectedSubjectId);
  const subjectExams = exams.filter((exam) => exam.subjectId === selectedSubjectId).sort((a, b) => b.year - a.year);

  if (selectedSubject) {
    return <div className="page inner-page practice-chooser">
      <header className="inner-header"><div><p className="eyebrow">{selectedSubject.name} practice</p><h1>Choose an exam set</h1><p className="muted">Select a year to begin a focused practice session.</p></div></header>
      <button className="back-link" onClick={() => setSelectedSubjectId(undefined)}><ArrowLeft size={16} /> All subjects</button>
      <div className="practice-exam-list">{subjectExams.length ? subjectExams.map((exam) => <button className={`practice-exam-row subject-choice-${selectedSubject.slug}`} key={exam.id} onClick={() => onChoose(exam.id)}>
        <span className="practice-exam-icon"><IconBadge name={selectedSubject.icon as 'calculator'} color={selectedSubject.color} size="small" /></span>
        <span className="practice-exam-copy"><strong>{exam.title}</strong><small>{exam.year} · {exam.questionCount} questions · {exam.durationMinutes > 0 ? `${exam.durationMinutes} min` : 'Untimed'}</small></span>
        <span className="practice-exam-action"><ArrowRight size={17} /></span>
      </button>) : <div className="empty-state"><p className="eyebrow">No exam sets yet</p><h2>More {selectedSubject.name} papers are coming.</h2></div>}</div>
    </div>;
  }

  return <div className="page inner-page practice-chooser">
    <header className="inner-header"><div><p className="eyebrow">Practice library</p><h1>Choose a subject</h1><p className="muted">Tap a subject to browse its exam years.</p></div></header>
    <div className="practice-category-grid">{subjects.map((subject) => {
      const subjectExams = exams.filter((exam) => exam.subjectId === subject.id);
      return <button className={`practice-category-card subject-choice-${subject.slug}`} key={subject.id} onClick={() => setSelectedSubjectId(subject.id)}>
        <span className="practice-category-heading"><IconBadge name={subject.icon as 'calculator'} color={subject.color} size="large" /><span><strong>{subject.name}</strong><small>{subjectExams.length ? `${subjectExams.length} exam ${subjectExams.length === 1 ? 'set' : 'sets'} available` : 'Coming soon'}</small></span></span>
        <span className="practice-category-cta">Browse exam years <ArrowRight size={15} /></span>
      </button>;
    })}</div>
  </div>;
}

export function PracticePage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const subjects = useLiveQuery(() => db.subjects.toArray(), [], []) ?? [];
  const exams = useLiveQuery(() => db.exams.toArray(), [], []) ?? [];
  const requestedExamId = searchParams.get('exam');
  const modeParam = searchParams.get('mode');
  const sessionMode: SessionMode | undefined = modeParam === 'practice' || modeParam === 'exam' ? modeParam : undefined;
  const selectedExam = exams.find((exam) => exam.id === requestedExamId);
  const selectedSubject = subjects.find((subject) => subject.id === selectedExam?.subjectId);
  const questions = useLiveQuery(() => selectedExam ? loadPracticeQuestions(selectedExam.id) : Promise.resolve([]), [selectedExam?.id], []) ?? [];
  const [attemptId, setAttemptId] = useState<string>();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState<number>();
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const current: Question | undefined = questions[currentIndex];
  const savedResponses = useLiveQuery(() => attemptId ? db.responses.where('attemptId').equals(attemptId).toArray() : Promise.resolve([] as PracticeResponse[]), [attemptId], [] as PracticeResponse[]) ?? [];
  const answeredCount = savedResponses.length;
  const currentResponse = savedResponses.find((response) => response.questionId === current?.id);
  const bookmarked = useLiveQuery(() => current ? db.bookmarks.get(`bookmark:local-demo:${current.id}`) : Promise.resolve(undefined), [current?.id], undefined);

  useEffect(() => {
    const response = savedResponses.find((item) => item.questionId === current?.id);
    setSelected(response?.selectedIndex);
    setSubmitted(Boolean(response));
  }, [current?.id, savedResponses]);

  useEffect(() => {
    if (selectedExam && sessionMode && questions.length && !attemptId && !finished) {
      void createAttempt(selectedExam.id).then((attempt) => { setAttemptId(attempt.id); setSecondsLeft(selectedExam.durationMinutes * 60); });
    }
  }, [selectedExam?.id, sessionMode, questions.length, attemptId, finished]);

  useEffect(() => {
    if (sessionMode !== 'exam' || !selectedExam?.durationMinutes || !attemptId || finished || secondsLeft <= 0) return;
    const timer = window.setInterval(() => setSecondsLeft((value) => Math.max(0, value - 1)), 1000);
    return () => window.clearInterval(timer);
  }, [sessionMode, selectedExam?.durationMinutes, attemptId, finished, secondsLeft]);

  useEffect(() => {
    if (sessionMode === 'exam' && selectedExam?.durationMinutes && attemptId && secondsLeft === 0 && questions.length && !finished) {
      void completeAttempt(attemptId, score, questions.length);
      setFinished(true);
    }
  }, [sessionMode, selectedExam?.durationMinutes, attemptId, secondsLeft, questions.length, finished, score]);

  const progress = useMemo(() => questions.length ? ((currentIndex + (submitted ? 1 : 0)) / questions.length) * 100 : 0, [currentIndex, questions.length, submitted]);
  const submitAnswer = async () => {
    if (!current || selected === undefined || !attemptId || submitted) return;
    const previousCorrect = currentResponse?.isCorrect ?? false;
    const answerResult = await answerQuestion(attemptId, current, selected);
    const nowCorrect = answerResult === true;
    if (previousCorrect !== nowCorrect) setScore((value) => value + (nowCorrect ? 1 : -1));
    setSubmitted(true);
  };
  const nextQuestion = () => {
    if (currentIndex >= questions.length - 1) {
      if (attemptId) void completeAttempt(attemptId, score, questions.length);
      setFinished(true);
    } else setCurrentIndex((value) => value + 1);
  };
  const switchMode = (mode: SessionMode) => {
    setAttemptId(undefined);
    setCurrentIndex(0);
    setSelected(undefined);
    setSubmitted(false);
    setScore(0);
    setFinished(false);
    setSecondsLeft(0);
    setSearchParams({ exam: selectedExam?.id ?? '', mode });
  };
  const restart = () => {
    setAttemptId(undefined);
    setCurrentIndex(0);
    setSelected(undefined);
    setSubmitted(false);
    setScore(0);
    setFinished(false);
    setSecondsLeft(0);
  };

  if (!selectedExam) return <PracticeChooser subjects={subjects} exams={exams} onChoose={(examId) => setSearchParams({ exam: examId })} />;
  if (!questions.length) return <div className="page inner-page"><button className="back-link" onClick={() => setSearchParams({})}><ArrowLeft size={16} /> Choose another test</button><div className="empty-state"><p className="eyebrow">{selectedSubject?.name} · {selectedExam.year}</p><h1>Practice content is not imported yet.</h1><p className="muted">This year is listed in the library, but its local questions are still waiting for an exam package import.</p></div></div>;

  if (!sessionMode) return <div className="page inner-page practice-mode-chooser">
    <button className="back-link" onClick={() => setSearchParams({})}><ArrowLeft size={16} /> Choose another test</button>
    <header className="inner-header"><div><p className="eyebrow">{selectedSubject?.name} · {selectedExam.year}</p><h1>Choose a mode</h1><p className="muted">{selectedExam.title} · {selectedExam.questionCount} questions</p></div></header>
    <div className="practice-mode-grid">
      <button className="practice-mode-card practice-mode-card-practice" onClick={() => switchMode('practice')}>
        <span className="practice-mode-icon"><BookOpen size={20} /></span><strong>Practice mode</strong>
        <p>Answer one question at a time and see the correct answer and explanation immediately. No timer.</p>
        <span className="practice-category-cta">Start practice <ArrowRight size={15} /></span>
      </button>
      <button className="practice-mode-card practice-mode-card-exam" onClick={() => switchMode('exam')}>
        <span className="practice-mode-icon"><Clock3 size={20} /></span><strong>Exam mode</strong>
        <p>Complete the paper without answer feedback during the attempt. Your score appears when you finish.{selectedExam.durationMinutes > 0 ? ` Timer: ${selectedExam.durationMinutes} minutes.` : ' Untimed; no duration is specified in the source paper.'}</p>
        <span className="practice-category-cta">Start exam <ArrowRight size={15} /></span>
      </button>
    </div>
  </div>;

  if (finished) return <div className="page inner-page practice-result">
    <div className="result-icon"><CheckCircle2 size={42} /></div><p className="eyebrow">{sessionMode === 'exam' ? 'Exam complete' : 'Practice complete'}</p><h1>{score} / {questions.length}</h1>
    <p className="muted">Your result was saved locally. {sessionMode === 'exam' && selectedExam.durationMinutes > 0 && secondsLeft === 0 ? 'The timer reached zero.' : 'Nice work.'}</p>
    <div className="result-actions"><button className="primary-button" onClick={restart}><RotateCcw size={17} /> Try again</button><button className="secondary-button" onClick={() => switchMode(sessionMode === 'exam' ? 'practice' : 'exam')}>{sessionMode === 'exam' ? 'Practice with explanations' : 'Try exam mode'}</button></div>
  </div>;

  return <div className="page inner-page practice-page">
    <button type="button" className="back-link practice-top-back practice-history-back" aria-label="Go back" title="Go back" onClick={() => navigate(-1)}><ArrowLeft size={18} /></button>
    <header className="practice-header"><div><p className="eyebrow">{selectedSubject?.name} · {selectedExam.year} · {sessionMode === 'exam' ? 'Exam mode' : 'Practice mode'}</p><h1>{sessionMode === 'exam' ? 'Exam' : 'Practice test'}</h1></div><span className={`timer-pill ${sessionMode === 'exam' && selectedExam.durationMinutes > 0 && secondsLeft < 60 ? 'timer-warning' : ''}`}>{sessionMode === 'exam' && selectedExam.durationMinutes > 0 ? <><Clock3 size={15} />{formatTime(secondsLeft)}</> : 'Untimed'}</span></header>
    <div className="practice-progress"><div className="progress-track"><div className="progress-fill" style={{ width: `${progress}%` }} /></div><span>{Math.min(currentIndex + (submitted ? 1 : 0), questions.length)} of {questions.length}</span></div>
    {current && <article className="question-card">
      <div className="question-meta"><span>Question {current.order}</span><button className={`bookmark-button ${bookmarked ? 'bookmarked' : ''}`} aria-label={bookmarked ? 'Remove bookmark' : 'Bookmark question'} onClick={() => void toggleBookmark('local-demo', current.id)}><Star size={18} fill={bookmarked ? 'currentColor' : 'none'} /></button></div>
      <h2>{current.prompt}</h2>{current.figure && <img className="question-figure" src={current.figure} alt={`Figure for question ${current.order}`} />}
      <div className="answer-list">{current.options.map((option, index) => <button key={option} className={`answer-option ${selected === index ? 'selected' : ''} ${sessionMode === 'practice' && submitted && current.answerIndex !== null && index === current.answerIndex ? 'correct' : ''} ${sessionMode === 'practice' && submitted && current.answerIndex !== null && selected === index && index !== current.answerIndex ? 'incorrect' : ''}`} onClick={() => { setSelected(index); if (sessionMode === 'exam') setSubmitted(false); }} disabled={sessionMode === 'practice' && submitted}>
        <span className="option-letter">{String.fromCharCode(65 + index)}</span>{option}{sessionMode === 'practice' && submitted && current.answerIndex !== null && index === current.answerIndex && <CheckCircle2 size={18} />}
      </button>)}</div>
      {sessionMode === 'practice' && submitted && current.answerIndex !== null && <div className={`explanation ${selected === current.answerIndex ? 'correct' : 'incorrect'}`}><strong>{selected === current.answerIndex ? 'Correct answer' : 'Review this one'}</strong><p>{current.explanation}</p></div>}
    </article>}
    <div className="practice-actions"><button className="secondary-button" onClick={() => setCurrentIndex((value) => Math.max(0, value - 1))} disabled={currentIndex === 0 || (selected !== undefined && !submitted)}><ArrowLeft size={17} /> Previous</button>
      {submitted ? <button className="primary-button" onClick={nextQuestion}>{currentIndex === questions.length - 1 ? sessionMode === 'exam' ? 'Finish exam' : 'Finish practice' : 'Next question'} <ArrowRight size={17} /></button> : <button className="primary-button" onClick={submitAnswer} disabled={selected === undefined}>{sessionMode === 'exam' ? 'Save answer' : 'Check answer'} <CheckCircle2 size={17} /></button>}
    </div>
    <p className="save-note"><Save size={14} /> Answer saved on this device first · {answeredCount} saved</p>
  </div>;
}
