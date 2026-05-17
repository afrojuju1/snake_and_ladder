import { useThree } from '@react-three/fiber'
import { useEffect } from 'react'
import type { OrthographicCamera } from 'three'
import { useCameraStore } from './cameraStore'

export function ResponsiveCamera() {
  const camera = useThree((state) => state.camera) as OrthographicCamera
  const width = useThree((state) => state.size.width)
  const cameraMode = useCameraStore((state) => state.cameraMode)

  useEffect(() => {
    if (!('zoom' in camera)) {
      return
    }

    const desktopZoom = cameraMode === 'cinematic' ? 70 : 58
    const tabletZoom = cameraMode === 'cinematic' ? 48 : 44
    const phoneZoom = cameraMode === 'cinematic' ? 34 : 32
    camera.zoom = width < 560 ? phoneZoom : width < 940 ? tabletZoom : desktopZoom
    camera.updateProjectionMatrix()
  }, [camera, cameraMode, width])

  return null
}
