import { useNavigate, useParams } from 'react-router-dom'
import NavBar from '../components/NavBar'
import { getSubjects, getChapters, getChapterStat } from '../store'

export default function ChapterListPage() {
  const navigate = useNavigate()
  const { subjectId } = useParams<{ subjectId: string }>()
  const subject = getSubjects().find((s) => s.id === subjectId)
  const chapters = getChapters(subjectId)

  return (
    <div className="phone">
      <NavBar title={subject?.name ?? '章节列表'} showBack showHome />
      <div className="list">
        <div className="list-item" onClick={() => navigate(-1)}>
          <span className="item-icon">↰</span>
          <div className="item-body">
            <div className="item-title">上一级</div>
          </div>
          <span className="item-arrow">›</span>
        </div>
        {chapters.length === 0 && (
          <div className="empty-tip">该科目暂无章节，请到题库管理中添加</div>
        )}
        {chapters.map((c) => {
          const stat = getChapterStat(c.id)
          return (
            <div
              key={c.id}
              className="list-item"
              onClick={() => {
                if (stat.total === 0) {
                  alert('该章节暂无题目，请先到题库管理中录入')
                  return
                }
                navigate(`/quiz/${c.id}`)
              }}
            >
              <span className="item-icon">🔓</span>
              <div className="item-body">
                <div className="item-title">{c.name}</div>
                <div className="item-sub">
                  已做<span className="num">{stat.done}</span>题,共
                  <span className="num">{stat.total}</span>题,正确率
                  <span className="num">{stat.correctRate}%</span>
                </div>
              </div>
              <span className="item-arrow">›</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
