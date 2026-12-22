import { BrowserRouter, Navigate, Route, Routes } from 'react-router'

import { Shell } from './components/Shell'
import { ToastProvider } from './components/ui'
import { Atlas } from './pages/Atlas'
import { ChapterPage } from './pages/Chapter'
import { Dashboard } from './pages/Dashboard'
import { ExamSession } from './pages/ExamSession'
import { Exams } from './pages/Exams'
import { News } from './pages/News'
import { QuizPage } from './pages/Quiz'
import { Review } from './pages/Review'
import { Settings } from './pages/Settings'
import { SubjectPage } from './pages/Subject'

export function App() {
  return (
    <ToastProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Shell />}>
            <Route index element={<Dashboard />} />
            <Route path="matieres/:subjectId" element={<SubjectPage />} />
            <Route path="matieres/:subjectId/qcm" element={<QuizPage />} />
            <Route path="matieres/:subjectId/:chapterId" element={<ChapterPage />} />
            <Route path="examens-blancs" element={<Exams />} />
            <Route path="examens-blancs/:subjectId" element={<ExamSession />} />
            <Route path="a-revoir" element={<Review />} />
            <Route path="actualites" element={<News />} />
            <Route path="atlas" element={<Atlas />} />
            <Route path="reglages" element={<Settings />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ToastProvider>
  )
}
