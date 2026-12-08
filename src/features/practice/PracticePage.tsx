import { useEffect, useMemo, useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { ArrowLeft, ArrowRight, CheckCircle2, Clock3, RotateCcw, Save, Star } from 'lucide-react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { completeAttempt, createAttempt, db, toggleBookmark, type Exam, type Question, type Subject } from '@/db/schema';
import { answerQuestion, loadPracticeQuestions } from './practice-data';
import { IconBadge } from '@/components/IconBadge';

function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60).toString().padStart(2, '0');
  const remaining = (seconds % 60).toString().padStart(2, '0');
  return `${minutes}:${remaining}`;
}

function PracticeChooser({ subjects, exams, onChoose }: { subjects: Subject[]; exams: Exam[]; onChoose: (examId: string) => void }) {
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>();
  const selectedSubject = subjects.find((subject) => subject.id === selectedSubjectId);
  const subjectExams = exams.filter((exam) => exam.subjectId === selectedSubjectId).sort((a, b) => b.year - a.year);

  if (selectedSubject) return <div className="page inner-page practice-chooser"><header className="inner-header"><div><p className="eyebrow">{selectedSubject.name} practice</p><h1>Choose an exam set</h1><p className="muted">Select a year to begin a focused practice session.</p></div></header><button className="back-link" onClick={() => setSelectedSubjectId(undefined)}><ArrowLeft size={16} /> All subjects</button><div className="practice-exam-list">{subjectExams.length ? subjectExams.map((exam) => <button className={`practice-exam-row subject-choice-${selectedSubject.slug}`} key={exam.id} onClick={() => onChoose(exam.id)}><span className="practice-exam-icon"><IconBadge name={selectedSubject.icon as 'calculator'} color={selectedSubject.color} size="small" /></span><span className="practice-exam-copy"><strong>{exam.title}</strong><small>{exam.year} · {exam.questionCount} questions · {exam.durationMinutes > 0 ? `${exam.durationMinutes} min` : 'Untimed'}</small></span><span className="practice-exam-action"><ArrowRight size={17} /></span></button>) : <div className="empty-state"><p className="eyebrow">No exam sets yet</p><h2>More {selectedSubject.name} papers are coming.</h2></div>}</div></div>;

  return <div className="page inner-page practice-chooser"><header className="inner-header"><div><p className="eyebrow">Practice library</p><h1>Choose a subject</h1><p className="muted">Tap a subject to browse its exam years.</p></div></header><div className="practice-category-grid">{subjects.map((subject) => { const subjectExams = exams.filter((exam) => exam.subjectId === subject.id); return <button className={`practice-category-card subject-choice-${subject.slug}`} key={subject.id} onClick={() => setSelectedSubjectId(subject.id)}><span className="practice-category-heading"><IconBadge name={subject.icon as 'calculator'} color={subject.color} size="large" /><span><strong>{subject.name}</strong><small>{subjectExams.length ? `${subjectExams.length} exam ${subjectExams.length === 1 ? 'set' : 'sets'} available` : 'Coming soon'}</small></span></span><span className="practice-category-cta">Browse exam years <ArrowRight size={15} /></span></button>; })}</div></div>;
}

export function PracticePage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const subjects = useLiveQuery(() => db.subjects.toArray(), [], []) ?? [];
  const exams = useLiveQuery(() => db.exams.toArray(), [], []) ?? [];
  const requestedExamId = searchParams.get('exam');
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
  const bookmarked = useLiveQuery(() => current ? db.bookmarks.get(`bookmark:local-demo:${current.id}`) : Promise.resolve(undefined), [current?.id], undefined);
  const answeredCount = useLiveQuery(() => attemptId ? db.responses.where('attemptId').equals(attemptId).count() : Promise.resolve(0), [attemptId], 0) ?? 0;

  useEffect(() => {
    if (selectedExam && questions.length && !attemptId && !finished) {
      void createAttempt(selectedExam.id).then((attempt) => { setAttemptId(attempt.id); setSecondsLeft(selectedExam.durationMinutes * 60); });
    }
  }, [selectedExam?.id, questions.length, attemptId, finished]);

  useEffect(() => {
    if (!attemptId || finished || secondsLeft <= 0) return;
    const timer = window.setInterval(() => setSecondsLeft((value) => Math.max(0, value - 1)), 1000);
    return () => window.clearInterval(timer);
  }, [attemptId, finished, secondsLeft]);

  useEffect(() => {
    if (selectedExam?.durationMinutes && attemptId && secondsLeft === 0 && questions.length && !finished) { void completeAttempt(attemptId, score, questions.length); setFinished(true); }
  }, [selectedExam?.durationMinutes, attemptId, secondsLeft, questions.length, finished, score]);

  const progress = useMemo(() => questions.length ? ((currentIndex + (submitted ? 1 : 0)) / questions.length) * 100 : 0, [currentIndex, questions.length, submitted]);
  const submitAnswer = async () => { if (!current || selected === undefined || !attemptId || submitted) return; const correct = await answerQuestion(attemptId, current, selected); if (correct) setScore((value) => value + 1); setSubmitted(true); };
  const nextQuestion = () => { if (currentIndex >= questions.length - 1) { if (attemptId) void completeAttempt(attemptId, score, questions.length); setFinished(true); } else { setCurrentIndex((value) => value + 1); setSelected(undefined); setSubmitted(false); } };
  const restart = () => { setSearchParams({ exam: selectedExam?.id ?? '' }); setAttemptId(undefined); setCurrentIndex(0); setSelected(undefined); setSubmitted(false); setScore(0); setFinished(false); setSecondsLeft(0); };

  if (!selectedExam) return <PracticeChooser subjects={subjects} exams={exams} onChoose={(examId) => setSearchParams({ exam: examId })} />;
  if (!questions.length) return <div className="page inner-page"><button className="back-link" onClick={() => setSearchParams({})}><ArrowLeft size={16} /> Choose another test</button><div className="empty-state"><p className="eyebrow">{selectedSubject?.name} · {selectedExam.year}</p><h1>Practice content is not imported yet.</h1><p className="muted">This year is listed in the library, but its local questions are still waiting for an exam package import.</p></div></div>;
  if (finished) return <div className="page inner-page practice-result"><div className="result-icon"><CheckCircle2 size={42} /></div><p className="eyebrow">Practice complete</p><h1>{score} / {questions.length}</h1><p className="muted">Your result was saved locally. {selectedExam.durationMinutes > 0 && secondsLeft === 0 ? 'The timer reached zero.' : 'Nice work.'}</p><div className="result-actions"><button className="primary-button" onClick={restart}><RotateCcw size={17} /> Try again</button><button className="secondary-button"><Save size={17} /> Review later</button></div></div>;

  return <div className="page inner-page practice-page">
    <button type="button" className="back-link practice-top-back practice-history-back" aria-label="Go back" title="Go back" onClick={() => navigate(-1)}><ArrowLeft size={18} /></button>
    <header className="practice-header"><div><p className="eyebrow">{selectedSubject?.name} · {selectedExam.year}</p><h1>Practice test</h1></div><span className={`timer-pill ${selectedExam.durationMinutes > 0 && secondsLeft < 60 ? 'timer-warning' : ''}`}>{selectedExam.durationMinutes > 0 && <Clock3 size={15} />}{selectedExam.durationMinutes > 0 ? formatTime(secondsLeft) : 'Untimed'}</span></header>
    <div className="practice-progress"><div className="progress-track"><div className="progress-fill" style={{ width: `${progress}%` }} /></div><span>{Math.min(currentIndex + (submitted ? 1 : 0), questions.length)} of {questions.length}</span></div>
    {current && <article className="question-card"><div className="question-meta"><span>Question {current.order}</span><button className={`bookmark-button ${bookmarked ? 'bookmarked' : ''}`} aria-label={bookmarked ? 'Remove bookmark' : 'Bookmark question'} onClick={() => void toggleBookmark('local-demo', current.id)}><Star size={18} fill={bookmarked ? 'currentColor' : 'none'} /></button></div><h2>{current.prompt}</h2>{current.figure && <img className="question-figure" src={current.figure} alt={`Figure for question ${current.order}`} /> }<div className="answer-list">{current.options.map((option, index) => <button key={option} className={`answer-option ${selected === index ? 'selected' : ''} ${submitted && current.answerIndex !== null && index === current.answerIndex ? 'correct' : ''} ${submitted && current.answerIndex !== null && selected === index && index !== current.answerIndex ? 'incorrect' : ''}`} onClick={() => setSelected(index)} disabled={submitted}><span className="option-letter">{String.fromCharCode(65 + index)}</span>{option}{submitted && current.answerIndex !== null && index === current.answerIndex && <CheckCircle2 size={18} />}</button>)}</div>{submitted && current.answerIndex !== null && <div className={`explanation ${selected === current.answerIndex ? 'correct' : 'incorrect'}`}><strong>{selected === current.answerIndex ? 'Correct answer' : 'Review this one'}</strong><p>{current.explanation}</p></div>}</article>}
    <div className="practice-actions"><button className="secondary-button" onClick={() => setCurrentIndex((value) => Math.max(0, value - 1))} disabled={currentIndex === 0}><ArrowLeft size={17} /> Previous</button>{submitted ? <button className="primary-button" onClick={nextQuestion}>{currentIndex === questions.length - 1 ? 'Finish test' : 'Next question'} <ArrowRight size={17} /></button> : <button className="primary-button" onClick={submitAnswer} disabled={selected === undefined}>Save answer <CheckCircle2 size={17} /></button>}</div><p className="save-note"><Save size={14} /> Answer saved on this device first · {answeredCount} saved</p>
  </div>;
}
