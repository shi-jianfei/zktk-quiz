// 数据模型定义

export type QuestionType = 'single' | 'multiple' | 'judge'

export interface Subject {
  id: string
  name: string
}

export interface Chapter {
  id: string
  subjectId: string
  name: string
  order: number
}

export interface Question {
  id: string
  chapterId: string
  type: QuestionType
  stem: string
  options: string[]
  /** 正确答案：选项下标数组（判断题 0=正确 1=错误） */
  answer: number[]
  analysis?: string
}

export interface AnswerRecord {
  questionId: string
  userAnswer: number[]
  correct: boolean
  time: number
}

export interface ChapterStat {
  done: number
  total: number
  correctRate: number // 0-100
}

export const QUESTION_TYPE_LABEL: Record<QuestionType, string> = {
  single: '单选题',
  multiple: '多选题',
  judge: '判断题',
}
