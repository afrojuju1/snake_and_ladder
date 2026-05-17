import { create } from 'zustand'
import { computeTurn, createPlayers, formatTurnLog } from './gameCore'
import { rollDie } from './random'
import type { GamePhase, Player, PlayerId, TurnResult } from './types'

interface GameStore {
  phase: GamePhase
  playerCount: number
  players: Player[]
  audioEnabled: boolean
  currentPlayerIndex: number
  currentRoll: number | null
  pendingTurn: TurnResult | null
  winnerId: PlayerId | null
  turnLog: string[]
  setPlayerCount: (count: number) => void
  updatePlayerName: (playerId: PlayerId, name: string) => void
  updatePlayerColor: (playerId: PlayerId, color: string) => void
  toggleAudio: () => void
  startGame: () => void
  rollTurn: () => void
  startMovement: () => void
  completeTurn: () => void
  restart: () => void
}

const DEFAULT_PLAYER_COUNT = 2

function makeInitialState(
  playerCount = DEFAULT_PLAYER_COUNT,
  players = createPlayers(playerCount),
  audioEnabled = true,
) {
  return {
    phase: 'setup' as GamePhase,
    playerCount,
    players,
    audioEnabled,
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
    const currentPlayers = get().players
    const nextPlayers = createPlayers(count).map((player, index) => ({
      ...player,
      name: currentPlayers[index]?.name || player.name,
      color: currentPlayers[index]?.color || player.color,
    }))

    set(makeInitialState(count, nextPlayers, get().audioEnabled))
  },

  updatePlayerName: (playerId, name) => {
    set((state) => ({
      players: state.players.map((player) =>
        player.id === playerId ? { ...player, name: name.slice(0, 18) } : player,
      ),
    }))
  },

  updatePlayerColor: (playerId, color) => {
    set((state) => ({
      players: state.players.map((player) =>
        player.id === playerId ? { ...player, color } : player,
      ),
    }))
  },

  toggleAudio: () => {
    set((state) => ({ audioEnabled: !state.audioEnabled }))
  },

  startGame: () => {
    const state = get()
    set({
      phase: 'awaitingRoll',
      players: state.players.map((player, index) => ({
        ...player,
        name: player.name.trim() || `Player ${index + 1}`,
        position: 0,
      })),
      currentPlayerIndex: 0,
      currentRoll: null,
      pendingTurn: null,
      winnerId: null,
      turnLog: [],
    })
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
    const state = get()
    set(
      makeInitialState(
        state.playerCount,
        state.players.map((player) => ({ ...player, position: 0 })),
        state.audioEnabled,
      ),
    )
  },
}))
