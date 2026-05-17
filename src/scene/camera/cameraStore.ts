import { create } from 'zustand'

export type CameraMode = 'cinematic' | 'top'

interface CameraStore {
  cameraMode: CameraMode
  setCameraMode: (cameraMode: CameraMode) => void
}

export const useCameraStore = create<CameraStore>((set) => ({
  cameraMode: 'cinematic',
  setCameraMode: (cameraMode) => set({ cameraMode }),
}))
