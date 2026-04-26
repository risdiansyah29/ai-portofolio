import ChatMessage from '../models/ChatMessage.js'
import { chatWithAI, generateProjectExplanation, generateCareerRecommendations } from '../services/aiService.js'
import { contextData } from '../data/aiPrompts.js'

/**
 * Send message to AI chatbot
 */
export const sendMessage = async (req, res) => {
  try {
    const { message, context = {} } = req.body
    const sessionId = req.headers['x-session-id'] || `session-${Date.now()}`

    // Get recent chat history
    const recentMessages = await ChatMessage.find({ sessionId })
      .sort({ createdAt: -1 })
      .limit(5)
      .lean()
      .then(msgs => msgs.reverse())

    // Prepare conversation history for context
    const conversationHistory = recentMessages.map(msg => ({
      sender: 'user',
      text: msg.userMessage,
    })).concat({
      sender: 'ai',
      text: recentMessages.length > 0 ? recentMessages[recentMessages.length - 1].aiResponse : '',
    })

    // Get AI response with RAG
    const aiResponse = await chatWithAI(message, conversationHistory)

    // Save to database
    const chatMessage = new ChatMessage({
      sessionId,
      userMessage: message,
      aiResponse: aiResponse.message,
      sources: aiResponse.sources,
      tokens: aiResponse.usage,
      metadata: {
        userAgent: req.headers['user-agent'],
        language: context.language || 'en',
        timezone: context.timezone || 'UTC',
      },
    })

    await chatMessage.save()

    res.json({
      success: true,
      message: aiResponse.message,
      sources: aiResponse.sources,
      sessionId,
    })
  } catch (error) {
    console.error('Chat controller error:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to process chat message',
      error: error.message,
    })
  }
}

/**
 * Get chat history
 */
export const getChatHistory = async (req, res) => {
  try {
    const sessionId = req.headers['x-session-id']

    if (!sessionId) {
      return res.status(400).json({
        success: false,
        message: 'Session ID required',
      })
    }

    const history = await ChatMessage.find({ sessionId })
      .sort({ createdAt: 1 })
      .lean()

    res.json({
      success: true,
      data: history,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch chat history',
    })
  }
}

/**
 * Clear chat history
 */
export const clearChatHistory = async (req, res) => {
  try {
    const sessionId = req.headers['x-session-id']

    if (!sessionId) {
      return res.status(400).json({
        success: false,
        message: 'Session ID required',
      })
    }

    await ChatMessage.deleteMany({ sessionId })

    res.json({
      success: true,
      message: 'Chat history cleared',
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to clear chat history',
    })
  }
}

/**
 * Get AI context
 */
export const getAIContext = async (req, res) => {
  try {
    res.json({
      success: true,
      context: contextData,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch AI context',
    })
  }
}