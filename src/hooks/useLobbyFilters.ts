import { useState, useEffect } from 'react'
import type { GameCategory } from '../types'
import { CATEGORIES } from '../types'

const VALID_CATEGORIES = new Set<string>(CATEGORIES.map((c) => c.id))

function isValidCategory(value: string | null): value is GameCategory {
  return value !== null && VALID_CATEGORIES.has(value)
}

function getFiltersFromURL() {
  const params = new URLSearchParams(window.location.search)
  const rawCategory = params.get('category')

  return {
    search: params.get('q') ?? '',
    category: isValidCategory(rawCategory) ? rawCategory : null,
    provider: params.get('provider'),
  }
}

function updateURL(
  filters: { search: string; category: GameCategory | null; provider: string | null },
  replace: boolean,
) {
  const params = new URLSearchParams()
  if (filters.search) params.set('q', filters.search)
  if (filters.category) params.set('category', filters.category)
  if (filters.provider) params.set('provider', filters.provider)

  const url = params.size > 0 ? `?${params}` : window.location.pathname
  if (replace) {
    history.replaceState(null, '', url)
  } else {
    history.pushState(null, '', url)
  }
}

export function useLobbyFilters() {
  const [filters, setFilters] = useState(getFiltersFromURL)

  useEffect(() => {
    const handlePopState = () => setFilters(getFiltersFromURL())
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const setSearch = (value: string) => {
    const next = { ...filters, search: value }
    setFilters(next)
    updateURL(next, true)
  }

  const setCategory = (value: GameCategory | null) => {
    const next = { ...filters, category: value }
    setFilters(next)
    updateURL(next, false)
  }

  const setProvider = (value: string | null) => {
    const next = { ...filters, provider: value }
    setFilters(next)
    updateURL(next, false)
  }

  return { filters, setSearch, setCategory, setProvider }
}
