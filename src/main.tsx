import React from 'react'
import ReactDOM from 'react-dom/client'
import { HashRouter, Routes, Route } from 'react-router-dom'
import { ensureSeeded } from './store'
import SubjectListPage from './pages/SubjectListPage'
import ChapterListPage from './pages/ChapterListPage'
import QuizPage from './pages/QuizPage'
import ManagePage from './pages/ManagePage'
import './styles.css'

ensureSeeded()

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <HashRouter>
      <Routes>
        <Route path="/" element={<SubjectListPage />} />
        <Route path="/subject/:subjectId" element={<ChapterListPage />} />
        <Route path="/quiz/:chapterId" element={<QuizPage />} />
        <Route path="/manage" element={<ManagePage />} />
      </Routes>
    </HashRouter>
  </React.StrictMode>,
)
