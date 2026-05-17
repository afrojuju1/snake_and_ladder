import { RoundedBox } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useEffect, useRef } from 'react'
import { Group, MathUtils } from 'three'
import { useGameStore } from '../../game/gameStore'
import { useThemeConfig } from '../../theme/themeStore'

const pipLayouts: Record<number, Array<[number, number]>> = {
  1: [[0, 0]],
  2: [
    [-0.18, -0.18],
    [0.18, 0.18],
  ],
  3: [
    [-0.2, -0.2],
    [0, 0],
    [0.2, 0.2],
  ],
  4: [
    [-0.2, -0.2],
    [0.2, -0.2],
    [-0.2, 0.2],
    [0.2, 0.2],
  ],
  5: [
    [-0.22, -0.22],
    [0.22, -0.22],
    [0, 0],
    [-0.22, 0.22],
    [0.22, 0.22],
  ],
  6: [
    [-0.22, -0.24],
    [0.22, -0.24],
    [-0.22, 0],
    [0.22, 0],
    [-0.22, 0.24],
    [0.22, 0.24],
  ],
}

export function Die() {
  const theme = useThemeConfig()
  const groupRef = useRef<Group>(null)
  const phase = useGameStore((state) => state.phase)
  const currentRoll = useGameStore((state) => state.currentRoll)
  const startMovement = useGameStore((state) => state.startMovement)
  const face = currentRoll ?? 1

  useEffect(() => {
    if (phase !== 'rolling') {
      return
    }

    const timer = window.setTimeout(() => {
      startMovement()
    }, 760)

    return () => window.clearTimeout(timer)
  }, [phase, startMovement])

  useFrame((_, delta) => {
    if (!groupRef.current) {
      return
    }

    if (phase === 'rolling') {
      groupRef.current.rotation.x += delta * 7.4
      groupRef.current.rotation.y += delta * 9.2
      groupRef.current.rotation.z += delta * 5.6
      groupRef.current.position.y = 0.18 + Math.sin(Date.now() * 0.02) * 0.12
      groupRef.current.scale.setScalar(1.08)
      return
    }

    groupRef.current.position.y = MathUtils.lerp(groupRef.current.position.y, 0, 0.1)
    groupRef.current.scale.setScalar(MathUtils.lerp(groupRef.current.scale.x, 1, 0.12))
    groupRef.current.rotation.x = MathUtils.lerp(groupRef.current.rotation.x, -0.28, 0.09)
    groupRef.current.rotation.y = MathUtils.lerp(groupRef.current.rotation.y, 0.72, 0.09)
    groupRef.current.rotation.z = MathUtils.lerp(groupRef.current.rotation.z, 0.18, 0.09)
  })

  return (
    <group position={[6.35, 0.88, 3.65]}>
      <mesh position={[0, -0.52, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.54, 0.66, 36]} />
        <meshBasicMaterial color={theme.board.goalRing} transparent opacity={phase === 'rolling' ? 0.42 : 0.18} />
      </mesh>
      <group ref={groupRef}>
        <RoundedBox args={[0.9, 0.9, 0.9]} radius={0.1} smoothness={5} castShadow>
          <meshStandardMaterial color={theme.id === 'arcade' ? '#ecfdff' : '#fbfaf3'} roughness={0.28} metalness={0.08} />
        </RoundedBox>
        {pipLayouts[face].map(([x, z], index) => (
          <mesh
            key={`${face}-${index}`}
            position={[x, 0.466, z]}
            rotation={[Math.PI / 2, 0, 0]}
          >
            <cylinderGeometry args={[0.055, 0.055, 0.018, 18]} />
            <meshStandardMaterial color={theme.id === 'arcade' ? '#24173c' : '#151515'} roughness={0.5} />
          </mesh>
        ))}
      </group>
    </group>
  )
}
