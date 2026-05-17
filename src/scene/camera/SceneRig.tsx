import { useFrame } from '@react-three/fiber'
import { type ReactNode, useRef } from 'react'
import { Group, MathUtils } from 'three'
import { useCameraStore } from './cameraStore'

interface SceneRigProps {
  children: ReactNode
}

const ROTATIONS = {
  cinematic: [1.08, 0.04, -0.08],
  top: [Math.PI / 2, 0, 0],
} as const

export function SceneRig({ children }: SceneRigProps) {
  const groupRef = useRef<Group>(null)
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
  })

  return <group ref={groupRef} rotation={ROTATIONS.cinematic}>{children}</group>
}
