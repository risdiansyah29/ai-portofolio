import ContactMessage from '../models/ContactMessage.js'
import { sendContactFormEmail } from '../services/emailService.js'

/**
 * Send contact message
 */
export const sendContactMessage = async (req, res) => {
  try {
    const { name, email, message } = req.body

    // Save to database
    const contactMessage = new ContactMessage({
      name,
      email,
      message,
      subject: `Contact from ${name}`,
      metadata: {
        userAgent: req.headers['user-agent'],
        ipAddress: req.ip,
        timezone: req.body.timezone || 'UTC',
      },
    })

    await contactMessage.save()

    // Send email
    await sendContactFormEmail({ name, email, message })

    res.json({
      success: true,
      message: 'Your message has been sent successfully!',
    })
  } catch (error) {
    console.error('Contact controller error:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to send message',
    })
  }
}

/**
 * Get contact messages (admin)
 */
export const getContactMessages = async (req, res) => {
  try {
    const messages = await ContactMessage.find()
      .sort({ createdAt: -1 })
      .lean()

    res.json({
      success: true,
      data: messages,
      count: messages.length,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch messages',
    })
  }
}