import { Sphere } from '@react-three/drei'
import { useMemo } from 'react'
import { CatmullRomCurve3, Quaternion, Vector3 } from 'three'
import { ladders, snakes } from '../../game/boardConfig'
import { getCellPoint } from '../../game/movement'

interface CylinderBetweenProps {
  start: Vector3
  end: Vector3
  radius: number
  color: string
}

function CylinderBetween({ start, end, radius, color }: CylinderBetweenProps) {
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
      <meshStandardMaterial color={color} roughness={0.58} />
    </mesh>
  )
}

function Ladder({
  startCell,
  endCell,
}: {
  startCell: number
  endCell: number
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
        radius={0.035}
        color="#a56325"
      />
      <CylinderBetween
        start={start.clone().sub(side)}
        end={end.clone().sub(side)}
        radius={0.035}
        color="#a56325"
      />
      {Array.from({ length: rungCount }, (_, index) => {
        const t = (index + 0.5) / rungCount
        const center = start.clone().lerp(end, t)
        return (
          <CylinderBetween
            key={`${startCell}-${endCell}-${index}`}
            start={center.clone().add(side)}
            end={center.clone().sub(side)}
            radius={0.025}
            color="#e2a64e"
          />
        )
      })}
    </group>
  )
}

function SnakePath({
  startCell,
  endCell,
}: {
  startCell: number
  endCell: number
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

  return (
    <group>
      <mesh castShadow>
        <tubeGeometry args={[curve, 36, 0.07, 14, false]} />
        <meshStandardMaterial color="#256b58" roughness={0.5} />
      </mesh>
      <Sphere args={[0.15, 18, 18]} position={head}>
        <meshStandardMaterial color="#174638" roughness={0.52} />
      </Sphere>
      <Sphere args={[0.08, 14, 14]} position={tail}>
        <meshStandardMaterial color="#3fa477" roughness={0.52} />
      </Sphere>
    </group>
  )
}

export function Links() {
  return (
    <group>
      {ladders.map((link) => (
        <Ladder key={`${link.start}-${link.end}`} startCell={link.start} endCell={link.end} />
      ))}
      {snakes.map((link) => (
        <SnakePath key={`${link.start}-${link.end}`} startCell={link.start} endCell={link.end} />
      ))}
    </group>
  )
}
