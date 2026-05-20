import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import { Vector3 } from 'three'
import { useCameraStore } from './cameraStore'

const EXPLORE_HEIGHT = 1.08
const EXPLORE_LIMIT = 6.65
const START_POSITION = new Vector3(-3.85, EXPLORE_HEIGHT, 4.18)

type MoveKey = 'forward' | 'backward' | 'left' | 'right' | 'sprint'

const keyMap: Record<string, MoveKey> = {
  KeyW: 'forward',
  ArrowUp: 'forward',
  KeyS: 'backward',
  ArrowDown: 'backward',
  KeyA: 'left',
  ArrowLeft: 'left',
  KeyD: 'right',
  ArrowRight: 'right',
  ShiftLeft: 'sprint',
  ShiftRight: 'sprint',
}

export function ExplorerControls() {
  const cameraMode = useCameraStore((state) => state.cameraMode)
  const camera = useThree((state) => state.camera)
  const gl = useThree((state) => state.gl)
  const yawRef = useRef(0)
  const pitchRef = useRef(0)
  const isDraggingRef = useRef(false)
  const keysRef = useRef<Record<MoveKey, boolean>>({
    forward: false,
    backward: false,
    left: false,
    right: false,
    sprint: false,
  })
  const vectors = useMemo(
    () => ({
      forward: new Vector3(),
      right: new Vector3(),
      movement: new Vector3(),
      up: new Vector3(0, 1, 0),
    }),
    [],
  )

  useEffect(() => {
    if (cameraMode !== 'explore') {
      return
    }

    camera.position.copy(START_POSITION)
    camera.lookAt(0.15, 0.42, 0.95)
    camera.rotation.reorder('YXZ')
    yawRef.current = camera.rotation.y
    pitchRef.current = camera.rotation.x
  }, [camera, cameraMode])

  useEffect(() => {
    if (cameraMode !== 'explore') {
      return
    }

    const setKey = (event: KeyboardEvent, isPressed: boolean) => {
      const key = keyMap[event.code]

      if (!key) {
        return
      }

      keysRef.current[key] = isPressed
      event.preventDefault()
    }

    const handleKeyDown = (event: KeyboardEvent) => setKey(event, true)
    const handleKeyUp = (event: KeyboardEvent) => setKey(event, false)
    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', handleKeyUp)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('keyup', handleKeyUp)
      keysRef.current.forward = false
      keysRef.current.backward = false
      keysRef.current.left = false
      keysRef.current.right = false
      keysRef.current.sprint = false
    }
  }, [cameraMode])

  useEffect(() => {
    const canvas = gl.domElement

    if (cameraMode !== 'explore') {
      return
    }

    const handlePointerDown = (event: PointerEvent) => {
      isDraggingRef.current = true
      canvas.setPointerCapture(event.pointerId)
      event.preventDefault()
    }

    const handlePointerMove = (event: PointerEvent) => {
      if (!isDraggingRef.current) {
        return
      }

      yawRef.current -= event.movementX * 0.0024
      pitchRef.current -= event.movementY * 0.0021
      pitchRef.current = Math.max(-0.92, Math.min(0.82, pitchRef.current))
      camera.rotation.set(pitchRef.current, yawRef.current, 0, 'YXZ')
      event.preventDefault()
    }

    const handlePointerUp = (event: PointerEvent) => {
      isDraggingRef.current = false

      if (canvas.hasPointerCapture(event.pointerId)) {
        canvas.releasePointerCapture(event.pointerId)
      }
    }

    canvas.addEventListener('pointerdown', handlePointerDown)
    canvas.addEventListener('pointermove', handlePointerMove)
    canvas.addEventListener('pointerup', handlePointerUp)
    canvas.addEventListener('pointerleave', handlePointerUp)

    return () => {
      isDraggingRef.current = false
      canvas.removeEventListener('pointerdown', handlePointerDown)
      canvas.removeEventListener('pointermove', handlePointerMove)
      canvas.removeEventListener('pointerup', handlePointerUp)
      canvas.removeEventListener('pointerleave', handlePointerUp)
    }
  }, [camera, cameraMode, gl.domElement])

  useFrame((_, delta) => {
    if (cameraMode !== 'explore') {
      return
    }

    const keys = keysRef.current
    vectors.forward.set(0, 0, 0)
    camera.getWorldDirection(vectors.forward)
    vectors.forward.y = 0
    vectors.forward.normalize()
    vectors.right.crossVectors(vectors.forward, vectors.up).normalize()
    vectors.movement.set(0, 0, 0)

    if (keys.forward) {
      vectors.movement.add(vectors.forward)
    }

    if (keys.backward) {
      vectors.movement.sub(vectors.forward)
    }

    if (keys.right) {
      vectors.movement.add(vectors.right)
    }

    if (keys.left) {
      vectors.movement.sub(vectors.right)
    }

    if (vectors.movement.lengthSq() > 0) {
      vectors.movement.normalize()
      camera.position.addScaledVector(vectors.movement, delta * (keys.sprint ? 4.25 : 2.35))
    }

    camera.position.x = Math.max(-EXPLORE_LIMIT, Math.min(EXPLORE_LIMIT, camera.position.x))
    camera.position.z = Math.max(-EXPLORE_LIMIT, Math.min(EXPLORE_LIMIT, camera.position.z))
    camera.position.y = EXPLORE_HEIGHT
  })

  if (cameraMode !== 'explore') {
    return null
  }

  return null
}
