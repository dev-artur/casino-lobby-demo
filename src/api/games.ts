import { games, providers } from '../data/games'
import type { Game, GameCategory, Provider } from '../types'

interface FetchGamesParams {
  search?: string
  category?: GameCategory | null
  provider?: string | null
}

const API_DELAY = import.meta.env.MODE === 'test' ? 0 : 300

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export async function fetchGames(params: FetchGamesParams): Promise<Game[]> {
  await delay(API_DELAY)

  let filtered = games

  if (params.category) {
    filtered = filtered.filter((g) => g.category === params.category)
  }

  if (params.provider) {
    filtered = filtered.filter((g) => g.provider === params.provider)
  }

  if (params.search?.trim()) {
    const term = params.search.trim().toLowerCase()
    filtered = filtered.filter(
      (g) =>
        g.name.toLowerCase().includes(term) ||
        g.provider.toLowerCase().includes(term),
    )
  }

  return filtered
}

export async function fetchProviders(): Promise<Provider[]> {
  await delay(API_DELAY)
  return providers
}
