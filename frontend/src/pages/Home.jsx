import { useState } from 'react'
import { HeroSection } from '../components/HeroSection'
import { ChatBot } from '../components/ChatBot'

export const Home = () => {
  const [isChatOpen, setIsChatOpen] = useState(false)

  return (
    <div>
      <HeroSection onChatOpen={() => setIsChatOpen(true)} />
      <ChatBot isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
    </div>
  )
}