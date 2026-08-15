export interface Game {
  id: number
  name: string
  provider: string
  category: GameCategory
  thumbnail: string
  isNew: boolean
  isFeatured: boolean
  rating: number
}

export type GameCategory =
  | 'slots'
  | 'live-casino'
  | 'table-games'
  | 'crash'
  | 'poker'
  | 'jackpot'

export interface Provider {
  id: string
  name: string
  logo: string
  gameCount: number
}

export interface CategoryInfo {
  id: GameCategory
  label: string
  icon: string
}

export const CATEGORIES: CategoryInfo[] = [
  { id: 'slots', label: 'Slots', icon: '🎰' },
  { id: 'live-casino', label: 'Live Casino', icon: '🎥' },
  { id: 'table-games', label: 'Table Games', icon: '🃏' },
  { id: 'crash', label: 'Crash', icon: '📈' },
  { id: 'poker', label: 'Poker', icon: '♠️' },
  { id: 'jackpot', label: 'Jackpot', icon: '💰' }
]
