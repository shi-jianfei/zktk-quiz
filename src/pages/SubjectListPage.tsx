import { useNavigate } from 'react-router-dom'
import NavBar from '../components/NavBar'
import { getSubjects, getChapters, getSubjectQuestionCount } from '../store'

export default function SubjectListPage() {
  const navigate = useNavigate()
  const subjects = getSubjects()

  return (
    <div className="phone">
      <NavBar title="章节刷题" rightText="题库管理" onRight={() => navigate('/manage')} />
      <div className="list">
        {subjects.length === 0 && (
          <div className="empty-tip">
            暂无科目，请点击右上角"题库管理"录入题库
          </div>
        )}
        {subjects.map((s) => {
          const chapterCount = getChapters(s.id).length
          const questionCount = getSubjectQuestionCount(s.id)
          return (
            <div key={s.id} className="list-item" onClick={() => navigate(`/subject/${s.id}`)}>
              <span className="item-icon">📚</span>
              <div className="item-body">
                <div className="item-title">{s.name}</div>
                <div className="item-sub">
                  共<span className="num">{chapterCount}</span>章,
                  <span className="num">{questionCount}</span>题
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
