import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Toast from './components/Toast'
import Home from './pages/Home'
import FriendDetail from './pages/FriendDetail'
import Timeline from './pages/Timeline'
import Stats from './pages/Stats'
import NotFound from './pages/NotFound'

export default function App() {
  const [timeline, setTimeline] = useState([])
  const [toasts, setToasts] = useState([])

  const addTimelineEntry = (entry) => {
    setTimeline(prev => [entry, ...prev])
  }

  const showToast = (message, type = 'success') => {
    const id = Date.now()
    setToasts(prev => [...prev, { id, message, type }])
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id))
    }, 3500)
  }

  const removeToast = (id) => {
    setToasts(prev => prev.filter(t => t.id !== id))
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafc]">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home showToast={showToast} />} />
          <Route
            path="/friend/:id"
            element={
              <FriendDetail
                addTimelineEntry={addTimelineEntry}
                showToast={showToast}
              />
            }
          />
          <Route path="/timeline" element={<Timeline timeline={timeline} />} />
          <Route path="/stats" element={<Stats timeline={timeline} />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <Toast toasts={toasts} removeToast={removeToast} />
    </div>
  )
}
