import { Suspense, lazy } from 'react'
import { Routes, Route } from 'react-router-dom'
import HomePage from '../pages/HomePage'

const CreateGraphPage = lazy(() => import('../pages/CreateGraphPage'))
const AnalyzeGraphPage = lazy(() => import('../pages/AnalyzeGraphPage'))

function AppRouter() {
  return (
    <Suspense fallback={<div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh' }}>Loading...</div>}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/create-graph" element={<CreateGraphPage />} />
        <Route path="/analyze-graph" element={<AnalyzeGraphPage />} />
      </Routes>
    </Suspense>
  )
}

export default AppRouter