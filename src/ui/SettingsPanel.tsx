import { MAX_PLAYERS, MIN_PLAYERS } from '../game/constants'
import { useGameStore } from '../game/gameStore'

const playerOptions = Array.from(
  { length: MAX_PLAYERS - MIN_PLAYERS + 1 },
  (_, index) => MIN_PLAYERS + index,
)

export function SettingsPanel() {
  const playerCount = useGameStore((state) => state.playerCount)
  const setPlayerCount = useGameStore((state) => state.setPlayerCount)
  const restart = useGameStore((state) => state.restart)

  return (
    <section className="hud-card compact-card">
      <div>
        <h2>Setup</h2>
        <p className="muted">Changing players restarts the board.</p>
      </div>
      <div className="segmented" aria-label="Player count">
        {playerOptions.map((count) => (
          <button
            key={count}
            type="button"
            className={count === playerCount ? 'selected' : ''}
            onClick={() => setPlayerCount(count)}
          >
            {count}
          </button>
        ))}
      </div>
      <button className="secondary-action" type="button" onClick={restart}>
        Restart
      </button>
    </section>
  )
}
