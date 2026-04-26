import Project from '../models/Project.js'
import { generateProjectExplanation } from '../services/aiService.js'

/**
 * Get all projects
 */
export const getAllProjects = async (req, res) => {
  try {
    const projects = await Project.find({ featured: true })
      .sort({ startDate: -1 })
      .lean()

    res.json({
      success: true,
      data: projects,
      count: projects.length,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch projects',
    })
  }
}

/**
 * Get project by ID
 */
export const getProjectById = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id)

    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found',
      })
    }

    res.json({
      success: true,
      data: project,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch project',
    })
  }
}

/**
 * Get projects by category
 */
export const getProjectsByCategory = async (req, res) => {
  try {
    const { category } = req.params

    const projects = await Project.find({ category })
      .sort({ startDate: -1 })
      .lean()

    res.json({
      success: true,
      data: projects,
      count: projects.length,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch projects',
    })
  }
}