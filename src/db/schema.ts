import Dexie, { type Table } from 'dexie';
import { physics2018Packages } from './physics-2018';
import { biology2017Packages } from './biology-2017';
import { biology2018Packages } from './biology-2018';
import { sat2017Packages } from './sat-2017';
import { sat2018Packages } from './sat-2018';
import { chemistry2018Packages } from './chemistry-2018';
import { chemistry2017Packages } from './chemistry-2017';
import { mathematics2017Packages } from './math-2017';
import { mathematics2018Packages } from './math-2018';
import { english2018Packages } from './english-2018';

export type SyncState = 'synced' | 'pending' | 'failed';

export interface StudentProfile {
  id: string;
  displayName: string;
  grade: string;
  goal: string;
  streak: number;
  avatarColor: string;
  localOnly: boolean;
  updatedAt: number;
}

export interface Subject {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  color: string;
  icon: string;
  completedPercent: number;
  updatedAt: number;
}

export interface Exam {
  id: string;
  subjectId: string;
  title: string;
  year: number;
  questionCount: number;
  durationMinutes: number;
  packageVersion: string;
  downloaded: boolean;
  updatedAt: number;
}

export interface Question {
  id: string;
  examId: string;
  order: number;
  prompt: string;
  options: string[];
  answerIndex: number | null;
  explanation: string;
  figure?: string;
}

export interface Attempt {
  id: string;
  profileId: string;
  examId: string;
  startedAt: number;
  completedAt?: number;
  score: number;
  total: number;
  syncState: SyncState;
  updatedAt: number;
}

export interface Response {
  id: string;
  attemptId: string;
  questionId: string;
  selectedIndex: number;
  isCorrect: boolean;
  answeredAt: number;
  syncState: SyncState;
}

export interface Bookmark {
  id: string;
  profileId: string;
  questionId: string;
  createdAt: number;
}

export interface SyncQueueItem {
  id: string;
  entity: 'attempt' | 'response' | 'bookmark' | 'profile';
  entityId: string;
  operation: 'upsert' | 'delete';
  status: 'pending' | 'failed';
  retryCount: number;
  lastError?: string;
  updatedAt: number;
}

export interface DownloadRecord {
  id: string;
  kind: 'exam-package' | 'video';
  label: string;
  version: string;
  status: 'ready' | 'available' | 'downloading';
  sizeLabel: string;
  updatedAt: number;
}

class PrepwiseDatabase extends Dexie {
  profiles!: Table<StudentProfile, string>;
  subjects!: Table<Subject, string>;
  exams!: Table<Exam, string>;
  questions!: Table<Question, string>;
  attempts!: Table<Attempt, string>;
  responses!: Table<Response, string>;
  bookmarks!: Table<Bookmark, string>;
  syncQueue!: Table<SyncQueueItem, string>;
  downloads!: Table<DownloadRecord, string>;

  constructor() {
    super('prepwise-local');
    this.version(1).stores({
      profiles: 'id, updatedAt',
      subjects: 'id, slug, updatedAt',
      exams: 'id, subjectId, year, downloaded, updatedAt',
      questions: 'id, examId, order',
      attempts: 'id, profileId, examId, startedAt, syncState, updatedAt',
      responses: 'id, attemptId, questionId, syncState',
      bookmarks: 'id, profileId, questionId',
      syncQueue: 'id, entity, entityId, status, updatedAt',
      downloads: 'id, kind, status, updatedAt',
    });
  }
}

export const db = new PrepwiseDatabase();

const demoProfile: StudentProfile = {
  id: 'local-demo',
  displayName: 'Henok',
  grade: 'Grade 12',
  goal: 'Score 90%+ in the Matric Exam',
  streak: 7,
  avatarColor: '#2667f5',
  localOnly: true,
  updatedAt: Date.now(),
};

const demoSubjects: Subject[] = [
  { id: 'sat', slug: 'sat', name: 'SAT', shortName: 'SAT', color: '#e45b5b', icon: 'graduationCap', completedPercent: 0, updatedAt: Date.now() },
  { id: 'math', slug: 'mathematics', name: 'Mathematics', shortName: 'Maths', color: '#2f6bff', icon: 'calculator', completedPercent: 72, updatedAt: Date.now() },
  { id: 'physics', slug: 'physics', name: 'Physics', shortName: 'Physics', color: '#8d55ff', icon: 'atom', completedPercent: 48, updatedAt: Date.now() },
  { id: 'chemistry', slug: 'chemistry', name: 'Chemistry', shortName: 'Chem', color: '#17be83', icon: 'flask', completedPercent: 61, updatedAt: Date.now() },
  { id: 'biology', slug: 'biology', name: 'Biology', shortName: 'Bio', color: '#ff961f', icon: 'dna', completedPercent: 36, updatedAt: Date.now() },
  { id: 'english', slug: 'english', name: 'English', shortName: 'English', color: '#10b9a4', icon: 'globe', completedPercent: 54, updatedAt: Date.now() },
];

const subjectRank: Record<string, number> = {
  sat: 0,
  math: 1,
  physics: 2,
  chemistry: 3,
  biology: 4,
  english: 5,
};

export function orderSubjects(subjects: Subject[]) {
  return [...subjects].sort((a, b) => (subjectRank[a.id] ?? 999) - (subjectRank[b.id] ?? 999));
}

// These IDs belonged to demo fixtures rather than released exam packages. Keep
// their IDs here so upgrades also clean browsers that already seeded them.
const obsoleteExamIds: string[] = [
  'math-2025-p1',
  'math-2024-p1',
  'physics-2025-p1',
  'chemistry-2025-p1',
];
const obsoleteQuestionIds: string[] = ['q-math-1', 'q-math-2', 'q-math-3'];
const obsoleteDownloadIds: string[] = ['download-math-2025'];

async function removeObsoleteFixtures() {
  await db.transaction(
    'rw',
    [db.exams, db.questions, db.attempts, db.responses, db.bookmarks, db.syncQueue, db.downloads],
    async () => {
      const examQuestions = await db.questions.where('examId').anyOf(obsoleteExamIds).toArray();
      const fixtureQuestions = await db.questions.where('id').anyOf(obsoleteQuestionIds).toArray();
      const questionIds = [...new Set([...examQuestions, ...fixtureQuestions].map((question) => question.id))];
      const attempts = await db.attempts.where('examId').anyOf(obsoleteExamIds).toArray();
      const attemptIds = attempts.map((attempt) => attempt.id);
      const attemptIdSet = new Set(attemptIds);
      const responseById = new Map<string, Response>();

      if (attemptIds.length) {
        const responses = await db.responses.where('attemptId').anyOf(attemptIds).toArray();
        responses.forEach((response) => responseById.set(response.id, response));
      }
      if (questionIds.length) {
        const responses = await db.responses.where('questionId').anyOf(questionIds).toArray();
        responses.forEach((response) => responseById.set(response.id, response));
      }
      const responseIds = new Set(responseById.keys());
      const bookmarkById = new Map<string, Bookmark>();
      if (questionIds.length) {
        const bookmarks = await db.bookmarks.where('questionId').anyOf(questionIds).toArray();
        bookmarks.forEach((bookmark) => bookmarkById.set(bookmark.id, bookmark));
      }
      const bookmarkIds = [...bookmarkById.keys()];
      const bookmarkIdSet = new Set(bookmarkIds);
      const staleQueueItems = (await db.syncQueue.toArray()).filter((item) =>
        (item.entity === 'attempt' && attemptIdSet.has(item.entityId))
        || (item.entity === 'response' && responseIds.has(item.entityId))
        || (item.entity === 'bookmark' && bookmarkIdSet.has(item.entityId)),
      );

      await db.questions.bulkDelete(questionIds);
      await db.exams.bulkDelete(obsoleteExamIds);
      await db.attempts.bulkDelete(attemptIds);
      await db.responses.bulkDelete([...responseIds]);
      await db.bookmarks.bulkDelete(bookmarkIds);
      await db.downloads.bulkDelete(obsoleteDownloadIds);
      await db.syncQueue.bulkDelete(staleQueueItems.map((item) => item.id));
    },
  );
}

export async function seedDemoData() {
  await removeObsoleteFixtures();
  const profile = await db.profiles.get(demoProfile.id);
  if (!profile) await db.profiles.add(demoProfile);
  if ((await db.subjects.count()) === 0) {
    await db.subjects.bulkAdd(demoSubjects);
  } else {
    const satSubject = demoSubjects.find((subject) => subject.id === 'sat');
    if (satSubject && !(await db.subjects.get(satSubject.id))) await db.subjects.put(satSubject);
  }
  const physicsSubject = demoSubjects.find((subject) => subject.id === 'physics');
  if (physicsSubject) await db.subjects.put(physicsSubject);
  const biologySubject = demoSubjects.find((subject) => subject.id === 'biology');
  if (biologySubject) await db.subjects.put(biologySubject);
  await db.questions.where('examId').equals('physics-2018-combined').delete();
  await db.exams.delete('physics-2018-combined');
  for (const [examId, packageData] of Object.entries(physics2018Packages)) {
    await db.exams.put({ id: examId, subjectId: 'physics', title: packageData.title, year: packageData.year, questionCount: packageData.questions.length, durationMinutes: packageData.durationMinutes, packageVersion: '2018.1', downloaded: true, updatedAt: Date.now() });
    await db.questions.bulkPut(packageData.questions.map((question, index) => ({ id: `${examId}-q-${question.sourceNumber}`, examId, order: index + 1, prompt: question.prompt, options: question.options, answerIndex: null, explanation: '', figure: question.figure })));
  }
  for (const [examId, packageData] of Object.entries(biology2018Packages)) {
    await db.exams.put({ id: examId, subjectId: 'biology', title: packageData.title, year: packageData.year, questionCount: packageData.questions.length, durationMinutes: packageData.durationMinutes, packageVersion: '2018.1', downloaded: true, updatedAt: Date.now() });
    await db.questions.bulkPut(packageData.questions.map((question, index) => ({ id: `${examId}-q-${question.sourceNumber}`, examId, order: index + 1, prompt: question.prompt, options: question.options, answerIndex: question.answerIndex, explanation: question.explanation, figure: question.figure })));
  }
  for (const [examId, packageData] of Object.entries(biology2017Packages)) {
    await db.exams.put({ id: examId, subjectId: 'biology', title: packageData.title, year: packageData.year, questionCount: packageData.questions.length, durationMinutes: packageData.durationMinutes, packageVersion: '2017.1', downloaded: true, updatedAt: Date.now() });
    await db.questions.bulkPut(packageData.questions.map((question, index) => ({ id: `${examId}-q-${question.sourceNumber}`, examId, order: index + 1, prompt: question.prompt, options: question.options, answerIndex: question.answerIndex, explanation: question.explanation, figure: question.figure })));
  }
  for (const [examId, packageData] of Object.entries(sat2018Packages)) {
    await db.exams.put({ id: examId, subjectId: 'sat', title: packageData.title, year: packageData.year, questionCount: packageData.questions.length, durationMinutes: packageData.durationMinutes, packageVersion: '2018.1', downloaded: true, updatedAt: Date.now() });
    await db.questions.bulkPut(packageData.questions.map((question, index) => ({ id: `${examId}-q-${question.sourceNumber}`, examId, order: index + 1, prompt: question.prompt, options: question.options, answerIndex: question.answerIndex, explanation: question.explanation, figure: question.figure })));
  }
  for (const [examId, packageData] of Object.entries(sat2017Packages)) {
    await db.exams.put({ id: examId, subjectId: 'sat', title: packageData.title, year: packageData.year, questionCount: packageData.questions.length, durationMinutes: packageData.durationMinutes, packageVersion: '2017.1', downloaded: true, updatedAt: Date.now() });
    await db.questions.bulkPut(packageData.questions.map((question, index) => ({ id: `${examId}-q-${question.sourceNumber}`, examId, order: index + 1, prompt: question.prompt, options: question.options, answerIndex: question.answerIndex, explanation: question.explanation, figure: question.figure })));
  }
  for (const [examId, packageData] of Object.entries(chemistry2018Packages)) {
    await db.exams.put({ id: examId, subjectId: 'chemistry', title: packageData.title, year: packageData.year, questionCount: packageData.questions.length, durationMinutes: packageData.durationMinutes, packageVersion: '2018.1', downloaded: true, updatedAt: Date.now() });
    await db.questions.bulkPut(packageData.questions.map((question, index) => ({ id: `${examId}-q-${question.sourceNumber}`, examId, order: index + 1, prompt: question.prompt, options: question.options, answerIndex: question.answerIndex, explanation: question.explanation, figure: question.figure })));
  }
  for (const [examId, packageData] of Object.entries(chemistry2017Packages)) {
    await db.exams.put({ id: examId, subjectId: 'chemistry', title: packageData.title, year: packageData.year, questionCount: packageData.questions.length, durationMinutes: packageData.durationMinutes, packageVersion: '2017.1', downloaded: true, updatedAt: Date.now() });
    await db.questions.bulkPut(packageData.questions.map((question, index) => ({ id: `${examId}-q-${question.sourceNumber}`, examId, order: index + 1, prompt: question.prompt, options: question.options, answerIndex: question.answerIndex, explanation: question.explanation, figure: question.figure })));
  }
  for (const [examId, packageData] of Object.entries(mathematics2017Packages)) {
    await db.exams.put({ id: examId, subjectId: 'math', title: packageData.title, year: packageData.year, questionCount: packageData.questions.length, durationMinutes: packageData.durationMinutes, packageVersion: '2017.2', downloaded: true, updatedAt: Date.now() });
    await db.questions.bulkPut(packageData.questions.map((question, index) => ({ id: `${examId}-q-${question.sourceNumber}`, examId, order: index + 1, prompt: question.prompt, options: question.options, answerIndex: question.answerIndex, explanation: question.explanation, figure: question.figure })));
  }
  for (const [examId, packageData] of Object.entries(mathematics2018Packages)) {
    await db.exams.put({ id: examId, subjectId: 'math', title: packageData.title, year: packageData.year, questionCount: packageData.questions.length, durationMinutes: packageData.durationMinutes, packageVersion: '2018.1', downloaded: true, updatedAt: Date.now() });
    await db.questions.bulkPut(packageData.questions.map((question, index) => ({ id: `${examId}-q-${question.sourceNumber}`, examId, order: index + 1, prompt: question.prompt, options: question.options, answerIndex: question.answerIndex, explanation: question.explanation, figure: question.figure })));
  }
  for (const [examId, packageData] of Object.entries(english2018Packages)) {
    await db.exams.put({ id: examId, subjectId: 'english', title: packageData.title, year: packageData.year, questionCount: packageData.questions.length, durationMinutes: packageData.durationMinutes, packageVersion: '2018.1', downloaded: true, updatedAt: Date.now() });
    await db.questions.bulkPut(packageData.questions.map((question, index) => ({ id: `${examId}-q-${question.sourceNumber}`, examId, order: index + 1, prompt: question.prompt, options: question.options, answerIndex: question.answerIndex, explanation: question.explanation, figure: question.figure })));
  }
  if ((await db.downloads.count()) === 0) {
    await db.downloads.bulkAdd([
      { id: 'download-video-functions', kind: 'video', label: 'Functions: quick revision', version: '720p', status: 'available', sizeLabel: '38 MB', updatedAt: Date.now() },
    ]);
  }
}

export async function recordResponse(input: Omit<Response, 'id' | 'answeredAt' | 'syncState'>) {
  const response: Response = {
    ...input,
    id: `${input.attemptId}:${input.questionId}`,
    answeredAt: Date.now(),
    syncState: 'pending',
  };
  await db.responses.put(response);
  await db.syncQueue.put({
    id: `response:${response.id}`,
    entity: 'response',
    entityId: response.id,
    operation: 'upsert',
    status: 'pending',
    retryCount: 0,
    updatedAt: Date.now(),
  });
}

export async function createAttempt(examId: string, profileId = demoProfile.id) {
  const attempt: Attempt = {
    id: `attempt:${profileId}:${examId}:${Date.now()}`,
    profileId,
    examId,
    startedAt: Date.now(),
    score: 0,
    total: 0,
    syncState: 'pending',
    updatedAt: Date.now(),
  };
  await db.attempts.put(attempt);
  await db.syncQueue.put({ id: `attempt:${attempt.id}`, entity: 'attempt', entityId: attempt.id, operation: 'upsert', status: 'pending', retryCount: 0, updatedAt: Date.now() });
  return attempt;
}

export async function completeAttempt(attemptId: string, score: number, total: number) {
  const now = Date.now();
  await db.transaction('rw', db.attempts, db.syncQueue, async () => {
    await db.attempts.update(attemptId, { score, total, completedAt: now, syncState: 'pending', updatedAt: now });
    await db.syncQueue.put({ id: `attempt:${attemptId}`, entity: 'attempt', entityId: attemptId, operation: 'upsert', status: 'pending', retryCount: 0, updatedAt: now });
  });
}

export async function toggleBookmark(profileId: string, questionId: string) {
  const id = `bookmark:${profileId}:${questionId}`;
  const existing = await db.bookmarks.get(id);
  if (existing) {
    await db.bookmarks.delete(id);
    return false;
  }
  await db.bookmarks.put({ id, profileId, questionId, createdAt: Date.now() });
  return true;
}
