import { useMemo } from 'react'
import { games } from '../data/games'
import type { Game, GameCategory } from '../types'

interface UseGamesOptions {
  search: string
  category: GameCategory | null
  provider: string | null
}

export function useGames({ search, category, provider }: UseGamesOptions): Game[] {
  return useMemo(() => {
    let filtered = games

    if (category) {
      filtered = filtered.filter((g) => g.category === category)
    }

    if (provider) {
      filtered = filtered.filter((g) => g.provider === provider)
    }

    if (search.trim()) {
      const term = search.trim().toLowerCase()
      filtered = filtered.filter(
        (g) =>
          g.name.toLowerCase().includes(term) ||
          g.provider.toLowerCase().includes(term),
      )
    }

    return filtered
  }, [search, category, provider])
}
