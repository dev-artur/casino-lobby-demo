# Casino Lobby Demo

[![CI](https://github.com/dev-artur/casino-lobby-demo/actions/workflows/ci.yml/badge.svg)](https://github.com/dev-artur/casino-lobby-demo/actions/workflows/ci.yml)

**[Live demo → casino-lobby-demo.vercel.app](https://casino-lobby-demo.vercel.app)**

A frontend demo of a casino game lobby — the kind of filtered, searchable game grid you'd find on sites like Stake or 1win.

Built with React 19, TypeScript, Vite, and Tailwind CSS 4.

## Running it locally

```
npm install
npm run dev
```

## What's inside

- Virtualized grid with `@tanstack/react-virtual` — renders 90+ game cards without DOM bloat, responsive 2-6 columns via ResizeObserver
- Async data layer with loading skeletons and error handling — mock data served through an async API module to mirror how a real backend integration would work
- Filters (category, provider, search) synced to URL params, so filtered views are shareable and browser back/forward works
- Debounced search across game names and providers

## Tests

```
npm test
```

14 tests covering filter logic, async loading states, data integrity, and edge cases.

## License

MIT
