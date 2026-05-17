import { Sparkles, Sphere } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import { CatmullRomCurve3, Mesh, Quaternion, Vector3 } from 'three'
import { ladders, snakes } from '../../game/boardConfig'
import { useGameStore } from '../../game/gameStore'
import { getCellPoint } from '../../game/movement'
import { type GameTheme } from '../../theme/themes'
import { useThemeConfig } from '../../theme/themeStore'

interface CylinderBetweenProps {
  start: Vector3
  end: Vector3
  radius: number
  color: string
  metalness?: number
}

function CylinderBetween({ start, end, radius, color, metalness = 0.04 }: CylinderBetweenProps) {
  const direction = useMemo(() => new Vector3().subVectors(end, start), [end, start])
  const midpoint = useMemo(
    () => new Vector3().addVectors(start, end).multiplyScalar(0.5),
    [end, start],
  )
  const quaternion = useMemo(
    () =>
      new Quaternion().setFromUnitVectors(
        new Vector3(0, 1, 0),
        direction.clone().normalize(),
      ),
    [direction],
  )

  return (
    <mesh castShadow position={midpoint} quaternion={quaternion}>
      <cylinderGeometry args={[radius, radius, direction.length(), 12]} />
      <meshStandardMaterial color={color} roughness={0.5} metalness={metalness} />
    </mesh>
  )
}

function Ladder({
  startCell,
  endCell,
  theme,
}: {
  startCell: number
  endCell: number
  theme: GameTheme
}) {
  const phase = useGameStore((state) => state.phase)
  const pendingTurn = useGameStore((state) => state.pendingTurn)
  const isActive =
    pendingTurn?.link?.type === 'ladder' &&
    pendingTurn.link.start === startCell &&
    (phase === 'moving' || phase === 'resolvingLink')
  const start = new Vector3(...getCellPoint(startCell, 0.38))
  const end = new Vector3(...getCellPoint(endCell, 0.38))
  const direction = new Vector3().subVectors(end, start).normalize()
  const side = new Vector3(-direction.z, 0, direction.x).normalize().multiplyScalar(0.16)
  const rungCount = Math.max(3, Math.round(start.distanceTo(end) / 0.72))

  return (
    <group>
      <CylinderBetween
        start={start.clone().add(side)}
        end={end.clone().add(side)}
        radius={0.045}
        color={theme.ladder.rail}
        metalness={theme.ladder.metalness}
      />
      <CylinderBetween
        start={start.clone().sub(side)}
        end={end.clone().sub(side)}
        radius={0.045}
        color={theme.ladder.rail}
        metalness={theme.ladder.metalness}
      />
      {Array.from({ length: rungCount }, (_, index) => {
        const t = (index + 0.5) / rungCount
        const center = start.clone().lerp(end, t)
        return (
          <CylinderBetween
            key={`${startCell}-${endCell}-${index}`}
            start={center.clone().add(side)}
            end={center.clone().sub(side)}
            radius={0.03}
            color={theme.ladder.rung}
            metalness={theme.ladder.metalness}
          />
        )
      })}
      <Sphere args={[0.11, 16, 16]} position={start}>
        <meshStandardMaterial color={theme.ladder.cap} roughness={0.38} metalness={theme.ladder.metalness} />
      </Sphere>
      <Sphere args={[0.11, 16, 16]} position={end}>
        <meshStandardMaterial color={theme.ladder.cap} roughness={0.38} metalness={theme.ladder.metalness} />
      </Sphere>
      {isActive && (
        <>
          <CylinderBetween
            start={start.clone().lerp(end, 0.08)}
            end={start.clone().lerp(end, 0.92)}
            radius={0.022}
            color={theme.lights.cool}
            metalness={0.12}
          />
          <Sparkles
            count={26}
            color={theme.lights.cool}
            opacity={0.72}
            scale={[Math.max(1, start.distanceTo(end) * 0.24), 0.8, Math.max(1, start.distanceTo(end) * 0.24)]}
            size={2.1}
            speed={0.85}
            position={start.clone().lerp(end, 0.5)}
          />
          <pointLight color={theme.lights.cool} intensity={1.15} distance={2.8} position={start.clone().lerp(end, 0.5)} />
        </>
      )}
    </group>
  )
}

function SnakePath({
  startCell,
  endCell,
  theme,
}: {
  startCell: number
  endCell: number
  theme: GameTheme
}) {
  const headRef = useRef<Mesh>(null)
  const phase = useGameStore((state) => state.phase)
  const pendingTurn = useGameStore((state) => state.pendingTurn)
  const isActive =
    pendingTurn?.link?.type === 'snake' &&
    pendingTurn.link.start === startCell &&
    (phase === 'moving' || phase === 'resolvingLink')
  const curve = useMemo(() => {
    const start = new Vector3(...getCellPoint(startCell, 0.46))
    const end = new Vector3(...getCellPoint(endCell, 0.4))
    const midpoint = start.clone().lerp(end, 0.5)
    const bend = new Vector3(-(end.z - start.z), 0.08, end.x - start.x)
      .normalize()
      .multiplyScalar(0.42)

    return new CatmullRomCurve3([
      start,
      midpoint.clone().add(bend),
      midpoint.clone().sub(bend),
      end,
    ])
  }, [endCell, startCell])
  const head = curve.getPoint(0)
  const tail = curve.getPoint(1)
  const eyeLeft = head.clone().add(new Vector3(-0.07, 0.08, 0.08))
  const eyeRight = head.clone().add(new Vector3(0.07, 0.08, 0.08))

  useFrame((state) => {
    if (headRef.current) {
      headRef.current.position.y = head.y + Math.sin(state.clock.elapsedTime * (isActive ? 9 : 2.6)) * (isActive ? 0.08 : 0.025)
      headRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 2.2) * (isActive ? 0.42 : 0.16)
      headRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 3.3) * (isActive ? 0.18 : 0.06)
      headRef.current.scale.setScalar(
        1 + Math.sin(state.clock.elapsedTime * (isActive ? 7.5 : 2.2)) * (isActive ? 0.12 : 0.035),
      )
    }
  })

  return (
    <group>
      <mesh castShadow>
        <tubeGeometry args={[curve, 44, 0.085, 18, false]} />
        <meshStandardMaterial
          color={theme.snake.body}
          emissive={theme.snake.emissive}
          emissiveIntensity={theme.id === 'arcade' ? 0.26 : 0.05}
          roughness={0.42}
          metalness={theme.id === 'arcade' ? 0.16 : 0.08}
        />
      </mesh>
      {Array.from({ length: 5 }, (_, index) => {
        const t = (index + 1) / 6
        const point = curve.getPoint(t)
        return (
          <Sphere key={`${startCell}-${endCell}-scale-${index}`} args={[0.045, 10, 10]} position={[point.x, point.y + 0.055, point.z]}>
            <meshStandardMaterial color={theme.snake.accent} roughness={0.42} />
          </Sphere>
        )
      })}
      <mesh ref={headRef} castShadow position={head}>
        <sphereGeometry args={[isActive ? 0.19 : 0.15, 18, 18]} />
        <meshStandardMaterial
          color={theme.snake.head}
          emissive={theme.snake.emissive}
          emissiveIntensity={isActive ? 0.42 : 0.08}
          roughness={0.36}
          metalness={theme.id === 'arcade' ? 0.14 : 0.08}
        />
      </mesh>
      <Sphere args={[0.042, 12, 12]} position={eyeLeft}>
        <meshStandardMaterial color={theme.snake.eye} roughness={0.2} />
      </Sphere>
      <Sphere args={[0.042, 12, 12]} position={eyeRight}>
        <meshStandardMaterial color={theme.snake.eye} roughness={0.2} />
      </Sphere>
      <Sphere args={[0.018, 8, 8]} position={eyeLeft.clone().add(new Vector3(0, 0.016, 0.018))}>
        <meshStandardMaterial color={theme.snake.pupil} roughness={0.2} />
      </Sphere>
      <Sphere args={[0.018, 8, 8]} position={eyeRight.clone().add(new Vector3(0, 0.016, 0.018))}>
        <meshStandardMaterial color={theme.snake.pupil} roughness={0.2} />
      </Sphere>
      <Sphere args={[0.08, 14, 14]} position={tail}>
        <meshStandardMaterial color={theme.snake.tail} roughness={0.42} metalness={0.04} />
      </Sphere>
      {isActive && (
        <>
          <Sparkles
            count={24}
            color={theme.snake.accent}
            opacity={0.74}
            scale={[1.2, 0.8, 1.2]}
            size={2}
            speed={0.95}
            position={head.clone().add(new Vector3(0, 0.16, 0))}
          />
          <pointLight color={theme.snake.accent} intensity={1.1} distance={2.3} position={head.clone().add(new Vector3(0, 0.22, 0))} />
        </>
      )}
    </group>
  )
}

export function Links() {
  const theme = useThemeConfig()

  return (
    <group>
      {ladders.map((link) => (
        <Ladder key={`${link.start}-${link.end}`} startCell={link.start} endCell={link.end} theme={theme} />
      ))}
      {snakes.map((link) => (
        <SnakePath key={`${link.start}-${link.end}`} startCell={link.start} endCell={link.end} theme={theme} />
      ))}
    </group>
  )
}
