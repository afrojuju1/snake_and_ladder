import { AudioEffects } from './AudioEffects'
import { CanvasRoot } from '../scene/CanvasRoot'
import { Hud } from '../ui/Hud'

export default function App() {
  return (
    <main className="game-shell">
      <section className="scene-panel" aria-label="3D snake and ladder board">
        <CanvasRoot />
      </section>
      <Hud />
      <AudioEffects />
    </main>
  )
}
