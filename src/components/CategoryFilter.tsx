import { CATEGORIES, type GameCategory } from '../types'

interface CategoryFilterProps {
  active: GameCategory | null
  onChange: (category: GameCategory | null) => void
}

export function CategoryFilter({ active, onChange }: CategoryFilterProps) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
      <button
        onClick={() => onChange(null)}
        className={`shrink-0 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
          active === null
            ? 'bg-violet-600 text-white'
            : 'bg-neutral-800 text-neutral-300 hover:bg-neutral-700'
        }`}
      >
        All Games
      </button>
      {CATEGORIES.map((cat) => (
        <button
          key={cat.id}
          onClick={() => onChange(active === cat.id ? null : cat.id)}
          className={`shrink-0 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            active === cat.id
              ? 'bg-violet-600 text-white'
              : 'bg-neutral-800 text-neutral-300 hover:bg-neutral-700'
          }`}
        >
          <span className="mr-1.5">{cat.icon}</span>
          {cat.label}
        </button>
      ))}
    </div>
  )
}
