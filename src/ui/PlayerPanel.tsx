import { useGameStore } from '../game/gameStore'

export function PlayerPanel() {
  const players = useGameStore((state) => state.players)
  const currentPlayerIndex = useGameStore((state) => state.currentPlayerIndex)

  return (
    <section className="hud-card">
      <h2>Players</h2>
      <div className="player-list">
        {players.map((player, index) => (
          <div
            key={player.id}
            className={`player-row ${index === currentPlayerIndex ? 'active' : ''}`}
          >
            <span className="player-dot" style={{ background: player.color }} />
            <span>{player.name}</span>
            <strong>{player.position === 0 ? 'Start' : player.position}</strong>
          </div>
        ))}
      </div>
    </section>
  )
}
