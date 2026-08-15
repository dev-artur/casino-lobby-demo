import { SearchBar } from './components/SearchBar'
import { CategoryFilter } from './components/CategoryFilter'
import { ProviderFilter } from './components/ProviderFilter'
import { GameGrid } from './components/GameGrid'
import { useGames } from './hooks/useGames'
import { useDebounce } from './hooks/useDebounce'
import { useLobbyFilters } from './hooks/useLobbyFilters'

export default function App() {
  const { filters, setSearch, setCategory, setProvider } = useLobbyFilters()

  const debouncedSearch = useDebounce(filters.search, 200)
  const { games: filteredGames, loading, error } = useGames({
    search: debouncedSearch,
    category: filters.category,
    provider: filters.provider,
  })

  return (
    <div className="min-h-screen bg-[#0a0a0b] text-white">
      <header className="sticky top-0 z-50 bg-[#0a0a0b]/80 backdrop-blur-xl border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 py-3 sm:py-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-violet-600 rounded-lg flex items-center justify-center text-sm font-bold shrink-0">
                C
              </div>
              <h1 className="text-lg font-semibold tracking-tight">Casino Lobby</h1>
            </div>
            <div className="hidden sm:block w-full max-w-md ml-6">
              <SearchBar value={filters.search} onChange={setSearch} />
            </div>
          </div>
          <div className="mb-3 sm:hidden">
            <SearchBar value={filters.search} onChange={setSearch} />
          </div>
          <CategoryFilter active={filters.category} onChange={setCategory} />
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-4">
        <div className="mb-4">
          <ProviderFilter active={filters.provider} onChange={setProvider} />
        </div>

        {error ? (
          <div className="flex flex-col items-center justify-center py-20 text-neutral-400">
            <p className="text-lg font-medium text-red-400">{error}</p>
            <button
              onClick={() => setSearch(filters.search)}
              className="mt-3 px-4 py-2 text-sm bg-neutral-800 hover:bg-neutral-700 rounded-lg transition-colors"
            >
              Try again
            </button>
          </div>
        ) : (
          <GameGrid games={filteredGames} loading={loading} />
        )}
      </main>
    </div>
  )
}
