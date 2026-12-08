import { useEffect, useMemo, useState } from 'react'
import { CELL_COUNT, Goal, LEVELS, LevelId, rollBoard, winningCells } from './game/board'
import { Item } from './game/items'

interface Game {
  level: LevelId
  goal: Goal
  cells: Item[]
  marked: boolean[]
  rollId: number
}

const STORAGE_KEY = 'traveler:game:v2'

function loadGame(): Game | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const g = JSON.parse(raw) as Game
    if (g.cells?.length !== CELL_COUNT || !LEVELS[g.level]) return null
    return g
  } catch {
    return null
  }
}

function saveGame(game: Game | null) {
  try {
    if (game) localStorage.setItem(STORAGE_KEY, JSON.stringify(game))
    else localStorage.removeItem(STORAGE_KEY)
  } catch {
    /* storage unavailable: the game still works, it just won't survive a reload */
  }
}

const newGame = (level: LevelId, goal: Goal): Game => ({
  level,
  goal,
  cells: rollBoard(level),
  marked: Array(CELL_COUNT).fill(false),
  rollId: Date.now(),
})

export default function App() {
  const [game, setGame] = useState<Game | null>(loadGame)
  const [level, setLevel] = useState<LevelId>(game?.level ?? 'easy')
  const [goal, setGoal] = useState<Goal>(game?.goal ?? 'line')
  const [screen, setScreen] = useState<'setup' | 'board'>(game ? 'board' : 'setup')

  useEffect(() => saveGame(game), [game])

  const start = () => {
    setGame(newGame(level, goal))
    setScreen('board')
  }

  if (screen === 'setup' || !game) {
    return (
      <Setup
        level={level}
        goal={goal}
        onLevel={setLevel}
        onGoal={setGoal}
        onStart={start}
        onResume={game ? () => setScreen('board') : undefined}
      />
    )
  }

  return (
    <Board
      game={game}
      onToggle={(i) =>
        setGame((g) => g && { ...g, marked: g.marked.map((m, j) => (j === i ? !m : m)) })
      }
      onReroll={() => setGame(newGame(game.level, game.goal))}
      onMenu={() => setScreen('setup')}
    />
  )
}

function Setup(props: {
  level: LevelId
  goal: Goal
  onLevel: (l: LevelId) => void
  onGoal: (g: Goal) => void
  onStart: () => void
  onResume?: () => void
}) {
  return (
    <main className="setup">
      <header className="brand">
        <div className="brand-dice" aria-hidden>
          <span>🚗</span>
          <span>🌳</span>
          <span>🐄</span>
        </div>
        <h1>Traveler</h1>
        <p>Spot things out the window. Cover five in a row to win!</p>
      </header>

      <section>
        <h2>Difficulty</h2>
        <div className="options">
          {Object.values(LEVELS).map((l) => (
            <button
              key={l.id}
              className={`option ${l.id}`}
              aria-pressed={props.level === l.id}
              onClick={() => props.onLevel(l.id)}>
              <strong>{l.label}</strong>
              <span>{l.blurb}</span>
            </button>
          ))}
        </div>
      </section>

      <section>
        <h2>Goal</h2>
        <div className="options row">
          <button
            className="option"
            aria-pressed={props.goal === 'line'}
            onClick={() => props.onGoal('line')}>
            <strong>5 in a Row</strong>
            <span>Across, down, or corner to corner</span>
          </button>
          <button
            className="option"
            aria-pressed={props.goal === 'blackout'}
            onClick={() => props.onGoal('blackout')}>
            <strong>Blackout</strong>
            <span>Cover the whole board</span>
          </button>
        </div>
      </section>

      <button className="primary" onClick={props.onStart}>
        🎲 Roll the cubes!
      </button>
      {props.onResume && (
        <button className="secondary" onClick={props.onResume}>
          Back to my board
        </button>
      )}
    </main>
  )
}

function Board(props: {
  game: Game
  onToggle: (i: number) => void
  onReroll: () => void
  onMenu: () => void
}) {
  const { cells, marked, goal, level, rollId } = props.game
  const winners = useMemo(() => winningCells(marked, goal), [marked, goal])
  const [confirmReroll, setConfirmReroll] = useState(false)
  const covered = marked.filter(Boolean).length
  const inProgress = marked.some(Boolean) && !winners

  useEffect(() => {
    if (!confirmReroll) return
    const t = setTimeout(() => setConfirmReroll(false), 3000)
    return () => clearTimeout(t)
  }, [confirmReroll])

  const reroll = () => {
    if (inProgress && !confirmReroll) {
      setConfirmReroll(true)
      return
    }
    setConfirmReroll(false)
    props.onReroll()
  }

  return (
    <main className="board-screen">
      <header className="board-header">
        <button className="link" onClick={props.onMenu}>
          ‹ Menu
        </button>
        <div className="badges">
          <span className={`badge ${level}`}>{LEVELS[level].label}</span>
          <span className="badge goal">{goal === 'line' ? '5 in a Row' : 'Blackout'}</span>
        </div>
        <span className="count" aria-label={`${covered} of ${CELL_COUNT} covered`}>
          {covered}/{CELL_COUNT}
        </span>
      </header>

      <div className="tray" key={rollId}>
        {cells.map((item, i) => {
          const on = marked[i]
          const win = winners?.has(i)
          return (
            <button
              key={i}
              className={`cube ${on ? 'on' : ''} ${win ? 'win' : ''}`}
              style={{ animationDelay: `${(i % 5) * 40 + Math.floor(i / 5) * 40}ms` }}
              aria-pressed={on}
              aria-label={item.name}
              onClick={() => props.onToggle(i)}>
              <span className="emoji">{item.emoji}</span>
              <span className="name">{item.name}</span>
              {on && <span className="check" aria-hidden>✓</span>}
            </button>
          )
        })}
      </div>

      {winners ? (
        <div className="win-banner" role="status">
          <div className="confetti" aria-hidden>
            🎉🚗🎉
          </div>
          <h2>{goal === 'line' ? 'Five in a row!' : 'Blackout!'}</h2>
          <p>You win!</p>
          <button className="primary" onClick={reroll}>
            🎲 Play again
          </button>
        </div>
      ) : (
        <footer className="board-footer">
          <p className="hint">Tap a picture when you spot it. Tap again to undo.</p>
          <button className={confirmReroll ? 'warn' : 'secondary'} onClick={reroll}>
            {confirmReroll ? 'Tap again to start over' : '🎲 Roll a new board'}
          </button>
        </footer>
      )}
    </main>
  )
}
