import { RoundedBox } from '@react-three/drei'
import { useMemo } from 'react'
import { CanvasTexture } from 'three'
import { getCellColumn, getCellPoint, getCellRow } from '../../game/movement'

interface CellProps {
  cell: number
}

export function Cell({ cell }: CellProps) {
  const position = getCellPoint(cell, 0)
  const row = getCellRow(cell)
  const column = getCellColumn(cell)
  const isCorner = cell === 1 || cell === 100
  const isAlt = (row + column) % 2 === 0
  const color = isCorner ? '#f3cc62' : isAlt ? '#f5efe1' : '#bfd8bf'
  const rimColor = isCorner ? '#d1a73f' : isAlt ? '#e7decb' : '#a9c7ab'
  const labelTexture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 128
    canvas.height = 128
    const context = canvas.getContext('2d')

    if (context) {
      context.clearRect(0, 0, canvas.width, canvas.height)
      context.fillStyle = '#20332a'
      context.font = '700 42px system-ui, sans-serif'
      context.textAlign = 'center'
      context.textBaseline = 'middle'
      context.fillText(String(cell), 64, 64)
    }

    const texture = new CanvasTexture(canvas)
    texture.needsUpdate = true
    return texture
  }, [cell])

  return (
    <group position={position}>
      <RoundedBox args={[0.96, 0.16, 0.96]} radius={0.035} smoothness={2} castShadow receiveShadow>
        <meshStandardMaterial color={color} roughness={0.64} metalness={0.02} />
      </RoundedBox>
      <mesh position={[0, 0.083, 0]}>
        <boxGeometry args={[0.92, 0.012, 0.92]} />
        <meshStandardMaterial color={rimColor} roughness={0.78} metalness={0.01} transparent opacity={0.34} />
      </mesh>
      <mesh
        position={[0, 0.103, 0.26]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <planeGeometry args={[0.52, 0.26]} />
        <meshBasicMaterial map={labelTexture} transparent />
      </mesh>
    </group>
  )
}
