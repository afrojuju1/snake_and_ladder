import { OrthographicCamera, PerspectiveCamera } from '@react-three/drei'
import { useCameraStore } from './cameraStore'

export function SceneCameras() {
  const cameraMode = useCameraStore((state) => state.cameraMode)

  if (cameraMode === 'explore') {
    return (
      <PerspectiveCamera
        makeDefault
        fov={64}
        near={0.04}
        far={100}
        position={[-5.65, 1.16, 5.7]}
      />
    )
  }

  return (
    <OrthographicCamera
      makeDefault
      near={0.1}
      far={100}
      position={[0, 0, 14]}
      zoom={70}
    />
  )
}
