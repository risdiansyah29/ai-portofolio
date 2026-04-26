import mongoose from 'mongoose'

const contactMessageSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    match: /.+\@.+\..+/,
  },
  message: {
    type: String,
    required: true,
  },
  subject: String,
  status: {
    type: String,
    enum: ['new', 'read', 'replied'],
    default: 'new',
  },
  reply: String,
  metadata: {
    userAgent: String,
    ipAddress: String,
    timezone: String,
  },
  createdAt: {
    type: Date,
    default: Date.now,
    index: true,
  },
})

contactMessageSchema.index({ createdAt: -1 })
contactMessageSchema.index({ status: 1 })

export default mongoose.model('ContactMessage', contactMessageSchema)