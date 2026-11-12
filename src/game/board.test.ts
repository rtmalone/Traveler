import { describe, expect, it } from 'vitest'
import { ITEMS, itemsByTier } from './items'
import {
  CELL_COUNT,
  Cell,
  LEVELS,
  LINES,
  LevelId,
  isBlackout,
  rollBoard,
  tierCounts,
  winningCells,
  winningLines,
} from './board'

const levels = Object.keys(LEVELS) as LevelId[]

// Small deterministic RNG so failures are reproducible.
const seeded = (seed: number) => () => {
  seed = (seed * 1664525 + 1013904223) % 4294967296
  return seed / 4294967296
}

const allPictures = (n = CELL_COUNT): Cell[] =>
  ITEMS.slice(0, n).map((item) => ({ kind: 'item', item }))

describe('item catalogue', () => {
  it('has unique ids', () => {
    expect(new Set(ITEMS.map((i) => i.id)).size).toBe(ITEMS.length)
  })

  it('has enough of each tier to fill any board with no repeats', () => {
    for (const id of levels) {
      const counts = tierCounts(LEVELS[id], CELL_COUNT)
      for (const [tier, n] of counts) {
        // Require some slack beyond the minimum so boards actually vary.
        expect(itemsByTier(tier).length).toBeGreaterThanOrEqual(n + 5)
      }
    }
  })
})

describe('rollBoard', () => {
  it.each(levels)('%s boards have 25 cells, unique pictures, and capped free squares', (id) => {
    for (let seed = 1; seed <= 200; seed++) {
      const cells = rollBoard(id, seeded(seed))
      expect(cells).toHaveLength(CELL_COUNT)
      const ids = cells.flatMap((c) => (c.kind === 'item' ? [c.item.id] : []))
      expect(new Set(ids).size).toBe(ids.length)
      expect(CELL_COUNT - ids.length).toBeLessThanOrEqual(LEVELS[id].maxX)
    }
  })

  it('easy uses only common items; hard includes rare ones', () => {
    for (let seed = 1; seed <= 50; seed++) {
      const easy = rollBoard('easy', seeded(seed))
      expect(easy.every((c) => c.kind === 'x' || c.item.tier === 1)).toBe(true)
      const hard = rollBoard('hard', seeded(seed))
      expect(hard.some((c) => c.kind === 'item' && c.item.tier === 3)).toBe(true)
    }
  })

  it('produces different boards on different rolls', () => {
    const a = JSON.stringify(rollBoard('medium', seeded(1)))
    const b = JSON.stringify(rollBoard('medium', seeded(2)))
    expect(a).not.toBe(b)
  })
})

describe('winning', () => {
  it('has 12 lines of 5', () => {
    expect(LINES).toHaveLength(12)
    expect(LINES.every((l) => l.length === 5)).toBe(true)
  })

  it('detects rows, columns and both diagonals', () => {
    const cells = allPictures()
    for (const line of LINES) {
      const marked = Array(CELL_COUNT).fill(false)
      line.forEach((i) => (marked[i] = true))
      expect(winningLines(cells, marked)).toEqual([line])
    }
  })

  it('does not win with 4 in a row', () => {
    const marked = Array(CELL_COUNT).fill(false)
    ;[0, 1, 2, 3].forEach((i) => (marked[i] = true))
    expect(winningCells(allPictures(), marked, 'line')).toBeNull()
  })

  it('counts X squares as covered', () => {
    const cells = allPictures()
    cells[2] = { kind: 'x' }
    const marked = Array(CELL_COUNT).fill(false)
    ;[0, 1, 3, 4].forEach((i) => (marked[i] = true))
    expect(winningCells(cells, marked, 'line')).toEqual(new Set([0, 1, 2, 3, 4]))
  })

  it('blackout needs every square', () => {
    const cells = allPictures()
    const marked = Array(CELL_COUNT).fill(true)
    marked[12] = false
    expect(isBlackout(cells, marked)).toBe(false)
    expect(winningCells(cells, marked, 'blackout')).toBeNull()
    marked[12] = true
    expect(winningCells(cells, marked, 'blackout')?.size).toBe(CELL_COUNT)
  })
})
