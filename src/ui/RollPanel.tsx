import { useGameStore } from '../game/gameStore'

export function RollPanel() {
  const phase = useGameStore((state) => state.phase)
  const players = useGameStore((state) => state.players)
  const currentPlayerIndex = useGameStore((state) => state.currentPlayerIndex)
  const currentRoll = useGameStore((state) => state.currentRoll)
  const rollTurn = useGameStore((state) => state.rollTurn)
  const currentPlayer = players[currentPlayerIndex]
  const canRoll = phase === 'awaitingRoll'

  return (
    <section className="hud-card roll-card">
      <div>
        <span className="eyebrow">Current turn</span>
        <h2 style={{ color: currentPlayer.color }}>{currentPlayer.name}</h2>
      </div>
      <div className="roll-face" aria-label={currentRoll ? `Rolled ${currentRoll}` : 'No roll yet'}>
        {currentRoll ?? '-'}
      </div>
      <button className="primary-action" type="button" disabled={!canRoll} onClick={rollTurn}>
        {phase === 'rolling' ? 'Rolling' : phase === 'gameOver' ? 'Game over' : 'Roll die'}
      </button>
      <p className="phase-copy">
        {phase === 'awaitingRoll' && 'Roll once, then pass the turn.'}
        {phase === 'rolling' && 'The die is settling.'}
        {(phase === 'moving' || phase === 'resolvingLink') && 'Moving on the board.'}
        {phase === 'gameOver' && 'Restart to play again.'}
      </p>
    </section>
  )
}
