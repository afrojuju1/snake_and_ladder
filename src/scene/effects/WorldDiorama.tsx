import { Float, Sparkles } from '@react-three/drei'
import { useMemo } from 'react'
import { DoubleSide } from 'three'
import { TOTAL_CELLS } from '../../game/constants'
import { getCellPoint } from '../../game/movement'
import { useThemeConfig } from '../../theme/themeStore'

const propPositions: Array<[number, number, number]> = [
  [-6.2, -0.06, -4.3],
  [-6.35, -0.08, 1.7],
  [-5.7, -0.04, 5.8],
  [-2.8, -0.08, 6.4],
  [2.8, -0.08, 6.35],
  [6.25, -0.05, 4.4],
  [6.35, -0.08, -1.5],
  [4.2, -0.06, -6.25],
  [0.8, -0.07, -6.55],
]

function IslandBase() {
  const theme = useThemeConfig()

  return (
    <group>
      <mesh position={[0, -0.58, 0]} receiveShadow>
        <cylinderGeometry args={[7.25, 8.45, 0.72, 8]} />
        <meshStandardMaterial color={theme.board.frameBase} roughness={0.82} metalness={0.02} />
      </mesh>
      <mesh position={[0, -0.16, 0]} rotation={[-Math.PI / 2, 0, Math.PI / 8]}>
        <circleGeometry args={[7.05, 8]} />
        <meshBasicMaterial color={theme.scene.halo} transparent opacity={0.34} side={DoubleSide} />
      </mesh>
      <Sparkles
        count={theme.id === 'arcade' ? 70 : 45}
        color={theme.lights.cool}
        opacity={theme.id === 'arcade' ? 0.7 : 0.36}
        scale={[13, 1.2, 13]}
        size={theme.id === 'arcade' ? 2.6 : 1.6}
        speed={0.25}
        position={[0, 0.2, 0]}
      />
    </group>
  )
}

function GroveProp({ position, index }: { position: [number, number, number]; index: number }) {
  const theme = useThemeConfig()
  const height = 0.58 + (index % 3) * 0.12

  if (theme.id === 'arcade') {
    return (
      <Float speed={1.1 + index * 0.04} floatIntensity={0.08} rotationIntensity={0.08}>
        <group position={position} rotation={[0, index * 0.44, 0]}>
          <mesh castShadow position={[0, height * 0.42, 0]}>
            <octahedronGeometry args={[0.22 + (index % 2) * 0.07]} />
            <meshStandardMaterial
              color={index % 2 === 0 ? theme.lights.cool : theme.ui.selected}
              emissive={index % 2 === 0 ? theme.lights.cool : theme.ui.selected}
              emissiveIntensity={0.5}
              roughness={0.26}
              metalness={0.24}
            />
          </mesh>
          <pointLight color={index % 2 === 0 ? theme.lights.cool : theme.ui.selected} intensity={0.26} distance={1.5} />
        </group>
      </Float>
    )
  }

  if (theme.id === 'storybook') {
    return (
      <group position={position} rotation={[0, index * 0.4, 0]}>
        <mesh castShadow position={[0, height * 0.45, 0]}>
          <cylinderGeometry args={[0.08, 0.11, height, 7]} />
          <meshStandardMaterial color={theme.board.framePost} roughness={0.72} />
        </mesh>
        <mesh castShadow position={[0, height + 0.14, 0]}>
          <sphereGeometry args={[0.24 + (index % 2) * 0.04, 10, 10]} />
          <meshStandardMaterial color={theme.board.tileB} roughness={0.68} />
        </mesh>
        <mesh position={[0.16, height * 0.78, 0.06]} rotation={[0.7, 0.2, -0.5]}>
          <circleGeometry args={[0.12, 12]} />
          <meshStandardMaterial color={theme.snake.tail} roughness={0.62} side={DoubleSide} />
        </mesh>
      </group>
    )
  }

  return (
    <group position={position} rotation={[0, index * 0.35, 0]}>
      <mesh castShadow position={[0, 0.1, 0]}>
        <cylinderGeometry args={[0.16, 0.2, 0.18, 14]} />
        <meshStandardMaterial color={theme.board.framePost} roughness={0.58} metalness={0.08} />
      </mesh>
      <mesh castShadow position={[0, 0.34 + (index % 2) * 0.06, 0]}>
        <sphereGeometry args={[0.18, 14, 14]} />
        <meshStandardMaterial color={theme.ladder.cap} roughness={0.34} metalness={0.16} />
      </mesh>
    </group>
  )
}

function FinalGate() {
  const theme = useThemeConfig()
  const [x, , z] = getCellPoint(TOTAL_CELLS, 0.25)
  const sparkColor = theme.id === 'arcade' ? theme.lights.cool : theme.board.goalRing

  return (
    <Float speed={1.4} floatIntensity={0.08} rotationIntensity={0.03}>
      <group position={[x, 0.52, z - 0.08]} rotation={[0, -0.25, 0]}>
        <mesh castShadow position={[-0.28, 0.28, 0]}>
          <cylinderGeometry args={[0.055, 0.07, 0.64, 14]} />
          <meshStandardMaterial color={theme.board.framePost} roughness={0.44} metalness={theme.ladder.metalness} />
        </mesh>
        <mesh castShadow position={[0.28, 0.28, 0]}>
          <cylinderGeometry args={[0.055, 0.07, 0.64, 14]} />
          <meshStandardMaterial color={theme.board.framePost} roughness={0.44} metalness={theme.ladder.metalness} />
        </mesh>
        <mesh position={[0, 0.44, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.28, 0.035, 10, 36, Math.PI]} />
          <meshStandardMaterial
            color={sparkColor}
            emissive={sparkColor}
            emissiveIntensity={theme.id === 'arcade' ? 0.62 : 0.22}
            roughness={0.32}
            metalness={theme.ladder.metalness}
          />
        </mesh>
        <mesh position={[0, 0.33, 0.012]} rotation={[0, 0, 0]}>
          <circleGeometry args={[0.22, 32]} />
          <meshBasicMaterial color={sparkColor} transparent opacity={0.22} side={DoubleSide} />
        </mesh>
        <Sparkles
          count={24}
          color={sparkColor}
          opacity={0.72}
          scale={[0.95, 0.8, 0.65]}
          size={2.4}
          speed={0.7}
          position={[0, 0.36, 0]}
        />
        <pointLight color={sparkColor} intensity={0.9} distance={2.4} />
      </group>
    </Float>
  )
}

export function WorldDiorama() {
  const props = useMemo(
    () =>
      propPositions.map((position, index) => ({
        position,
        index,
      })),
    [],
  )

  return (
    <group>
      <IslandBase />
      {props.map((prop) => (
        <GroveProp key={prop.position.join('-')} position={prop.position} index={prop.index} />
      ))}
      <FinalGate />
    </group>
  )
}
