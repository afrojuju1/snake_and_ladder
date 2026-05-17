import { boardLinks } from './boardConfig'
import { MAX_PLAYERS, MIN_PLAYERS, PLAYER_COLORS, TOTAL_CELLS } from './constants'
import { buildWalkingPath } from './movement'
import type { BoardLink, Player, TurnResult } from './types'

export function createPlayers(count: number): Player[] {
  const safeCount = Math.min(MAX_PLAYERS, Math.max(MIN_PLAYERS, count))

  return Array.from({ length: safeCount }, (_, index) => ({
    id: `player-${index + 1}`,
    name: `Player ${index + 1}`,
    color: PLAYER_COLORS[index],
    position: 0,
  }))
}

export function getBoardLink(cell: number): BoardLink | undefined {
  return boardLinks.find((link) => link.start === cell)
}

export function computeTurn(player: Player, roll: number): TurnResult {
  const target = player.position + roll

  if (target > TOTAL_CELLS) {
    return {
      playerId: player.id,
      playerName: player.name,
      roll,
      from: player.position,
      target,
      final: player.position,
      path: [],
      overshot: true,
      won: false,
    }
  }

  const link = getBoardLink(target)
  const final = link?.end ?? target
  const path = buildWalkingPath(player.position, target)

  if (link) {
    path.push(final)
  }

  return {
    playerId: player.id,
    playerName: player.name,
    roll,
    from: player.position,
    target,
    final,
    path,
    link,
    overshot: false,
    won: final === TOTAL_CELLS,
  }
}

export function formatTurnLog(turn: TurnResult) {
  if (turn.overshot) {
    return `${turn.playerName} rolled ${turn.roll}, needed exact count, and stayed on ${turn.from}.`
  }

  if (turn.link?.type === 'ladder') {
    return `${turn.playerName} rolled ${turn.roll}, landed on ${turn.target}, and climbed to ${turn.final}.`
  }

  if (turn.link?.type === 'snake') {
    return `${turn.playerName} rolled ${turn.roll}, landed on ${turn.target}, and slid to ${turn.final}.`
  }

  if (turn.won) {
    return `${turn.playerName} rolled ${turn.roll} and reached 100 exactly.`
  }

  return `${turn.playerName} rolled ${turn.roll} and moved to ${turn.final}.`
}
