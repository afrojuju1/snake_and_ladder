import { MAX_PLAYERS, MIN_PLAYERS } from '../game/constants'
import { useGameStore } from '../game/gameStore'
import { useCameraStore } from '../scene/camera/cameraStore'
import { ThemeSelector } from './ThemeSelector'

const playerOptions = Array.from(
  { length: MAX_PLAYERS - MIN_PLAYERS + 1 },
  (_, index) => MIN_PLAYERS + index,
)

export function SettingsPanel() {
  const playerCount = useGameStore((state) => state.playerCount)
  const setPlayerCount = useGameStore((state) => state.setPlayerCount)
  const restart = useGameStore((state) => state.restart)
  const cameraMode = useCameraStore((state) => state.cameraMode)
  const setCameraMode = useCameraStore((state) => state.setCameraMode)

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
      <div className="setup-block">
        <span className="setup-label">Theme</span>
        <ThemeSelector compact />
      </div>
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
      <button className="secondary-action" type="button" onClick={restart}>
        Restart
      </button>
    </section>
  )
}
