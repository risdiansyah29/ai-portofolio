import api from './api'

export const chatService = {
  // Send message to AI agent
  sendMessage: async (message, context = {}) => {
    try {
      const response = await api.post('/chat/message', {
        message,
        context,
        timestamp: new Date().toISOString(),
      })
      return response.data
    } catch (error) {
      console.error('Chat service error:', error)
      throw error
    }
  },

  // Get chat history
  getChatHistory: async () => {
    try {
      const response = await api.get('/chat/history')
      return response.data
    } catch (error) {
      console.error('Failed to fetch chat history:', error)
      throw error
    }
  },

  // Clear chat history
  clearChatHistory: async () => {
    try {
      const response = await api.delete('/chat/history')
      return response.data
    } catch (error) {
      console.error('Failed to clear chat history:', error)
      throw error
    }
  },

  // Get AI context (portfolio data for RAG)
  getAIContext: async () => {
    try {
      const response = await api.get('/chat/context')
      return response.data
    } catch (error) {
      console.error('Failed to fetch AI context:', error)
      throw error
    }
  }
}

export const projectService = {
  // Fetch all projects
  getProjects: async () => {
    try {
      const response = await api.get('/projects')
      return response.data
    } catch (error) {
      console.error('Failed to fetch projects:', error)
      throw error
    }
  },

  // Get project by ID
  getProjectById: async (id) => {
    try {
      const response = await api.get(`/projects/${id}`)
      return response.data
    } catch (error) {
      console.error('Failed to fetch project:', error)
      throw error
    }
  }
}

export const contactService = {
  // Send contact form
  sendContactMessage: async (contactData) => {
    try {
      const response = await api.post('/contact/send', contactData)
      return response.data
    } catch (error) {
      console.error('Failed to send contact message:', error)
      throw error
    }
  }
}

export const statsService = {
  // Record visitor
  recordVisitor: async () => {
    try {
      const response = await api.post('/stats/visitor')
      return response.data
    } catch (error) {
      console.error('Failed to record visitor:', error)
      // Don't throw - this is non-critical
    }
  },

  // Get stats
  getStats: async () => {
    try {
      const response = await api.get('/stats')
      return response.data
    } catch (error) {
      console.error('Failed to fetch stats:', error)
      throw error
    }
  }
}