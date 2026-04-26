import { useEffect, useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { useStore } from './store/useStore'
import { Navbar } from './components/Navbar'
import { ChatBot } from './components/ChatBot'
import { Home } from './pages/Home'
import { About } from './pages/About'
import { Projects } from './pages/Projects'
import { Contact } from './pages/Contact'

function App() {
  const { isDarkMode, setIsDarkMode } = useStore()
  const [isChatOpen, setIsChatOpen] = useState(false)

  useEffect(() => {
    // Set initial dark mode
    document.documentElement.classList.add('dark')
    setIsDarkMode(true)

    // Record visitor
    const recordVisitor = async () => {
      try {
        const response = await fetch('/api/stats/visitor', { method: 'POST' })
        console.log('Visitor recorded')
      } catch (error) {
        console.error('Failed to record visitor')
      }
    }
    recordVisitor()
  }, [])

  return (
    <Router>
      <div className={isDarkMode ? 'dark' : ''}>
        <Navbar onChatOpen={() => setIsChatOpen(true)} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
        <ChatBot isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
      </div>
    </Router>
  )
}

export default App