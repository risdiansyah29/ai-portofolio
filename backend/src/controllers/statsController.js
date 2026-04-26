import Visitor from '../models/Visitor.js'
import ChatMessage from '../models/ChatMessage.js'
import ContactMessage from '../models/ContactMessage.js'

/**
 * Record visitor
 */
export const recordVisitor = async (req, res) => {
  try {
    const sessionId = `visitor-${Date.now()}`
    const userAgent = req.headers['user-agent']
    const ipAddress = req.ip

    // Parse user agent
    const isBot = /bot|crawl|spider/i.test(userAgent)
    if (isBot) {
      return res.json({ success: false, message: 'Bot detected' })
    }

    const visitor = new Visitor({
      sessionId,
      ipAddress,
      userAgent,
      referer: req.headers.referer || '',
      pages: [req.headers.referer || '/'],
    })

    await visitor.save()

    res.json({
      success: true,
      sessionId,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to record visitor',
    })
  }
}

/**
 * Get statistics
 */
export const getStats = async (req, res) => {
  try {
    const today = new Date()
    today.setHours(0, 0, 0, 0)

    const visitors = await Visitor.countDocuments({ createdAt: { $gte: today } })
    const chatMessages = await ChatMessage.countDocuments({ createdAt: { $gte: today } })
    const contactMessages = await ContactMessage.countDocuments({ createdAt: { $gte: today } })

    const totalVisitors = await Visitor.countDocuments()
    const totalChats = await ChatMessage.countDocuments()
    const totalContacts = await ContactMessage.countDocuments()

    res.json({
      success: true,
      today: {
        visitors,
        chatMessages,
        contactMessages,
      },
      total: {
        visitors: totalVisitors,
        chatMessages: totalChats,
        contactMessages: totalContacts,
      },
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch statistics',
    })
  }
}