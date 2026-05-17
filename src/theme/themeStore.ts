import { create } from 'zustand'
import { type ThemeId, themes } from './themes'

interface ThemeStore {
  themeId: ThemeId
  setThemeId: (themeId: ThemeId) => void
}

export const useThemeStore = create<ThemeStore>((set) => ({
  themeId: 'classic',
  setThemeId: (themeId) => set({ themeId }),
}))

export function useThemeConfig() {
  const themeId = useThemeStore((state) => state.themeId)
  return themes[themeId]
}
