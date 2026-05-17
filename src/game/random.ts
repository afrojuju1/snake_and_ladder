import { DIE_SIDES } from './constants'

export function rollDie() {
  return Math.floor(Math.random() * DIE_SIDES) + 1
}
