import { useGameStore } from '../../game/gameStore'
import { PlayerToken } from './PlayerToken'

export function TokenGroup() {
  const players = useGameStore((state) => state.players)

  return (
    <group>
      {players.map((player, index) => (
        <PlayerToken
          key={player.id}
          player={player}
          playerIndex={index}
        />
      ))}
    </group>
  )
}
