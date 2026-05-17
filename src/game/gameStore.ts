import { create } from 'zustand'
import { computeTurn, createPlayers, formatTurnLog } from './gameCore'
import { rollDie } from './random'
import type { GamePhase, Player, PlayerId, TurnResult } from './types'

interface GameStore {
  phase: GamePhase
  playerCount: number
  players: Player[]
  currentPlayerIndex: number
  currentRoll: number | null
  pendingTurn: TurnResult | null
  winnerId: PlayerId | null
  turnLog: string[]
  setPlayerCount: (count: number) => void
  rollTurn: () => void
  startMovement: () => void
  completeTurn: () => void
  restart: () => void
}

const DEFAULT_PLAYER_COUNT = 2

function makeInitialState(playerCount = DEFAULT_PLAYER_COUNT) {
  return {
    phase: 'awaitingRoll' as GamePhase,
    playerCount,
    players: createPlayers(playerCount),
    currentPlayerIndex: 0,
    currentRoll: null,
    pendingTurn: null,
    winnerId: null,
    turnLog: [],
  }
}

export const useGameStore = create<GameStore>((set, get) => ({
  ...makeInitialState(),

  setPlayerCount: (count) => {
    set(makeInitialState(count))
  },

  rollTurn: () => {
    const state = get()

    if (state.phase !== 'awaitingRoll') {
      return
    }

    const player = state.players[state.currentPlayerIndex]
    const roll = rollDie()
    const pendingTurn = computeTurn(player, roll)

    set({
      phase: 'rolling',
      currentRoll: roll,
      pendingTurn,
    })
  },

  startMovement: () => {
    const turn = get().pendingTurn

    if (!turn) {
      return
    }

    if (turn.overshot || turn.path.length === 0) {
      set({ phase: 'turnComplete' })
      get().completeTurn()
      return
    }

    set({ phase: turn.link ? 'resolvingLink' : 'moving' })
  },

  completeTurn: () => {
    const state = get()
    const turn = state.pendingTurn

    if (!turn) {
      return
    }

    const players = state.players.map((player) =>
      player.id === turn.playerId ? { ...player, position: turn.final } : player,
    )
    const nextLog = [formatTurnLog(turn), ...state.turnLog].slice(0, 8)

    if (turn.won) {
      set({
        players,
        phase: 'gameOver',
        winnerId: turn.playerId,
        turnLog: nextLog,
        pendingTurn: null,
      })
      return
    }

    set({
      players,
      phase: 'awaitingRoll',
      currentPlayerIndex: (state.currentPlayerIndex + 1) % state.players.length,
      turnLog: nextLog,
      pendingTurn: null,
    })
  },

  restart: () => {
    set(makeInitialState(get().playerCount))
  },
}))
