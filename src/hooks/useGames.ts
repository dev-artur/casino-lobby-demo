import { useState, useEffect } from 'react'
import { fetchGames } from '../api/games'
import type { Game, GameCategory } from '../types'

interface UseGamesOptions {
  search: string
  category: GameCategory | null
  provider: string | null
}

interface UseGamesResult {
  games: Game[]
  loading: boolean
  error: string | null
}

export function useGames({ search, category, provider }: UseGamesOptions): UseGamesResult {
  const [games, setGames] = useState<Game[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false

    setLoading(true)
    setError(null)

    fetchGames({ search, category, provider })
      .then((data) => {
        if (!cancelled) {
          setGames(data)
          setLoading(false)
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Failed to load games')
          setLoading(false)
        }
      })

    return () => {
      cancelled = true
    }
  }, [search, category, provider])

  return { games, loading, error }
}
