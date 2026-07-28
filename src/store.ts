// localStorage 数据访问层
import type {
  Subject,
  Chapter,
  Question,
  AnswerRecord,
  ChapterStat,
} from './types'
import { seedData } from './seed'

const KEYS = {
  subjects: 'quiz.subjects',
  chapters: 'quiz.chapters',
  questions: 'quiz.questions',
  records: 'quiz.records',
  seeded: 'quiz.seeded',
}

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

function write(key: string, value: unknown) {
  localStorage.setItem(key, JSON.stringify(value))
}

export function uid(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8)
}

/** 首次使用时写入示例题库 */
export function ensureSeeded() {
  if (localStorage.getItem(KEYS.seeded)) return
  const { subjects, chapters, questions } = seedData()
  write(KEYS.subjects, subjects)
  write(KEYS.chapters, chapters)
  write(KEYS.questions, questions)
  localStorage.setItem(KEYS.seeded, '1')
}

// ---------- Subject ----------
export function getSubjects(): Subject[] {
  return read<Subject[]>(KEYS.subjects, [])
}

export function saveSubject(s: Subject) {
  const list = getSubjects()
  const i = list.findIndex((x) => x.id === s.id)
  if (i >= 0) list[i] = s
  else list.push(s)
  write(KEYS.subjects, list)
}

export function deleteSubject(id: string) {
  write(KEYS.subjects, getSubjects().filter((x) => x.id !== id))
  const chapters = getChapters().filter((c) => c.subjectId === id)
  chapters.forEach((c) => deleteChapter(c.id))
}

// ---------- Chapter ----------
export function getChapters(subjectId?: string): Chapter[] {
  const list = read<Chapter[]>(KEYS.chapters, [])
  const filtered = subjectId ? list.filter((c) => c.subjectId === subjectId) : list
  return filtered.sort((a, b) => a.order - b.order)
}

export function saveChapter(c: Chapter) {
  const list = read<Chapter[]>(KEYS.chapters, [])
  const i = list.findIndex((x) => x.id === c.id)
  if (i >= 0) list[i] = c
  else list.push(c)
  write(KEYS.chapters, list)
}

export function deleteChapter(id: string) {
  write(KEYS.chapters, read<Chapter[]>(KEYS.chapters, []).filter((x) => x.id !== id))
  const qids = getQuestions(id).map((q) => q.id)
  write(KEYS.questions, read<Question[]>(KEYS.questions, []).filter((q) => q.chapterId !== id))
  write(KEYS.records, getRecords().filter((r) => !qids.includes(r.questionId)))
}

// ---------- Question ----------
export function getQuestions(chapterId?: string): Question[] {
  const list = read<Question[]>(KEYS.questions, [])
  return chapterId ? list.filter((q) => q.chapterId === chapterId) : list
}

export function saveQuestion(q: Question) {
  const list = read<Question[]>(KEYS.questions, [])
  const i = list.findIndex((x) => x.id === q.id)
  if (i >= 0) list[i] = q
  else list.push(q)
  write(KEYS.questions, list)
}

export function saveQuestions(qs: Question[]) {
  const list = read<Question[]>(KEYS.questions, [])
  qs.forEach((q) => {
    const i = list.findIndex((x) => x.id === q.id)
    if (i >= 0) list[i] = q
    else list.push(q)
  })
  write(KEYS.questions, list)
}

export function deleteQuestion(id: string) {
  write(KEYS.questions, read<Question[]>(KEYS.questions, []).filter((x) => x.id !== id))
  write(KEYS.records, getRecords().filter((r) => r.questionId !== id))
}

// ---------- AnswerRecord ----------
export function getRecords(): AnswerRecord[] {
  return read<AnswerRecord[]>(KEYS.records, [])
}

/** 保存作答记录（同一题保留最新一次） */
export function saveRecord(r: AnswerRecord) {
  const list = getRecords().filter((x) => x.questionId !== r.questionId)
  list.push(r)
  write(KEYS.records, list)
}

// ---------- 统计 ----------
export function getChapterStat(chapterId: string): ChapterStat {
  const questions = getQuestions(chapterId)
  const qids = new Set(questions.map((q) => q.id))
  const records = getRecords().filter((r) => qids.has(r.questionId))
  const done = records.length
  const correct = records.filter((r) => r.correct).length
  return {
    done,
    total: questions.length,
    correctRate: done === 0 ? 0 : Math.round((correct / done) * 100),
  }
}

export function getSubjectQuestionCount(subjectId: string): number {
  const chapterIds = new Set(getChapters(subjectId).map((c) => c.id))
  return getQuestions().filter((q) => chapterIds.has(q.chapterId)).length
}

// ---------- 导入导出 ----------
export interface ExportBundle {
  subjects: Subject[]
  chapters: Chapter[]
  questions: Question[]
}

export function exportAll(): ExportBundle {
  return {
    subjects: getSubjects(),
    chapters: getChapters(),
    questions: getQuestions(),
  }
}

/** 合并导入：按 id 去重覆盖 */
export function importBundle(bundle: ExportBundle): { subjects: number; chapters: number; questions: number } {
  const subjects = getSubjects()
  bundle.subjects?.forEach((s) => {
    const i = subjects.findIndex((x) => x.id === s.id)
    if (i >= 0) subjects[i] = s
    else subjects.push(s)
  })
  write(KEYS.subjects, subjects)

  const chapters = read<Chapter[]>(KEYS.chapters, [])
  bundle.chapters?.forEach((c) => {
    const i = chapters.findIndex((x) => x.id === c.id)
    if (i >= 0) chapters[i] = c
    else chapters.push(c)
  })
  write(KEYS.chapters, chapters)

  if (bundle.questions?.length) saveQuestions(bundle.questions)

  return {
    subjects: bundle.subjects?.length ?? 0,
    chapters: bundle.chapters?.length ?? 0,
    questions: bundle.questions?.length ?? 0,
  }
}
