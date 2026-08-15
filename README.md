# Casino Lobby Demo

A casino game lobby built with React 19, TypeScript, and Tailwind CSS 4. Features a virtualized game grid, real-time search, and multi-faceted filtering.

## Features

- **Virtualized game grid** — renders 100+ game cards using `@tanstack/react-virtual` with responsive column count via ResizeObserver
- **Real-time search** — debounced search across game names and providers
- **Category filter** — filter by game type (Slots, Live Casino, Table Games, Crash, Poker, Jackpot)
- **Provider filter** — filter by game provider with game count badges
- **Combined filters** — category, provider, and search work together
- **Responsive layout** — 2-6 columns based on viewport width
- **Lazy image loading** — skeleton placeholders while thumbnails load
- **Favorite toggle** — per-card favorite button with local state

## Tech Stack

- **React 19** with hooks and functional components
- **TypeScript 6** with strict mode
- **Vite 8** for bundling
- **Tailwind CSS 4** via Vite plugin
- **@tanstack/react-virtual** for virtualized list rendering
- **Vitest** + **Testing Library** for unit tests

## Project Structure

```
src/
├── components/
│   ├── CategoryFilter.tsx    # Category pill buttons
│   ├── GameCard.tsx          # Individual game card with hover effects
│   ├── GameGrid.tsx          # Virtualized responsive grid
│   ├── ProviderFilter.tsx    # Provider filter bar
│   └── SearchBar.tsx         # Debounced search input
├── hooks/
│   ├── useColumnCount.ts     # Responsive column count via ResizeObserver
│   ├── useDebounce.ts        # Generic debounce hook
│   ├── useGames.ts           # Game filtering logic (memoized)
│   └── useGames.test.ts      # Filter tests (8 cases)
├── types/
│   └── index.ts              # Game, Provider, Category types
├── data/
│   ├── games.ts              # Mock data generator (deterministic via seeded RNG)
│   └── games.test.ts         # Data integrity tests (5 cases)
├── App.tsx                   # App shell with filters and grid
└── main.tsx                  # Entry point
```

## Getting Started

```bash
npm install
npm run dev
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Type-check + production build |
| `npm test` | Run tests once |
| `npm run test:watch` | Run tests in watch mode |
| `npm run lint` | Lint with oxlint |

## Tests

13 unit tests covering:
- Game filtering by category, provider, and search term
- Combined filter behavior
- Edge cases (empty results, whitespace trimming)
- Data integrity (unique IDs, required fields, provider counts)

```bash
npm test
```

## License

MIT
