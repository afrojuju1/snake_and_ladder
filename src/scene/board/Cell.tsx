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
  const color = isCorner ? '#f4cb5f' : isAlt ? '#f6f0df' : '#b9dbb8'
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
      <mesh castShadow receiveShadow position={[0, 0, 0]}>
        <boxGeometry args={[0.96, 0.16, 0.96]} />
        <meshStandardMaterial color={color} roughness={0.7} />
      </mesh>
      <mesh
        position={[0, 0.093, 0.26]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <planeGeometry args={[0.52, 0.26]} />
        <meshBasicMaterial map={labelTexture} transparent />
      </mesh>
    </group>
  )
}
