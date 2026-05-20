import { useThree } from '@react-three/fiber'
import { useEffect } from 'react'
import type { OrthographicCamera } from 'three'
import { useGameStore } from '../../game/gameStore'
import { useCameraStore } from './cameraStore'

export function ResponsiveCamera() {
  const camera = useThree((state) => state.camera) as OrthographicCamera
  const width = useThree((state) => state.size.width)
  const cameraMode = useCameraStore((state) => state.cameraMode)
  const phase = useGameStore((state) => state.phase)

  useEffect(() => {
    if (cameraMode === 'explore' || !('zoom' in camera)) {
      return
    }

    const isMoving = phase === 'moving' || phase === 'resolvingLink'
    const zooms = {
      cinematic: {
        desktop: 70,
        tablet: 48,
        phone: 34,
      },
      adventure: {
        desktop: isMoving ? 116 : 98,
        tablet: isMoving ? 72 : 62,
        phone: isMoving ? 44 : 38,
      },
      top: {
        desktop: 58,
        tablet: 44,
        phone: 32,
      },
    }[cameraMode]

    const desktopZoom = zooms.desktop
    const tabletZoom = zooms.tablet
    const phoneZoom = zooms.phone
    camera.zoom = width < 560 ? phoneZoom : width < 940 ? tabletZoom : desktopZoom
    camera.updateProjectionMatrix()
  }, [camera, cameraMode, phase, width])

  return null
}
