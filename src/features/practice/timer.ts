import type { Exam } from '@/db/schema';

export const QUESTION_TIME_SECONDS = 60;
export const MATHEMATICS_QUESTION_TIME_SECONDS = 120;

export function getQuestionTimeSeconds(exam: Pick<Exam, 'subjectId'>) {
  return exam.subjectId === 'math' ? MATHEMATICS_QUESTION_TIME_SECONDS : QUESTION_TIME_SECONDS;
}

export function formatExamTiming(exam: Pick<Exam, 'subjectId' | 'questionCount'>) {
  if (!exam.questionCount) return 'Untimed';
  return `${getQuestionTimeSeconds(exam) / 60} min/question`;
}
