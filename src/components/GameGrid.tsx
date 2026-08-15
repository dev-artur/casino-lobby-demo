import { useRef, useCallback, useMemo } from 'react'
import { useVirtualizer } from '@tanstack/react-virtual'
import { GameCard } from './GameCard'
import type { Game } from '../types'
import { useColumnCount } from '../hooks/useColumnCount'

interface GameGridProps {
  games: Game[]
  loading?: boolean
}

export function GameGrid({ games, loading = false }: GameGridProps) {
  const parentRef = useRef<HTMLDivElement>(null)
  const columns = useColumnCount(parentRef)

  const rows = useMemo(() => {
    const result: Game[][] = []
    for (let i = 0; i < games.length; i += columns) {
      result.push(games.slice(i, i + columns))
    }
    return result
  }, [games, columns])

  const virtualizer = useVirtualizer({
    count: rows.length,
    getScrollElement: () => parentRef.current,
    estimateSize: useCallback(() => 280, []),
    gap: 16,
    overscan: 3,
  })

  return (
    <div ref={parentRef} className="h-[calc(100vh-220px)] overflow-auto scrollbar-hide">
      {loading ? (
        <div
          className="grid gap-4 px-1"
          style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
        >
          {Array.from({ length: columns * 3 }, (_, i) => (
            <div key={i} className="rounded-xl overflow-hidden bg-neutral-800">
              <div className="aspect-[3/2] bg-neutral-700 animate-pulse" />
              <div className="p-2 sm:p-3">
                <div className="h-4 w-3/4 bg-neutral-700 rounded animate-pulse" />
                <div className="h-3 w-1/2 bg-neutral-700 rounded animate-pulse mt-2" />
              </div>
            </div>
          ))}
        </div>
      ) : games.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-neutral-400">
          <svg className="w-16 h-16 mb-4 text-neutral-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <p className="text-lg font-medium">No games found</p>
          <p className="text-sm mt-1">Try adjusting your search or filters</p>
        </div>
      ) : (
        <>
          <div
            className="relative w-full"
            style={{ height: `${virtualizer.getTotalSize()}px` }}
          >
            {virtualizer.getVirtualItems().map((virtualRow) => (
              <div
                key={virtualRow.key}
                ref={virtualizer.measureElement}
                data-index={virtualRow.index}
                className="absolute top-0 left-0 w-full"
                style={{
                  transform: `translateY(${virtualRow.start}px)`,
                }}
              >
                <div
                  className="grid gap-4 px-1"
                  style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
                >
                  {rows[virtualRow.index].map((game) => (
                    <GameCard key={game.id} game={game} />
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="text-center py-4 text-sm text-neutral-500">
            Showing {games.length} games
          </div>
        </>
      )}
    </div>
  )
}
