import { useState, useCallback } from 'react'
import { useStore } from '../store/useStore'
import { chatService } from '../services/chatService'

export const useChat = () => {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)
  const { chatMessages, addChatMessage, clearChatMessages } = useStore()

  const sendMessage = useCallback(async (message) => {
    if (!message.trim()) return

    setIsLoading(true)
    setError(null)

    try {
      // Add user message to store
      addChatMessage({
        id: Date.now(),
        text: message,
        sender: 'user',
        timestamp: new Date(),
      })

      // Send to API
      const response = await chatService.sendMessage(message, {
        messageCount: chatMessages.length,
        language: useStore.getState().language,
      })

      // Add AI response
      addChatMessage({
        id: Date.now() + 1,
        text: response.message,
        sender: 'ai',
        timestamp: new Date(),
        sources: response.sources || [],
      })
    } catch (err) {
      setError(err.message || 'Failed to send message')
      addChatMessage({
        id: Date.now() + 1,
        text: 'Sorry, I encountered an error. Please try again.',
        sender: 'ai',
        timestamp: new Date(),
        isError: true,
      })
    } finally {
      setIsLoading(false)
    }
  }, [chatMessages, addChatMessage])

  const handleClearChat = useCallback(() => {
    clearChatMessages()
    setError(null)
  }, [clearChatMessages])

  return {
    messages: chatMessages,
    isLoading,
    error,
    sendMessage,
    clearChat: handleClearChat,
  }
}