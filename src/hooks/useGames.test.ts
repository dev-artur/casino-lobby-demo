import { describe, it, expect } from 'vitest'
import { renderHook } from '@testing-library/react'
import { useGames } from './useGames'

describe('useGames', () => {
  it('returns all games when no filters applied', () => {
    const { result } = renderHook(() =>
      useGames({ search: '', category: null, provider: null }),
    )
    expect(result.current.length).toBeGreaterThan(0)
  })

  it('filters by category', () => {
    const { result } = renderHook(() =>
      useGames({ search: '', category: 'slots', provider: null }),
    )
    expect(result.current.every((g) => g.category === 'slots')).toBe(true)
    expect(result.current.length).toBeGreaterThan(0)
  })

  it('filters by provider', () => {
    const { result } = renderHook(() =>
      useGames({ search: '', category: null, provider: 'NetEnt' }),
    )
    expect(result.current.every((g) => g.provider === 'NetEnt')).toBe(true)
  })

  it('filters by search term (game name)', () => {
    const { result } = renderHook(() =>
      useGames({ search: 'starburst', category: null, provider: null }),
    )
    expect(result.current.some((g) => g.name.toLowerCase().includes('starburst'))).toBe(true)
  })

  it('filters by search term (provider name)', () => {
    const { result } = renderHook(() =>
      useGames({ search: 'evolution', category: null, provider: null }),
    )
    expect(result.current.every((g) => g.provider.toLowerCase().includes('evolution'))).toBe(true)
  })

  it('combines category and provider filters', () => {
    const { result } = renderHook(() =>
      useGames({ search: '', category: 'slots', provider: 'Pragmatic Play' }),
    )
    expect(
      result.current.every(
        (g) => g.category === 'slots' && g.provider === 'Pragmatic Play',
      ),
    ).toBe(true)
  })

  it('returns empty array for non-matching search', () => {
    const { result } = renderHook(() =>
      useGames({ search: 'xyznonexistent', category: null, provider: null }),
    )
    expect(result.current).toEqual([])
  })

  it('trims search whitespace', () => {
    const { result: withSpaces } = renderHook(() =>
      useGames({ search: '  starburst  ', category: null, provider: null }),
    )
    const { result: without } = renderHook(() =>
      useGames({ search: 'starburst', category: null, provider: null }),
    )
    expect(withSpaces.current).toEqual(without.current)
  })
})
