import type { Game, GameCategory, Provider } from '../types'

const PROVIDER_NAMES = [
  'Evolution',
  'Pragmatic Play',
  'NetEnt',
  'Microgaming',
  'Play\'n GO',
  'Yggdrasil',
  'Red Tiger',
  'Hacksaw Gaming',
  'Push Gaming',
  'Nolimit City',
  'Relax Gaming',
  'Big Time Gaming',
]

const SLOT_NAMES = [
  'Book of Ra', 'Starburst', 'Gonzo\'s Quest', 'Sweet Bonanza', 'Gates of Olympus',
  'Big Bass Bonanza', 'Wolf Gold', 'Dog House', 'Sugar Rush', 'Fruit Party',
  'Reactoonz', 'Fire Joker', 'Dead or Alive', 'Jammin\' Jars', 'Razor Shark',
  'Mental', 'San Quentin', 'Tombstone', 'Chaos Crew', 'Money Train',
  'Wanted Dead or Wild', 'Buffalo King', 'Release the Kraken', 'Rise of Merlin',
  'Legacy of Dead', 'John Hunter', 'Madame Destiny', 'Wild West Gold',
  'Floating Dragon', 'Eye of Cleopatra', 'Hot Fiesta', 'Great Rhino',
  'Piggy Bank Bills', 'Aztec Gems', 'Extra Juicy', 'Wild Wild Riches',
]

const LIVE_NAMES = [
  'Lightning Roulette', 'Crazy Time', 'Dream Catcher', 'Monopoly Live',
  'Mega Ball', 'Lightning Blackjack', 'Speed Baccarat', 'Auto Roulette',
  'Cash or Crash', 'Gonzo\'s Treasure Hunt', 'Lightning Dice', 'Side Bet City',
]

const TABLE_NAMES = [
  'European Roulette', 'French Roulette', 'Blackjack Classic', 'Baccarat Pro',
  'Casino Hold\'em', 'Three Card Poker', 'Caribbean Stud', 'Pai Gow Poker',
  'Craps', 'Red Dog', 'Oasis Poker', 'Punto Banco',
]

const CRASH_NAMES = [
  'Aviator', 'Spaceman', 'Cash or Crash', 'Plinko',
  'Mines', 'Dice', 'Hi-Lo', 'Keno',
  'Limbo', 'Tower', 'Rocket', 'Balloon',
]

const POKER_NAMES = [
  'Texas Hold\'em', 'Omaha Hi', 'Seven Card Stud', 'Razz',
  'HORSE', 'Short Deck', 'Open Face Chinese', 'Badugi',
]

const JACKPOT_NAMES = [
  'Mega Moolah', 'Major Millions', 'Mega Fortune', 'Hall of Gods',
  'Arabian Nights', 'Divine Fortune', 'Joker Millions', 'Empire Fortune',
  'Treasure Nile', 'King Cashalot', 'Wow Pot', 'Sisters of Oz',
]

function seededRandom(seed: number): () => number {
  let s = seed
  return () => {
    s = (s * 1103515245 + 12345) & 0x7fffffff
    return s / 0x7fffffff
  }
}

function generateGames(
  names: string[],
  category: GameCategory,
  startId: number,
  rng: () => number,
): Game[] {
  return names.map((name, i) => ({
    id: startId + i,
    name,
    provider: PROVIDER_NAMES[Math.floor(rng() * PROVIDER_NAMES.length)],
    category,
    thumbnail: `https://picsum.photos/seed/${startId + i}/300/200`,
    isNew: rng() > 0.8,
    isFeatured: rng() > 0.85,
    rating: Math.round((3.5 + rng() * 1.5) * 10) / 10,
  }))
}

const rng = seededRandom(42)

export const games: Game[] = [
  ...generateGames(SLOT_NAMES, 'slots', 1, rng),
  ...generateGames(LIVE_NAMES, 'live-casino', 100, rng),
  ...generateGames(TABLE_NAMES, 'table-games', 200, rng),
  ...generateGames(CRASH_NAMES, 'crash', 300, rng),
  ...generateGames(POKER_NAMES, 'poker', 400, rng),
  ...generateGames(JACKPOT_NAMES, 'jackpot', 500, rng),
]

export const providers: Provider[] = PROVIDER_NAMES.map((name) => {
  const id = name.toLowerCase().replace(/[^a-z0-9]/g, '-')
  return {
    id,
    name,
    logo: name.charAt(0).toUpperCase(),
    gameCount: games.filter((g) => g.provider === name).length,
  }
}).sort((a, b) => b.gameCount - a.gameCount)
