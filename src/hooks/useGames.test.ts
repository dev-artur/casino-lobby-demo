import { describe, it, expect } from 'vitest'
import { renderHook, waitFor } from '@testing-library/react'
import { useGames } from './useGames'

describe('useGames', () => {
  it('starts in loading state', () => {
    const { result } = renderHook(() =>
      useGames({ search: '', category: null, provider: null }),
    )
    expect(result.current.loading).toBe(true)
    expect(result.current.games).toEqual([])
  })

  it('returns all games when no filters applied', async () => {
    const { result } = renderHook(() =>
      useGames({ search: '', category: null, provider: null }),
    )
    await waitFor(() => expect(result.current.loading).toBe(false))
    expect(result.current.games.length).toBeGreaterThan(0)
    expect(result.current.error).toBeNull()
  })

  it('filters by category', async () => {
    const { result } = renderHook(() =>
      useGames({ search: '', category: 'slots', provider: null }),
    )
    await waitFor(() => expect(result.current.loading).toBe(false))
    expect(result.current.games.every((g) => g.category === 'slots')).toBe(true)
    expect(result.current.games.length).toBeGreaterThan(0)
  })

  it('filters by provider', async () => {
    const { result } = renderHook(() =>
      useGames({ search: '', category: null, provider: 'NetEnt' }),
    )
    await waitFor(() => expect(result.current.loading).toBe(false))
    expect(result.current.games.every((g) => g.provider === 'NetEnt')).toBe(true)
  })

  it('filters by search term (game name)', async () => {
    const { result } = renderHook(() =>
      useGames({ search: 'starburst', category: null, provider: null }),
    )
    await waitFor(() => expect(result.current.loading).toBe(false))
    expect(result.current.games.some((g) => g.name.toLowerCase().includes('starburst'))).toBe(true)
  })

  it('filters by search term (provider name)', async () => {
    const { result } = renderHook(() =>
      useGames({ search: 'evolution', category: null, provider: null }),
    )
    await waitFor(() => expect(result.current.loading).toBe(false))
    expect(result.current.games.every((g) => g.provider.toLowerCase().includes('evolution'))).toBe(true)
  })

  it('combines category and provider filters', async () => {
    const { result } = renderHook(() =>
      useGames({ search: '', category: 'slots', provider: 'Pragmatic Play' }),
    )
    await waitFor(() => expect(result.current.loading).toBe(false))
    expect(
      result.current.games.every(
        (g) => g.category === 'slots' && g.provider === 'Pragmatic Play',
      ),
    ).toBe(true)
  })

  it('returns empty array for non-matching search', async () => {
    const { result } = renderHook(() =>
      useGames({ search: 'xyznonexistent', category: null, provider: null }),
    )
    await waitFor(() => expect(result.current.loading).toBe(false))
    expect(result.current.games).toEqual([])
  })

  it('trims search whitespace', async () => {
    const { result: withSpaces } = renderHook(() =>
      useGames({ search: '  starburst  ', category: null, provider: null }),
    )
    const { result: without } = renderHook(() =>
      useGames({ search: 'starburst', category: null, provider: null }),
    )
    await waitFor(() => expect(withSpaces.current.loading).toBe(false))
    await waitFor(() => expect(without.current.loading).toBe(false))
    expect(withSpaces.current.games).toEqual(without.current.games)
  })
})
