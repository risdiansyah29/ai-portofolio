import express from 'express'
import { asyncHandler } from '../middleware/errorHandler.js'
import { validateContactForm } from '../middleware/validators.js'
import * as contactController from '../controllers/contactController.js'

const router = express.Router()

/**
 * POST /api/contact/send
 * Send contact form
 */
router.post('/send', validateContactForm, asyncHandler(contactController.sendContactMessage))

/**
 * GET /api/contact/messages
 * Get all contact messages (admin)
 */
router.get('/messages', asyncHandler(contactController.getContactMessages))

export default router