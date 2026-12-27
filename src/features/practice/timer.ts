import type { Exam } from '@/db/schema';

export const QUESTION_TIME_SECONDS = 60;
export const MATHEMATICS_QUESTION_TIME_SECONDS = 120;

export function getQuestionTimeSeconds(exam: Pick<Exam, 'subjectId'>) {
  return exam.subjectId === 'math' ? MATHEMATICS_QUESTION_TIME_SECONDS : QUESTION_TIME_SECONDS;
}

export function getExamDurationSeconds(exam: Pick<Exam, 'subjectId'>, questionCount: number) {
  return Math.max(0, questionCount) * getQuestionTimeSeconds(exam);
}

export function formatExamDuration(exam: Exam) {
  const durationSeconds = getExamDurationSeconds(exam, exam.questionCount);
  if (!durationSeconds) return 'Untimed';
  return `${Math.round(durationSeconds / 60)} min`;
}
