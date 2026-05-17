import type { CSSProperties } from 'react'
import { useGameStore } from '../game/gameStore'

export function WinnerDialog() {
  const phase = useGameStore((state) => state.phase)
  const players = useGameStore((state) => state.players)
  const winnerId = useGameStore((state) => state.winnerId)
  const restart = useGameStore((state) => state.restart)

  if (phase !== 'gameOver') {
    return null
  }

  const winner = players.find((player) => player.id === winnerId)

  return (
    <div className="winner-backdrop" role="dialog" aria-modal="true" aria-labelledby="winner-title">
      <div className="confetti-layer" aria-hidden="true">
        {Array.from({ length: 36 }, (_, index) => (
          <span
            key={index}
            style={{
              '--x': `${(index * 29) % 100}%`,
              '--delay': `${(index % 9) * 0.12}s`,
              '--spin': `${index % 2 === 0 ? 1 : -1}`,
            } as CSSProperties}
          />
        ))}
      </div>
      <div className="winner-dialog">
        <div className="winner-emblem" style={{ background: winner?.color }} />
        <p className="game-label">Winner</p>
        <h2 id="winner-title">{winner?.name ?? 'Player'} reached 100.</h2>
        <p className="winner-copy">Exact roll. Clean finish. Table claimed.</p>
        <button className="primary-action" type="button" onClick={restart}>
          New match
        </button>
      </div>
    </div>
  )
}
