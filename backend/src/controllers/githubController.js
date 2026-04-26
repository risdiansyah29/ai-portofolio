import { fetchUserRepositories, fetchUserStats } from '../services/githubService.js'

/**
 * Get GitHub repositories and stats
 */
export const getUserRepositories = async (req, res) => {
  try {
    const { username } = req.params

    const [repos, stats] = await Promise.all([
      fetchUserRepositories(username),
      fetchUserStats(username),
    ])

    res.json({
      success: true,
      repos,
      stats,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch GitHub data',
    })
  }
}

/**
 * Get GitHub user stats
 */
export const getUserStats = async (req, res) => {
  try {
    const { username } = req.params
    const stats = await fetchUserStats(username)

    res.json({
      success: true,
      stats,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch GitHub stats',
    })
  }
}