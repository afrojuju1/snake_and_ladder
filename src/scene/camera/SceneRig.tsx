import { useFrame } from '@react-three/fiber'
import { type ReactNode, useRef } from 'react'
import { Group, MathUtils, Vector3 } from 'three'
import { useCameraStore } from './cameraStore'

interface SceneRigProps {
  children: ReactNode
}

const ROTATIONS = {
  cinematic: [1.08, 0.04, -0.08],
  adventure: [0.78, 0.08, -0.12],
  top: [Math.PI / 2, 0, 0],
  explore: [0, 0, 0],
} as const

export function SceneRig({ children }: SceneRigProps) {
  const groupRef = useRef<Group>(null)
  const targetPositionRef = useRef(new Vector3())
  const cameraMode = useCameraStore((state) => state.cameraMode)

  useFrame((_, delta) => {
    if (!groupRef.current) {
      return
    }

    const target = ROTATIONS[cameraMode]
    const ease = 1 - Math.exp(-delta * 5.5)
    groupRef.current.rotation.x = MathUtils.lerp(groupRef.current.rotation.x, target[0], ease)
    groupRef.current.rotation.y = MathUtils.lerp(groupRef.current.rotation.y, target[1], ease)
    groupRef.current.rotation.z = MathUtils.lerp(groupRef.current.rotation.z, target[2], ease)

    if (cameraMode === 'adventure') {
      const focus = useCameraStore.getState().focusPoint
      targetPositionRef.current.set(-focus[0] * 0.62, focus[2] * 0.42, 0)
    } else {
      targetPositionRef.current.set(0, 0, 0)
    }

    groupRef.current.position.lerp(targetPositionRef.current, 1 - Math.exp(-delta * 4.8))
  })

  return <group ref={groupRef} rotation={ROTATIONS.cinematic}>{children}</group>
}
