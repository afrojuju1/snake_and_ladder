export type PlayerId = string

export type LinkType = 'ladder' | 'snake'

export type GamePhase =
  | 'setup'
  | 'awaitingRoll'
  | 'rolling'
  | 'moving'
  | 'resolvingLink'
  | 'turnComplete'
  | 'gameOver'

export interface BoardLink {
  type: LinkType
  start: number
  end: number
}

export interface Player {
  id: PlayerId
  name: string
  color: string
  position: number
}

export interface TurnResult {
  playerId: PlayerId
  playerName: string
  roll: number
  from: number
  target: number
  final: number
  path: number[]
  link?: BoardLink
  overshot: boolean
  won: boolean
}
