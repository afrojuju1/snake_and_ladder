import { MAX_PLAYERS, MIN_PLAYERS } from '../game/constants'
import { useGameStore } from '../game/gameStore'
import { useCameraStore } from '../scene/camera/cameraStore'
import { ThemeSelector } from './ThemeSelector'

const playerOptions = Array.from(
  { length: MAX_PLAYERS - MIN_PLAYERS + 1 },
  (_, index) => MIN_PLAYERS + index,
)

const colorOptions = [
  '#e84c3d',
  '#2266d5',
  '#12a871',
  '#f2b632',
  '#8b5cf6',
  '#ec4899',
]

export function PreGameSetup() {
  const phase = useGameStore((state) => state.phase)
  const playerCount = useGameStore((state) => state.playerCount)
  const players = useGameStore((state) => state.players)
  const audioEnabled = useGameStore((state) => state.audioEnabled)
  const setPlayerCount = useGameStore((state) => state.setPlayerCount)
  const updatePlayerName = useGameStore((state) => state.updatePlayerName)
  const updatePlayerColor = useGameStore((state) => state.updatePlayerColor)
  const toggleAudio = useGameStore((state) => state.toggleAudio)
  const startGame = useGameStore((state) => state.startGame)
  const cameraMode = useCameraStore((state) => state.cameraMode)
  const setCameraMode = useCameraStore((state) => state.setCameraMode)

  if (phase !== 'setup') {
    return null
  }

  return (
    <section className="setup-overlay" aria-label="Game setup">
      <div className="setup-card">
        <div className="setup-copy">
          <p className="game-label">Ready the table</p>
          <h2>Set players, pick the view, then roll.</h2>
        </div>

        <div className="setup-block">
          <span className="setup-label">Players</span>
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
        </div>

        <div className="setup-block">
          <span className="setup-label">Theme</span>
          <ThemeSelector />
        </div>

        <div className="setup-roster">
          {players.map((player, index) => (
            <label key={player.id} className="setup-player">
              <span className="setup-label">Player {index + 1}</span>
              <input
                type="text"
                value={player.name}
                maxLength={18}
                onChange={(event) => updatePlayerName(player.id, event.target.value)}
              />
              <span className="color-row" aria-label={`${player.name} color`}>
                {colorOptions.map((color) => (
                  <button
                    key={color}
                    type="button"
                    className={player.color === color ? 'color-swatch selected' : 'color-swatch'}
                    style={{ background: color }}
                    aria-label={`Use color ${color}`}
                    onClick={() => updatePlayerColor(player.id, color)}
                  />
                ))}
              </span>
            </label>
          ))}
        </div>

        <div className="setup-grid">
          <div className="setup-block">
            <span className="setup-label">Camera</span>
            <div className="segmented camera-toggle" aria-label="Camera view">
              <button
                type="button"
                className={cameraMode === 'cinematic' ? 'selected' : ''}
                onClick={() => setCameraMode('cinematic')}
              >
                Cinematic
              </button>
              <button
                type="button"
                className={cameraMode === 'adventure' ? 'selected' : ''}
                onClick={() => setCameraMode('adventure')}
              >
                Adventure
              </button>
              <button
                type="button"
                className={cameraMode === 'top' ? 'selected' : ''}
                onClick={() => setCameraMode('top')}
              >
                Top
              </button>
              <button
                type="button"
                className={cameraMode === 'explore' ? 'selected' : ''}
                onClick={() => setCameraMode('explore')}
              >
                Explore
              </button>
            </div>
          </div>

          <div className="setup-block">
            <span className="setup-label">Sound</span>
            <button
              type="button"
              className={audioEnabled ? 'toggle-action selected' : 'toggle-action'}
              onClick={toggleAudio}
            >
              {audioEnabled ? 'On' : 'Off'}
            </button>
          </div>
        </div>

        <button className="primary-action start-action" type="button" onClick={startGame}>
          Start game
        </button>
      </div>
    </section>
  )
}
