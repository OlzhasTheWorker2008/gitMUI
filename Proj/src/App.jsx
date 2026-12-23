import { useState } from 'react'
import Header from './components/header.jsx'
import ProtectedRoute from './components/protectedRoute.jsx'
import AuthPanel from './components/authPanel.jsx'

import UserProfile from './pages/user-profile.jsx'
import UserTasks from './pages/user-tasks.jsx'
import LoggedOut from './pages/logged-out.jsx'

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css'



function App() {
  const [count, setCount] = useState(0)
  return (
    <>
      <BrowserRouter>
            <div className="app-content">
                <Routes>
                    <Route path="/" element={<LoggedOut />} />
                    <Route path="/user-profile" element={<ProtectedRoute allowedRoles={['worker', 'guest', 'admin']}><UserProfile /></ProtectedRoute>} />
                    <Route path="/user-tasks" element={<ProtectedRoute allowedRoles={['worker', 'admin']}><UserTasks /></ProtectedRoute>} />
                  </Routes>
            </div>
      </BrowserRouter>
    </>
  )
}

export default App