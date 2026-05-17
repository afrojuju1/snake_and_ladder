import { Board } from './board/Board'
import { Links } from './board/Links'
import { SceneRig } from './camera/SceneRig'
import { CelebrationBurst } from './effects/CelebrationBurst'
import { Lighting } from './effects/Lighting'
import { Shadows } from './effects/Shadows'
import { WorldDiorama } from './effects/WorldDiorama'
import { Die } from './pieces/Die'
import { TokenGroup } from './pieces/TokenGroup'
import { useThemeConfig } from '../theme/themeStore'

export function BoardScene() {
  const theme = useThemeConfig()

  return (
    <>
      <color attach="background" args={[theme.scene.background]} />
      <fog attach="fog" args={[theme.scene.fog, 14, 26]} />
      <Lighting />
      <SceneRig>
        <WorldDiorama />
        <Board />
        <Links />
        <TokenGroup />
        <CelebrationBurst />
        <Die />
        <Shadows />
      </SceneRig>
    </>
  )
}
