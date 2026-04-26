import axios from 'axios'

const GITHUB_API = 'https://api.github.com'
const githubToken = process.env.GITHUB_TOKEN

const githubClient = axios.create({
  baseURL: GITHUB_API,
  headers: {
    'Authorization': `token ${githubToken}`,
    'Accept': 'application/vnd.github.v3+json',
  },
})

/**
 * Fetch user repositories
 */
export const fetchUserRepositories = async (username) => {
  try {
    const response = await githubClient.get(`/users/${username}/repos`, {
      params: {
        sort: 'updated',
        per_page: 10,
      },
    })

    return response.data.map(repo => ({
      id: repo.id,
      name: repo.name,
      description: repo.description,
      url: repo.html_url,
      stars: repo.stargazers_count,
      forks: repo.forks_count,
      language: repo.language,
      topics: repo.topics,
      updated_at: repo.updated_at,
    }))
  } catch (error) {
    console.error('GitHub API error:', error)
    throw new Error('Failed to fetch GitHub repositories')
  }
}

/**
 * Fetch user stats
 */
export const fetchUserStats = async (username) => {
  try {
    const response = await githubClient.get(`/users/${username}`)
    
    return {
      name: response.data.name,
      avatar: response.data.avatar_url,
      bio: response.data.bio,
      followers: response.data.followers,
      following: response.data.following,
      publicRepos: response.data.public_repos,
      location: response.data.location,
      blog: response.data.blog,
      company: response.data.company,
    }
  } catch (error) {
    console.error('GitHub stats error:', error)
    throw new Error('Failed to fetch GitHub stats')
  }
}

/**
 * Fetch user contributions
 */
export const fetchUserContributions = async (username) => {
  try {
    // This would require GraphQL query for detailed contribution data
    // For now, returning basic stats
    const response = await githubClient.get(`/users/${username}`)
    return {
      publicRepos: response.data.public_repos,
      followers: response.data.followers,
      contributions: response.data.public_repos * 10, // Estimated
    }
  } catch (error) {
    console.error('GitHub contributions error:', error)
    throw new Error('Failed to fetch contributions')
  }
}