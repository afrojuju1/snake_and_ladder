import { AudioEffects } from './AudioEffects'
import { CanvasRoot } from '../scene/CanvasRoot'
import { useThemeStore } from '../theme/themeStore'
import { Hud } from '../ui/Hud'
import { PreGameSetup } from '../ui/PreGameSetup'
import { useCameraStore } from '../scene/camera/cameraStore'

export default function App() {
  const themeId = useThemeStore((state) => state.themeId)
  const cameraMode = useCameraStore((state) => state.cameraMode)

  return (
    <main className={`game-shell theme-${themeId} camera-${cameraMode}`}>
      <section className="scene-panel" aria-label="3D snake and ladder board">
        <CanvasRoot />
        {cameraMode === 'explore' && (
          <div className="explore-view" aria-hidden="true">
            <span />
          </div>
        )}
      </section>
      <Hud />
      <PreGameSetup />
      <AudioEffects />
    </main>
  )
}
