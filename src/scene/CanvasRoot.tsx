import { Canvas } from '@react-three/fiber'
import { BoardScene } from './BoardScene'
import { ExplorerControls } from './camera/ExplorerControls'
import { ResponsiveCamera } from './camera/ResponsiveCamera'
import { SceneCameras } from './camera/SceneCameras'

export function CanvasRoot() {
  return (
    <Canvas
      shadows="basic"
      dpr={[1, 2]}
      gl={{ antialias: true }}
      className="game-canvas"
    >
      <SceneCameras />
      <ResponsiveCamera />
      <ExplorerControls />
      <BoardScene />
    </Canvas>
  )
}
