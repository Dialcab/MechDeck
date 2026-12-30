import { Navigate, Routes, Route, Outlet } from 'react-router'
import './App.css'
import AppLayout from './layouts/AppLayout'
import Dashboard from './pages/Dashboard'
import Quizzes from './pages/Quizzes'
import Performance from './pages/Performance'
import RecentActivities from './pages/RecentActivities'
import QuizSession from './pages/QuizSession'

import Login from './pages/Login'
import Register from './pages/Register'

function RequireAuth() {
  const token = localStorage.getItem('access_token')

  return token ? <Outlet /> : <Navigate to="/login" replace />
}

function App() {
  return (
    <>
      <Routes>
        <Route element={<RequireAuth />}>
          <Route element={<AppLayout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/quizzes" element={<Quizzes />} />
            <Route path="/performance" element={<Performance />} />
            <Route path="/recent-activities" element={<RecentActivities />} />
          </Route>

          <Route path="/quiz-session" element={<QuizSession />} />
        </Route>

        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Register />} />
      </Routes>
    </>
  )
}

export default App
