import { Canvas } from '@react-three/fiber'
import { BoardScene } from './BoardScene'
import { ResponsiveCamera } from './camera/ResponsiveCamera'

export function CanvasRoot() {
  return (
    <Canvas
      orthographic
      shadows="basic"
      dpr={[1, 2]}
      gl={{ antialias: true }}
      camera={{
        position: [0, 0, 14],
        zoom: 70,
        near: 0.1,
        far: 100,
      }}
      className="game-canvas"
    >
      <ResponsiveCamera />
      <BoardScene />
    </Canvas>
  )
}
