import { BOARD_SIZE, CELL_SIZE } from './constants'

export type CellPoint = [number, number, number]

export function getCellColumn(cell: number) {
  const row = Math.floor((cell - 1) / BOARD_SIZE)
  const columnInRow = (cell - 1) % BOARD_SIZE
  return row % 2 === 0 ? columnInRow : BOARD_SIZE - 1 - columnInRow
}

export function getCellRow(cell: number) {
  return Math.floor((cell - 1) / BOARD_SIZE)
}

export function getCellPoint(cell: number, y = 0.24): CellPoint {
  if (cell <= 0) {
    return [-5.85, y, 5.65]
  }

  const column = getCellColumn(cell)
  const row = getCellRow(cell)
  const x = (column - (BOARD_SIZE - 1) / 2) * CELL_SIZE
  const z = ((BOARD_SIZE - 1) / 2 - row) * CELL_SIZE
  return [x, y, z]
}

export function getTokenOffset(playerIndex: number): CellPoint {
  const offsets: CellPoint[] = [
    [-0.18, 0, -0.18],
    [0.18, 0, -0.18],
    [-0.18, 0, 0.18],
    [0.18, 0, 0.18],
  ]

  return offsets[playerIndex] ?? [0, 0, 0]
}

export function getTokenPoint(cell: number, playerIndex: number): CellPoint {
  const base = getCellPoint(cell, 0.32)
  const offset = getTokenOffset(playerIndex)
  return [base[0] + offset[0], base[1] + offset[1], base[2] + offset[2]]
}

export function buildWalkingPath(from: number, target: number) {
  const path: number[] = []

  for (let cell = from + 1; cell <= target; cell += 1) {
    path.push(cell)
  }

  return path
}
