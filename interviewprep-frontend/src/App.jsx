import { Routes, Route, Navigate } from 'react-router-dom'
import './App.css'
import Login from './pages/Login/Login'
import Signup from './pages/Signup/Signup'
import Dashboard from './pages/Dashboard/Dashboard'

import ProtectedRoute from './routes/ProtectedRoute'
import GuestRoute from './routes/GuestRoute'
import { useAuth } from './hooks/useAuth'
import Loader from './components/Loader/Loader'
import ResumeUploadBox from './components/Resume/ResumeUploadBox/ResumeUploadBox'
import ResumeCard from './components/Resume/ResumeCard/ResumeCard'
import UploadResume from './pages/UploadResume/UploadResume'
import ResumeAnalysis from './pages/ResumeAnalysis/ResumeAnalysis'
import QuestionsPage from './pages/QuestionsPage/QuestionsPage'
import MockInterview from './pages/MockInterview/MockInterview'
import FeedBack from './pages/FeedBack/FeedBack'
import Profile from './pages/Profile/Profile'
import Home from './pages/Home/Home'

function App() {
  const { user, loading } = useAuth();

  if (loading) {
    return <Loader />
  }

  return (
    <Routes>

      <Route path='/' element={<Home />} />
      {/* <Route path='/login'
        element={
          user
            ? <Navigate to="/dashboard" replace />
            : <Navigate to="/login" replace />
        } /> */}
        {/* Guest Routes */}
      <Route path='/signup'
        element={
          <GuestRoute>
            <Signup />
          </GuestRoute>
        }
      />
      <Route path='/login'
        element={
          <GuestRoute>
            <Login />
          </GuestRoute>
        }
      />
      {/* Protected Routes */}
      <Route path='/dashboard'
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      <Route path='/upload-resume'
        element={
          <ProtectedRoute>
            <UploadResume />
          </ProtectedRoute>
        }
      />
      <Route path='/resume-analysis'
        element={
          <ProtectedRoute>
            <ResumeAnalysis />
          </ProtectedRoute>
        }
      />

      <Route path='/questions-page' element={
        <QuestionsPage />
      } />

      <Route path='/mock-interview/:interviewId' element={
        <MockInterview />
      } />

      <Route path='/feedback-page/:interviewId' element={
        <FeedBack />
      } />

      <Route path='/profile' element={
        <Profile />
      } />
    </Routes>
  )
}

export default App
