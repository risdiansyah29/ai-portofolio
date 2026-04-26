import express from 'express'
import { asyncHandler } from '../middleware/errorHandler.js'
import { validateChatMessage } from '../middleware/validators.js'
import * as chatController from '../controllers/chatController.js'

const router = express.Router()

/**
 * POST /api/chat/message
 * Send a message to AI chatbot
 */
router.post('/message', validateChatMessage, asyncHandler(chatController.sendMessage))

/**
 * GET /api/chat/history
 * Get chat history
 */
router.get('/history', asyncHandler(chatController.getChatHistory))

/**
 * DELETE /api/chat/history
 * Clear chat history
 */
router.delete('/history', asyncHandler(chatController.clearChatHistory))

/**
 * GET /api/chat/context
 * Get AI context (portfolio data for RAG)
 */
router.get('/context', asyncHandler(chatController.getAIContext))

export default router