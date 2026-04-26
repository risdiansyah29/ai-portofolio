import mongoose from 'mongoose'

const projectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  longDescription: String,
  category: {
    type: String,
    enum: ['web', 'mobile', 'ml', 'devops', 'other'],
    default: 'web',
  },
  tags: [String],
  image: String,
  images: [String],
  liveUrl: String,
  githubUrl: String,
  startDate: Date,
  endDate: Date,
  featured: {
    type: Boolean,
    default: false,
  },
  skills: [String],
  metrics: {
    performance: String,
    scalability: String,
    impact: String,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
})

projectSchema.index({ category: 1 })
projectSchema.index({ featured: 1 })

export default mongoose.model('Project', projectSchema)