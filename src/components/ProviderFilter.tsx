import { providers } from '../data/games'

interface ProviderFilterProps {
  active: string | null
  onChange: (provider: string | null) => void
}

export function ProviderFilter({ active, onChange }: ProviderFilterProps) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
      <button
        onClick={() => onChange(null)}
        className={`shrink-0 px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
          active === null
            ? 'bg-violet-600/20 text-violet-400 border border-violet-500/50'
            : 'bg-neutral-800/50 text-neutral-400 border border-neutral-700 hover:border-neutral-600'
        }`}
      >
        All Providers
      </button>
      {providers.map((p) => (
        <button
          key={p.id}
          onClick={() => onChange(active === p.name ? null : p.name)}
          className={`shrink-0 px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
            active === p.name
              ? 'bg-violet-600/20 text-violet-400 border border-violet-500/50'
              : 'bg-neutral-800/50 text-neutral-400 border border-neutral-700 hover:border-neutral-600'
          }`}
        >
          {p.name}
          <span className="ml-1 text-neutral-500">{p.gameCount}</span>
        </button>
      ))}
    </div>
  )
}
