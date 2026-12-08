import { Item, Tier, itemsByTier } from './items'

export const SIZE = 5
export const CELL_COUNT = SIZE * SIZE

export type LevelId = 'easy' | 'medium' | 'hard'
export type Goal = 'line' | 'blackout'

export interface Level {
  id: LevelId
  label: string
  blurb: string
  /** Share of the picture squares drawn from each tier. */
  mix: Partial<Record<Tier, number>>
}

export const LEVELS: Record<LevelId, Level> = {
  easy: {
    id: 'easy',
    label: 'Easy',
    blurb: 'Everyday sights like cars, trees, and stop signs',
    mix: { 1: 1 },
  },
  medium: {
    id: 'medium',
    label: 'Medium',
    blurb: 'Farm animals, trains, and emergency vehicles join in',
    mix: { 1: 0.35, 2: 0.65 },
  },
  hard: {
    id: 'hard',
    label: 'Hard',
    blurb: 'Rare finds like deer, rainbows, and Ferris wheels',
    mix: { 1: 0.15, 2: 0.35, 3: 0.5 },
  },
}

export type Rng = () => number

export function shuffle<T>(list: T[], rng: Rng = Math.random): T[] {
  const a = [...list]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/** Split `total` picture squares across tiers according to the level's mix. */
export function tierCounts(level: Level, total: number): Map<Tier, number> {
  const tiers = (Object.keys(level.mix).map(Number) as Tier[]).sort()
  const counts = new Map<Tier, number>()
  let assigned = 0
  for (const t of tiers) {
    const n = Math.floor((level.mix[t] ?? 0) * total)
    counts.set(t, n)
    assigned += n
  }
  // Hand leftovers to the highest tier so harder levels stay hard.
  const top = tiers[tiers.length - 1]
  counts.set(top, (counts.get(top) ?? 0) + (total - assigned))
  return counts
}

/** Roll all 25 cubes for a level. Every picture on a board is unique. */
export function rollBoard(levelId: LevelId, rng: Rng = Math.random): Item[] {
  const pictures: Item[] = []
  for (const [tier, n] of tierCounts(LEVELS[levelId], CELL_COUNT)) {
    pictures.push(...shuffle(itemsByTier(tier), rng).slice(0, n))
  }
  return shuffle(pictures, rng)
}

/** All 12 winning lines: 5 rows, 5 columns, 2 diagonals. */
export const LINES: number[][] = (() => {
  const lines: number[][] = []
  const range = [...Array(SIZE).keys()]
  for (const r of range) lines.push(range.map((c) => r * SIZE + c))
  for (const c of range) lines.push(range.map((r) => r * SIZE + c))
  lines.push(range.map((i) => i * SIZE + i))
  lines.push(range.map((i) => i * SIZE + (SIZE - 1 - i)))
  return lines
})()

export function winningLines(marked: boolean[]): number[][] {
  return LINES.filter((line) => line.every((i) => marked[i]))
}

export function isBlackout(marked: boolean[]): boolean {
  return marked.length === CELL_COUNT && marked.every(Boolean)
}

export function winningCells(marked: boolean[], goal: Goal): Set<number> | null {
  if (goal === 'blackout') {
    return isBlackout(marked) ? new Set(marked.map((_, i) => i)) : null
  }
  const lines = winningLines(marked)
  return lines.length ? new Set(lines.flat()) : null
}
