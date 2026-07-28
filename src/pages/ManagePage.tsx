import { useRef, useState } from 'react'
import NavBar from '../components/NavBar'
import {
  deleteChapter,
  deleteQuestion,
  deleteSubject,
  exportAll,
  getChapters,
  getQuestions,
  getSubjects,
  importBundle,
  saveChapter,
  saveQuestion,
  saveSubject,
  uid,
} from '../store'
import { QUESTION_TYPE_LABEL } from '../types'
import type { QuestionType } from '../types'

type Tab = 'subject' | 'question' | 'io'

export default function ManagePage() {
  const [tab, setTab] = useState<Tab>('subject')
  // 用于触发列表刷新
  const [, setVersion] = useState(0)
  const refresh = () => setVersion((v) => v + 1)

  return (
    <div className="phone">
      <NavBar title="题库管理" showBack showHome />
      <div className="seg">
        <button className={tab === 'subject' ? 'active' : ''} onClick={() => setTab('subject')}>
          科目/章节
        </button>
        <button className={tab === 'question' ? 'active' : ''} onClick={() => setTab('question')}>
          题目录入
        </button>
        <button className={tab === 'io' ? 'active' : ''} onClick={() => setTab('io')}>
          导入/导出
        </button>
      </div>
      {tab === 'subject' && <SubjectTab refresh={refresh} />}
      {tab === 'question' && <QuestionTab refresh={refresh} />}
      {tab === 'io' && <IoTab refresh={refresh} />}
      <div style={{ height: 30 }} />
    </div>
  )
}

// ---------------- 科目/章节管理 ----------------
function SubjectTab({ refresh }: { refresh: () => void }) {
  const subjects = getSubjects()
  const [newSubject, setNewSubject] = useState('')
  const [selectedSubject, setSelectedSubject] = useState(subjects[0]?.id ?? '')
  const [newChapter, setNewChapter] = useState('')

  const chapters = selectedSubject ? getChapters(selectedSubject) : []

  const addSubject = () => {
    const name = newSubject.trim()
    if (!name) return
    const s = { id: uid(), name }
    saveSubject(s)
    setNewSubject('')
    if (!selectedSubject) setSelectedSubject(s.id)
    refresh()
  }

  const addChapter = () => {
    const name = newChapter.trim()
    if (!name || !selectedSubject) return
    const order = chapters.length ? Math.max(...chapters.map((c) => c.order)) + 1 : 1
    saveChapter({ id: uid(), subjectId: selectedSubject, name, order })
    setNewChapter('')
    refresh()
  }

  return (
    <>
      <div className="panel">
        <h3>科目管理</h3>
        <div className="option-edit-row">
          <input
            type="text"
            placeholder="新科目名称，如：公司战略与风险管理"
            value={newSubject}
            onChange={(e) => setNewSubject(e.target.value)}
          />
          <button className="btn small" onClick={addSubject}>
            添加
          </button>
        </div>
        <div className="inline-list">
          {subjects.map((s) => (
            <div className="row" key={s.id}>
              <span className="grow">{s.name}</span>
              <button
                className="btn small danger"
                onClick={() => {
                  if (confirm(`删除科目"${s.name}"及其全部章节和题目？`)) {
                    deleteSubject(s.id)
                    if (selectedSubject === s.id) setSelectedSubject('')
                    refresh()
                  }
                }}
              >
                删除
              </button>
            </div>
          ))}
          {subjects.length === 0 && <div className="muted">暂无科目</div>}
        </div>
      </div>

      <div className="panel">
        <h3>章节管理</h3>
        <div className="form-row">
          <label>所属科目</label>
          <select value={selectedSubject} onChange={(e) => setSelectedSubject(e.target.value)}>
            <option value="">请选择科目</option>
            {subjects.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </div>
        <div className="option-edit-row">
          <input
            type="text"
            placeholder="新章节名称，如：第一章 战略与战略管理概述"
            value={newChapter}
            onChange={(e) => setNewChapter(e.target.value)}
          />
          <button className="btn small" onClick={addChapter} disabled={!selectedSubject}>
            添加
          </button>
        </div>
        <div className="inline-list">
          {chapters.map((c) => (
            <div className="row" key={c.id}>
              <span className="grow">
                {c.name} <span className="muted">({getQuestions(c.id).length}题)</span>
              </span>
              <button
                className="btn small danger"
                onClick={() => {
                  if (confirm(`删除章节"${c.name}"及其全部题目？`)) {
                    deleteChapter(c.id)
                    refresh()
                  }
                }}
              >
                删除
              </button>
            </div>
          ))}
          {selectedSubject && chapters.length === 0 && <div className="muted">该科目暂无章节</div>}
        </div>
      </div>
    </>
  )
}

// ---------------- 题目录入 ----------------
const EMPTY_OPTIONS = ['', '', '', '']

function QuestionTab({ refresh }: { refresh: () => void }) {
  const subjects = getSubjects()
  const [subjectId, setSubjectId] = useState(subjects[0]?.id ?? '')
  const chapters = subjectId ? getChapters(subjectId) : []
  const [chapterId, setChapterId] = useState('')
  const [type, setType] = useState<QuestionType>('single')
  const [stem, setStem] = useState('')
  const [options, setOptions] = useState<string[]>([...EMPTY_OPTIONS])
  const [answer, setAnswer] = useState<number[]>([])
  const [analysis, setAnalysis] = useState('')

  const effectiveChapterId = chapterId || chapters[0]?.id || ''
  const existQuestions = effectiveChapterId ? getQuestions(effectiveChapterId) : []

  const isJudge = type === 'judge'
  const showOptions = isJudge ? ['正确', '错误'] : options

  const toggleAnswer = (i: number) => {
    if (type === 'multiple') {
      setAnswer((prev) => (prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i].sort()))
    } else {
      setAnswer([i])
    }
  }

  const resetForm = () => {
    setStem('')
    setOptions([...EMPTY_OPTIONS])
    setAnswer([])
    setAnalysis('')
  }

  const save = () => {
    if (!effectiveChapterId) {
      alert('请先选择章节')
      return
    }
    if (!stem.trim()) {
      alert('请填写题干')
      return
    }
    const opts = isJudge ? ['正确', '错误'] : options.map((o) => o.trim()).filter(Boolean)
    if (!isJudge && opts.length < 2) {
      alert('至少填写两个选项')
      return
    }
    if (answer.length === 0) {
      alert('请设置正确答案')
      return
    }
    if (answer.some((i) => i >= opts.length)) {
      alert('正确答案指向了空选项，请检查')
      return
    }
    saveQuestion({
      id: uid(),
      chapterId: effectiveChapterId,
      type,
      stem: stem.trim(),
      options: opts,
      answer,
      analysis: analysis.trim() || undefined,
    })
    resetForm()
    refresh()
    alert('保存成功，可继续录入下一题')
  }

  return (
    <>
      <div className="panel">
        <h3>录入新题目</h3>
        <div className="form-row">
          <label>科目</label>
          <select
            value={subjectId}
            onChange={(e) => {
              setSubjectId(e.target.value)
              setChapterId('')
            }}
          >
            <option value="">请选择科目</option>
            {subjects.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </div>
        <div className="form-row">
          <label>章节</label>
          <select value={effectiveChapterId} onChange={(e) => setChapterId(e.target.value)}>
            <option value="">请选择章节</option>
            {chapters.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
        <div className="form-row">
          <label>题型</label>
          <select
            value={type}
            onChange={(e) => {
              setType(e.target.value as QuestionType)
              setAnswer([])
            }}
          >
            {(Object.keys(QUESTION_TYPE_LABEL) as QuestionType[]).map((t) => (
              <option key={t} value={t}>
                {QUESTION_TYPE_LABEL[t]}
              </option>
            ))}
          </select>
        </div>
        <div className="form-row">
          <label>题干</label>
          <textarea value={stem} onChange={(e) => setStem(e.target.value)} placeholder="请输入题目内容" />
        </div>
        <div className="form-row">
          <label>选项（勾选=正确答案）</label>
          {showOptions.map((opt, i) => (
            <div className="option-edit-row" key={i}>
              <input
                type={type === 'multiple' ? 'checkbox' : 'radio'}
                name="answer"
                checked={answer.includes(i)}
                onChange={() => toggleAnswer(i)}
              />
              {isJudge ? (
                <span style={{ flex: 1 }}>{opt}</span>
              ) : (
                <input
                  type="text"
                  placeholder={`选项 ${String.fromCharCode(65 + i)}`}
                  value={options[i]}
                  onChange={(e) => {
                    const next = [...options]
                    next[i] = e.target.value
                    setOptions(next)
                  }}
                />
              )}
            </div>
          ))}
          {!isJudge && options.length < 8 && (
            <button className="btn small ghost" onClick={() => setOptions([...options, ''])}>
              + 增加选项
            </button>
          )}
        </div>
        <div className="form-row">
          <label>解析（可选）</label>
          <textarea value={analysis} onChange={(e) => setAnalysis(e.target.value)} placeholder="答案解析" />
        </div>
        <button className="btn" style={{ width: '100%' }} onClick={save}>
          保存题目
        </button>
      </div>

      <div className="panel">
        <h3>当前章节已有题目（{existQuestions.length}）</h3>
        <div className="inline-list">
          {existQuestions.map((q, i) => (
            <div className="row" key={q.id}>
              <span className="grow">
                {i + 1}. [{QUESTION_TYPE_LABEL[q.type]}] {q.stem.slice(0, 30)}
                {q.stem.length > 30 ? '…' : ''}
              </span>
              <button
                className="btn small danger"
                onClick={() => {
                  if (confirm('删除这道题？')) {
                    deleteQuestion(q.id)
                    refresh()
                  }
                }}
              >
                删除
              </button>
            </div>
          ))}
          {existQuestions.length === 0 && <div className="muted">暂无题目</div>}
        </div>
      </div>
    </>
  )
}

// ---------------- 导入导出 ----------------
function IoTab({ refresh }: { refresh: () => void }) {
  const fileRef = useRef<HTMLInputElement>(null)

  const doExport = () => {
    const data = JSON.stringify(exportAll(), null, 2)
    const blob = new Blob([data], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `题库导出_${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  const doImport = (file: File) => {
    const reader = new FileReader()
    reader.onload = () => {
      try {
        const bundle = JSON.parse(String(reader.result))
        const r = importBundle(bundle)
        alert(`导入完成：科目${r.subjects}个，章节${r.chapters}个，题目${r.questions}道`)
        refresh()
      } catch {
        alert('文件格式错误，请使用本应用导出的 JSON 格式')
      }
    }
    reader.readAsText(file)
  }

  return (
    <div className="panel">
      <h3>批量导入 / 导出</h3>
      <p className="muted" style={{ marginBottom: 12, lineHeight: 1.6 }}>
        导出：将全部科目、章节、题目保存为 JSON 文件，可用于备份或分享。
        <br />
        导入：选择 JSON 文件合并到当前题库（相同 id 覆盖，其余追加）。
      </p>
      <div style={{ display: 'flex', gap: 12 }}>
        <button className="btn" style={{ flex: 1 }} onClick={doExport}>
          导出题库
        </button>
        <button className="btn ghost" style={{ flex: 1 }} onClick={() => fileRef.current?.click()}>
          导入题库
        </button>
      </div>
      <input
        ref={fileRef}
        type="file"
        accept="application/json,.json"
        style={{ display: 'none' }}
        onChange={(e) => {
          const f = e.target.files?.[0]
          if (f) doImport(f)
          e.target.value = ''
        }}
      />
      <p className="muted" style={{ marginTop: 14, lineHeight: 1.6 }}>
        JSON 格式示例：
      </p>
      <pre
        className="muted"
        style={{ fontSize: 12, overflow: 'auto', background: '#f7f7f7', padding: 10, borderRadius: 6 }}
      >{`{
  "subjects": [{ "id": "s1", "name": "科目名" }],
  "chapters": [{ "id": "c1", "subjectId": "s1", "name": "第一章 ...", "order": 1 }],
  "questions": [{
    "id": "q1", "chapterId": "c1", "type": "single",
    "stem": "题干...",
    "options": ["A. xx", "B. xx", "C. xx", "D. xx"],
    "answer": [0],
    "analysis": "解析..."
  }]
}`}</pre>
    </div>
  )
}
