import { Sphere } from '@react-three/drei'
import { useMemo } from 'react'
import { CatmullRomCurve3, Quaternion, Vector3 } from 'three'
import { ladders, snakes } from '../../game/boardConfig'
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
      <Sphere args={[0.15, 18, 18]} position={head}>
        <meshStandardMaterial color={theme.snake.head} roughness={0.36} metalness={theme.id === 'arcade' ? 0.14 : 0.08} />
      </Sphere>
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
