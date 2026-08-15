import { useState } from 'react'
import type { Game } from '../types'

interface GameCardProps {
  game: Game
}

export function GameCard({ game }: GameCardProps) {
  const [imageLoaded, setImageLoaded] = useState(false)
  const [isFavorite, setIsFavorite] = useState(false)

  return (
    <div className="group relative rounded-xl overflow-hidden bg-neutral-800 transition-transform sm:hover:scale-[1.02] sm:hover:shadow-xl sm:hover:shadow-violet-500/10">
      <div className="relative aspect-[3/2]">
        {!imageLoaded && (
          <div className="absolute inset-0 bg-neutral-700 animate-pulse" />
        )}
        <img
          src={game.thumbnail}
          alt={game.name}
          loading="lazy"
          onLoad={() => setImageLoaded(true)}
          className={`w-full h-full object-cover transition-opacity ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity hidden sm:block" />

        <button
          className="absolute inset-0 items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hidden sm:flex"
        >
          <span className="px-6 py-2.5 bg-violet-600 hover:bg-violet-500 text-white text-sm font-semibold rounded-lg transition-colors shadow-lg">
            Play Now
          </span>
        </button>

        <button
          onClick={(e) => {
            e.stopPropagation()
            setIsFavorite(!isFavorite)
          }}
          className="absolute top-1.5 right-1.5 sm:top-2 sm:right-2 p-1 sm:p-1.5 rounded-full bg-black/40 backdrop-blur-sm sm:opacity-0 sm:group-hover:opacity-100 transition-opacity hover:bg-black/60"
        >
          <svg
            className={`w-3.5 h-3.5 sm:w-4 sm:h-4 transition-colors ${isFavorite ? 'text-red-500 fill-red-500' : 'text-white'}`}
            fill={isFavorite ? 'currentColor' : 'none'}
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
            />
          </svg>
        </button>

        {game.isNew && (
          <span className="absolute top-1.5 left-1.5 sm:top-2 sm:left-2 px-1.5 sm:px-2 py-0.5 bg-emerald-500 text-white text-[9px] sm:text-[10px] font-bold uppercase rounded tracking-wider">
            New
          </span>
        )}
      </div>

      <div className="p-2 sm:p-3">
        <h3 className="text-xs sm:text-sm font-medium text-white truncate">{game.name}</h3>
        <p className="text-[11px] sm:text-xs text-neutral-400 mt-0.5">{game.provider}</p>
      </div>
    </div>
  )
}
