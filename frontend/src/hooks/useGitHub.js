import { useState, useEffect } from 'react'
import api from '../services/api'

export const useGitHub = (username) => {
  const [repositories, setRepositories] = useState([])
  const [stats, setStats] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!username) return

    const fetchGitHubData = async () => {
      setIsLoading(true)
      setError(null)
      try {
        const response = await api.get(`/github/repos/${username}`)
        setRepositories(response.data.repos || [])
        setStats(response.data.stats || null)
      } catch (err) {
        setError(err.message)
      } finally {
        setIsLoading(false)
      }
    }

    fetchGitHubData()
  }, [username])

  return { repositories, stats, isLoading, error }
}