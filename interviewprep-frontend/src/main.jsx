import { Toaster } from 'react-hot-toast'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext.jsx'
import './index.css'
import App from './App.jsx'
import { ProfileProvider } from './context/ProfileContext.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <AuthProvider>
      <ProfileProvider>
        <App />
        <Toaster />
      </ProfileProvider>
    </AuthProvider>
  </BrowserRouter>,
)
