import { AudioEffects } from './AudioEffects'
import { CanvasRoot } from '../scene/CanvasRoot'
import { useThemeStore } from '../theme/themeStore'
import { Hud } from '../ui/Hud'
import { PreGameSetup } from '../ui/PreGameSetup'

export default function App() {
  const themeId = useThemeStore((state) => state.themeId)

  return (
    <main className={`game-shell theme-${themeId}`}>
      <section className="scene-panel" aria-label="3D snake and ladder board">
        <CanvasRoot />
      </section>
      <Hud />
      <PreGameSetup />
      <AudioEffects />
    </main>
  )
}
