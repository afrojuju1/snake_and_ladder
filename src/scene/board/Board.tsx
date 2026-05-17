import { BOARD_SPAN, TOTAL_CELLS } from '../../game/constants'
import { Cell } from './Cell'

export function Board() {
  return (
    <group>
      <mesh receiveShadow position={[0, -0.12, 0]}>
        <boxGeometry args={[BOARD_SPAN + 0.55, 0.22, BOARD_SPAN + 0.55]} />
        <meshStandardMaterial color="#4f3b28" roughness={0.78} metalness={0.04} />
      </mesh>
      {Array.from({ length: TOTAL_CELLS }, (_, index) => (
        <Cell key={index + 1} cell={index + 1} />
      ))}
    </group>
  )
}
