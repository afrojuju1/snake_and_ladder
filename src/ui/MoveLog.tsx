import { useGameStore } from '../game/gameStore'

export function MoveLog() {
  const turnLog = useGameStore((state) => state.turnLog)

  return (
    <section className="hud-card move-log">
      <h2>Move log</h2>
      {turnLog.length === 0 ? (
        <p className="muted">Roll to start the first move.</p>
      ) : (
        <ol>
          {turnLog.map((entry, index) => (
            <li key={`${entry}-${index}`}>{entry}</li>
          ))}
        </ol>
      )}
    </section>
  )
}
