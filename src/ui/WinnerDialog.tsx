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
      <div className="winner-dialog">
        <p className="game-label">Winner</p>
        <h2 id="winner-title">{winner?.name ?? 'Player'} reached 100.</h2>
        <button className="primary-action" type="button" onClick={restart}>
          Play again
        </button>
      </div>
    </div>
  )
}
