import { useThree } from '@react-three/fiber'
import { useEffect } from 'react'
import type { OrthographicCamera } from 'three'

export function ResponsiveCamera() {
  const camera = useThree((state) => state.camera) as OrthographicCamera
  const width = useThree((state) => state.size.width)

  useEffect(() => {
    if (!('zoom' in camera)) {
      return
    }

    camera.zoom = width < 560 ? 32 : width < 940 ? 44 : 58
    camera.updateProjectionMatrix()
  }, [camera, width])

  return null
}
