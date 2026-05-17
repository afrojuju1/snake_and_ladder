import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import { Group } from 'three'
import { useGameStore } from '../../game/gameStore'
import { getCellPoint } from '../../game/movement'

export function CelebrationBurst() {
  const groupRef = useRef<Group>(null)
  const phase = useGameStore((state) => state.phase)
  const players = useGameStore((state) => state.players)
  const winnerId = useGameStore((state) => state.winnerId)
  const winner = players.find((player) => player.id === winnerId)
  const sparks = useMemo(
    () =>
      Array.from({ length: 28 }, (_, index) => ({
        angle: (index / 28) * Math.PI * 2,
        radius: 0.58 + (index % 4) * 0.12,
        height: 0.55 + (index % 5) * 0.1,
        color: ['#f7d86b', '#ffffff', '#12a871', '#e84c3d', '#2266d5'][index % 5],
      })),
    [],
  )

  useFrame((state, delta) => {
    if (!groupRef.current) {
      return
    }

    groupRef.current.rotation.y += delta * 1.35
    groupRef.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 4) * 0.04)
  })

  if (phase !== 'gameOver' || !winner) {
    return null
  }

  const position = getCellPoint(winner.position, 0.42)

  return (
    <group ref={groupRef} position={position}>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.52, 0.72, 48]} />
        <meshBasicMaterial color="#f7d86b" transparent opacity={0.72} />
      </mesh>
      {sparks.map((spark, index) => (
        <mesh
          key={index}
          position={[
            Math.cos(spark.angle) * spark.radius,
            spark.height,
            Math.sin(spark.angle) * spark.radius,
          ]}
          rotation={[spark.angle, spark.angle * 0.3, spark.angle * 0.6]}
        >
          <boxGeometry args={[0.045, 0.16, 0.045]} />
          <meshStandardMaterial color={spark.color} emissive={spark.color} emissiveIntensity={0.35} roughness={0.35} />
        </mesh>
      ))}
      <pointLight color="#f7d86b" intensity={1.8} distance={4} />
    </group>
  )
}
