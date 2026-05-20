import { create } from 'zustand'
import type { CellPoint } from '../../game/movement'

export type CameraMode = 'cinematic' | 'adventure' | 'top' | 'explore'

interface CameraStore {
  cameraMode: CameraMode
  focusPoint: CellPoint
  setCameraMode: (cameraMode: CameraMode) => void
  setFocusPoint: (focusPoint: CellPoint) => void
}

export const useCameraStore = create<CameraStore>((set) => ({
  cameraMode: 'cinematic',
  focusPoint: [0, 0, 0],
  setCameraMode: (cameraMode) => set({ cameraMode }),
  setFocusPoint: (focusPoint) => set({ focusPoint }),
}))
