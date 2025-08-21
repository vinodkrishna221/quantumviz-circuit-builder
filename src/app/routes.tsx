import  { Routes, Route, Navigate } from 'react-router-dom'
import EditorPage from '../pages/EditorPage'
import CircuitsPage from '../pages/CircuitsPage'
import SettingsPage from '../pages/SettingsPage'
import HelpPage from '../pages/HelpPage'
import ExamplesPage from '../pages/ExamplesPage'
import NotFoundPage from '../pages/NotFoundPage'

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/editor" replace />} />
      <Route path="/editor" element={<EditorPage />} />
      <Route path="/circuits" element={<CircuitsPage />} />
      <Route path="/settings" element={<SettingsPage />} />
      <Route path="/help" element={<HelpPage />} />
      <Route path="/examples" element={<ExamplesPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}
 