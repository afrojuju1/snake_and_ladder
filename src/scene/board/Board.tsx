import { RoundedBox } from '@react-three/drei'
import { BOARD_SPAN, TOTAL_CELLS } from '../../game/constants'
import { useThemeConfig } from '../../theme/themeStore'
import { Cell } from './Cell'

function BoardFrame() {
  const theme = useThemeConfig()

  return (
    <group>
      <RoundedBox args={[BOARD_SPAN + 1.05, 0.34, BOARD_SPAN + 1.05]} radius={0.12} smoothness={4} position={[0, -0.2, 0]} receiveShadow>
        <meshStandardMaterial color={theme.board.frameBase} roughness={0.68} metalness={0.08} />
      </RoundedBox>
      <mesh position={[0, -0.01, -5.18]} castShadow receiveShadow>
        <boxGeometry args={[BOARD_SPAN + 0.9, 0.38, 0.26]} />
        <meshStandardMaterial color={theme.board.frameRail} roughness={0.62} metalness={0.06} />
      </mesh>
      <mesh position={[0, -0.01, 5.18]} castShadow receiveShadow>
        <boxGeometry args={[BOARD_SPAN + 0.9, 0.38, 0.26]} />
        <meshStandardMaterial color={theme.board.frameRail} roughness={0.62} metalness={0.06} />
      </mesh>
      <mesh position={[-5.18, -0.01, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.26, 0.38, BOARD_SPAN + 0.9]} />
        <meshStandardMaterial color={theme.board.frameRail} roughness={0.62} metalness={0.06} />
      </mesh>
      <mesh position={[5.18, -0.01, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.26, 0.38, BOARD_SPAN + 0.9]} />
        <meshStandardMaterial color={theme.board.frameRail} roughness={0.62} metalness={0.06} />
      </mesh>
      {[
        [-5.18, 0.11, -5.18],
        [5.18, 0.11, -5.18],
        [-5.18, 0.11, 5.18],
        [5.18, 0.11, 5.18],
      ].map((position) => (
        <mesh key={position.join('-')} position={position as [number, number, number]} castShadow>
          <cylinderGeometry args={[0.21, 0.24, 0.4, 24]} />
          <meshStandardMaterial color={theme.board.framePost} roughness={0.52} metalness={0.08} />
        </mesh>
      ))}
    </group>
  )
}

function GoalMarkers() {
  const theme = useThemeConfig()

  return (
    <group>
      <mesh position={[-4.5, 0.15, 4.5]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.34, 0.45, 32]} />
        <meshBasicMaterial color={theme.board.goalRing} transparent opacity={0.74} />
      </mesh>
      <mesh position={[-4.5, 0.15, -4.5]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.34, 0.45, 32]} />
        <meshBasicMaterial color={theme.board.goalRing} transparent opacity={0.74} />
      </mesh>
    </group>
  )
}

export function Board() {
  return (
    <group>
      <BoardFrame />
      <GoalMarkers />
      {Array.from({ length: TOTAL_CELLS }, (_, index) => (
        <Cell key={index + 1} cell={index + 1} />
      ))}
    </group>
  )
}
