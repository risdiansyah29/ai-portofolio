import mongoose from 'mongoose'
import Project from '../models/Project.js'
import { contextData } from './aiPrompts.js'

export const seedDatabase = async () => {
  try {
    console.log('🌱 Seeding database...')

    // Clear existing data
    await Project.deleteMany({})

    // Add sample projects
    const projects = [
      {
        title: 'AI-Powered Task Manager',
        description: 'Intelligent task management with AI recommendations',
        longDescription: 'A full-stack task management application that uses OpenAI API to provide smart task recommendations, priority suggestions, and deadline predictions based on your work patterns.',
        category: 'web',
        tags: ['React', 'Node.js', 'OpenAI', 'MongoDB', 'Real-time'],
        liveUrl: 'https://task-manager-ai.demo.com',
        githubUrl: 'https://github.com/risdiansyah29/task-manager-ai',
        featured: true,
        startDate: new Date('2023-06-01'),
        endDate: new Date('2023-09-01'),
        skills: ['React', 'Express', 'MongoDB', 'OpenAI API', 'Socket.io'],
        metrics: {
          performance: 'Optimized for <100ms response times',
          scalability: 'Handles 10k concurrent users',
          impact: 'Used by 500+ beta testers',
        },
      },
      {
        title: 'Real-time Collaboration Platform',
        description: 'WebSocket-based collaborative editor for teams',
        longDescription: 'A real-time collaboration platform allowing multiple users to work on documents simultaneously with live presence detection, cursor tracking, and conflict-free synchronization.',
        category: 'web',
        tags: ['React', 'Socket.io', 'Express', 'PostgreSQL'],
        liveUrl: 'https://collab-platform.demo.com',
        githubUrl: 'https://github.com/risdiansyah29/collab-platform',
        featured: true,
        startDate: new Date('2023-04-01'),
        endDate: new Date('2023-08-01'),
        skills: ['React', 'Node.js', 'Socket.io', 'PostgreSQL', 'Redis'],
        metrics: {
          performance: 'Sub-100ms synchronization',
          scalability: 'Distributed architecture',
          impact: 'Enterprise-ready solution',
        },
      },
      {
        title: 'Machine Learning Pipeline',
        description: 'End-to-end ML pipeline for predictive analytics',
        longDescription: 'An automated machine learning pipeline for processing, training, and deploying predictive models with automated hyperparameter tuning and model versioning.',
        category: 'ml',
        tags: ['Python', 'TensorFlow', 'FastAPI', 'Docker', 'Kubernetes'],
        liveUrl: 'https://ml-pipeline.demo.com',
        githubUrl: 'https://github.com/risdiansyah29/ml-pipeline',
        featured: true,
        startDate: new Date('2023-03-01'),
        endDate: new Date('2023-07-01'),
        skills: ['Python', 'TensorFlow', 'scikit-learn', 'Docker', 'AWS'],
        metrics: {
          performance: 'Model inference in <50ms',
          scalability: 'Auto-scaling with Kubernetes',
          impact: '95% prediction accuracy',
        },
      },
    ]

    await Project.insertMany(projects)
    console.log(`✅ Seeded ${projects.length} projects`)

  } catch (error) {
    console.error('❌ Seeding error:', error)
  }
}