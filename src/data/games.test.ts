import { describe, it, expect } from 'vitest'
import { games, providers } from './games'

describe('games data', () => {
  it('has games across all categories', () => {
    const categories = new Set(games.map((g) => g.category))
    expect(categories.size).toBe(6)
    expect(categories).toContain('slots')
    expect(categories).toContain('live-casino')
    expect(categories).toContain('table-games')
    expect(categories).toContain('crash')
    expect(categories).toContain('poker')
    expect(categories).toContain('jackpot')
  })

  it('each game has required fields', () => {
    for (const game of games) {
      expect(game.id).toBeTypeOf('number')
      expect(game.name).toBeTypeOf('string')
      expect(game.name.length).toBeGreaterThan(0)
      expect(game.provider).toBeTypeOf('string')
      expect(game.thumbnail).toBeTypeOf('string')
      expect(game.rating).toBeGreaterThanOrEqual(3.5)
      expect(game.rating).toBeLessThanOrEqual(5)
    }
  })

  it('has unique game IDs', () => {
    const ids = games.map((g) => g.id)
    expect(new Set(ids).size).toBe(ids.length)
  })
})

describe('providers data', () => {
  it('is sorted by game count descending', () => {
    for (let i = 1; i < providers.length; i++) {
      expect(providers[i - 1].gameCount).toBeGreaterThanOrEqual(providers[i].gameCount)
    }
  })

  it('game counts match actual games', () => {
    for (const p of providers) {
      const actual = games.filter((g) => g.provider === p.name).length
      expect(p.gameCount).toBe(actual)
    }
  })
})
