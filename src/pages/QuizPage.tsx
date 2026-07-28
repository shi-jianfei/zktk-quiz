import { useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import NavBar from '../components/NavBar'
import { getChapters, getQuestions, saveRecord } from '../store'
import { QUESTION_TYPE_LABEL } from '../types'
import type { Question } from '../types'

function sameAnswer(a: number[], b: number[]): boolean {
  if (a.length !== b.length) return false
  const sa = [...a].sort()
  const sb = [...b].sort()
  return sa.every((v, i) => v === sb[i])
}

const LETTERS = 'ABCDEFGH'

export default function QuizPage() {
  const navigate = useNavigate()
  const { chapterId } = useParams<{ chapterId: string }>()
  const chapter = getChapters().find((c) => c.id === chapterId)
  const questions = useMemo<Question[]>(() => getQuestions(chapterId), [chapterId])

  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState<number[]>([])
  const [submitted, setSubmitted] = useState(false)
  // 本轮成绩
  const [results, setResults] = useState<boolean[]>([])
  const [finished, setFinished] = useState(false)

  const q = questions[index]

  if (!chapter || questions.length === 0) {
    return (
      <div className="phone">
        <NavBar title="答题" showBack showHome />
        <div className="empty-tip">暂无题目</div>
      </div>
    )
  }

  if (finished) {
    const correct = results.filter(Boolean).length
    return (
      <div className="phone">
        <NavBar title={chapter.name} showBack showHome />
        <div className="quiz-body">
          <div className="score-card">
            <div>本轮答题完成</div>
            <div className="big">
              {correct} / {results.length}
            </div>
            <div className="muted">
              正确率 {results.length ? Math.round((correct / results.length) * 100) : 0}%
            </div>
            <div style={{ marginTop: 20, display: 'flex', gap: 12, justifyContent: 'center' }}>
              <button
                className="btn ghost"
                onClick={() => {
                  setIndex(0)
                  setSelected([])
                  setSubmitted(false)
                  setResults([])
                  setFinished(false)
                }}
              >
                再做一遍
              </button>
              <button className="btn" onClick={() => navigate(-1)}>
                返回章节
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  const toggleOption = (i: number) => {
    if (submitted) return
    if (q.type === 'multiple') {
      setSelected((prev) => (prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]))
    } else {
      setSelected([i])
    }
  }

  const submit = () => {
    if (selected.length === 0) return
    const correct = sameAnswer(selected, q.answer)
    saveRecord({
      questionId: q.id,
      userAnswer: selected,
      correct,
      time: Date.now(),
    })
    setResults((prev) => [...prev, correct])
    setSubmitted(true)
  }

  const next = () => {
    if (index + 1 >= questions.length) {
      setFinished(true)
      return
    }
    setIndex(index + 1)
    setSelected([])
    setSubmitted(false)
  }

  const prev = () => {
    if (index === 0) return
    setIndex(index - 1)
    setSelected([])
    setSubmitted(false)
  }

  const isCorrect = submitted && sameAnswer(selected, q.answer)
  const answerText = q.answer.map((i) => (q.type === 'judge' ? q.options[i] : LETTERS[i])).join('、')

  return (
    <div className="phone">
      <NavBar title={chapter.name} showBack showHome />
      <div className="quiz-body">
        <div className="quiz-meta">
          <span className="tag">{QUESTION_TYPE_LABEL[q.type]}</span>
          <span>
            {index + 1} / {questions.length}
          </span>
        </div>

        <div className="quiz-card">
          <div className="quiz-stem">
            {index + 1}. {q.stem}
          </div>
          {q.options.map((opt, i) => {
            let cls = 'option'
            if (submitted) {
              if (q.answer.includes(i)) cls += ' correct'
              else if (selected.includes(i)) cls += ' wrong'
            } else if (selected.includes(i)) {
              cls += ' selected'
            }
            return (
              <button key={i} className={cls} onClick={() => toggleOption(i)}>
                {opt}
              </button>
            )
          })}
        </div>

        {submitted && (
          <div className="analysis">
            <div className={`result-line ${isCorrect ? 'ok' : 'bad'}`}>
              {isCorrect ? '✓ 回答正确' : '✗ 回答错误'}　正确答案：{answerText}
            </div>
            {q.analysis && <div>解析：{q.analysis}</div>}
          </div>
        )}

        <div className="quiz-actions">
          <button className="btn ghost" onClick={prev} disabled={index === 0}>
            上一题
          </button>
          {!submitted ? (
            <button className="btn" onClick={submit} disabled={selected.length === 0}>
              提交答案
            </button>
          ) : (
            <button className="btn" onClick={next}>
              {index + 1 >= questions.length ? '查看成绩' : '下一题'}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
