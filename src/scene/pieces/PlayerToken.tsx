import { useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import { CanvasTexture, Group, MathUtils, Vector3 } from 'three'
import { TOKEN_MOVE_SECONDS } from '../../game/constants'
import { useGameStore } from '../../game/gameStore'
import { getTokenPoint } from '../../game/movement'
import type { Player } from '../../game/types'
import { useCameraStore } from '../camera/cameraStore'

interface PlayerTokenProps {
  player: Player
  playerIndex: number
}

export function PlayerToken({ player, playerIndex }: PlayerTokenProps) {
  const groupRef = useRef<Group>(null)
  const stepRef = useRef(0)
  const progressRef = useRef(0)
  const completedRef = useRef(false)
  const phase = useGameStore((state) => state.phase)
  const pendingTurn = useGameStore((state) => state.pendingTurn)
  const completeTurn = useGameStore((state) => state.completeTurn)
  const currentPlayerIndex = useGameStore((state) => state.currentPlayerIndex)
  const setFocusPoint = useCameraStore((state) => state.setFocusPoint)
  const isAnimating =
    pendingTurn?.playerId === player.id &&
    (phase === 'moving' || phase === 'resolvingLink')
  const isCurrent = currentPlayerIndex === playerIndex
  const labelTexture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 96
    canvas.height = 96
    const context = canvas.getContext('2d')

    if (context) {
      context.clearRect(0, 0, canvas.width, canvas.height)
      context.fillStyle = '#ffffff'
      context.beginPath()
      context.arc(48, 48, 34, 0, Math.PI * 2)
      context.fill()
      context.fillStyle = '#111913'
      context.font = '800 44px system-ui, sans-serif'
      context.textAlign = 'center'
      context.textBaseline = 'middle'
      context.fillText(String(playerIndex + 1), 48, 48)
    }

    const texture = new CanvasTexture(canvas)
    texture.needsUpdate = true
    return texture
  }, [playerIndex])

  useEffect(() => {
    if (!groupRef.current || isAnimating) {
      return
    }

    groupRef.current.position.fromArray(getTokenPoint(player.position, playerIndex))
  }, [isAnimating, player.position, playerIndex])

  useEffect(() => {
    if (!isAnimating) {
      completedRef.current = false
      return
    }

    stepRef.current = 0
    progressRef.current = 0
    completedRef.current = false
  }, [isAnimating, pendingTurn?.playerId])

  useFrame((_, delta) => {
    if (!groupRef.current) {
      return
    }

    if (!isAnimating || !pendingTurn || completedRef.current) {
      groupRef.current.rotation.y += delta * (isCurrent ? 0.9 : 0.28)
      const base = getTokenPoint(player.position, playerIndex)
      groupRef.current.position.y = base[1] + (isCurrent ? Math.sin(Date.now() * 0.004) * 0.025 : 0)
      if (isCurrent) {
        setFocusPoint([
          groupRef.current.position.x,
          groupRef.current.position.y,
          groupRef.current.position.z,
        ])
      }
      return
    }

    const path = pendingTurn.path
    const step = stepRef.current

    if (step >= path.length) {
      completedRef.current = true
      completeTurn()
      return
    }

    const previousCell = step === 0 ? pendingTurn.from : path[step - 1]
    const nextCell = path[step]
    const from = new Vector3(...getTokenPoint(previousCell, playerIndex))
    const to = new Vector3(...getTokenPoint(nextCell, playerIndex))
    const stepDuration =
      pendingTurn.link && step === path.length - 1
        ? TOKEN_MOVE_SECONDS * 2.1
        : TOKEN_MOVE_SECONDS

    progressRef.current += delta / stepDuration
    const t = Math.min(1, progressRef.current)
    const eased = MathUtils.smoothstep(t, 0, 1)
    groupRef.current.position.lerpVectors(from, to, eased)
    groupRef.current.position.y += Math.sin(eased * Math.PI) * 0.24
    groupRef.current.scale.setScalar(1 + Math.sin(eased * Math.PI) * 0.08)
    setFocusPoint([
      groupRef.current.position.x,
      groupRef.current.position.y,
      groupRef.current.position.z,
    ])

    if (t >= 1) {
      stepRef.current += 1
      progressRef.current = 0
      groupRef.current.scale.setScalar(1)
    }
  })

  return (
    <group ref={groupRef} position={getTokenPoint(player.position, playerIndex)}>
      {isCurrent && (
        <mesh position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.26, 0.34, 32]} />
          <meshBasicMaterial color={player.color} transparent opacity={0.55} />
        </mesh>
      )}
      <mesh castShadow position={[0, 0.15, 0]}>
        <cylinderGeometry args={[0.17, 0.22, 0.18, 24]} />
        <meshStandardMaterial color={player.color} roughness={0.34} metalness={0.12} />
      </mesh>
      <mesh castShadow position={[0, 0.37, 0]}>
        <sphereGeometry args={[0.18, 24, 24]} />
        <meshStandardMaterial color={player.color} roughness={0.28} metalness={0.16} />
      </mesh>
      <mesh castShadow position={[0, 0.55, 0]}>
        <coneGeometry args={[0.13, 0.22, 24]} />
        <meshStandardMaterial color="#fff3a8" roughness={0.38} metalness={0.16} />
      </mesh>
      <mesh
        position={[0, 0.78, 0]}
        rotation={[-0.82, 0, 0]}
      >
        <planeGeometry args={[0.28, 0.28]} />
        <meshBasicMaterial map={labelTexture} transparent />
      </mesh>
    </group>
  )
}
