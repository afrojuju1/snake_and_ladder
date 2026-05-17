import { Board } from './board/Board'
import { Links } from './board/Links'
import { SceneRig } from './camera/SceneRig'
import { Lighting } from './effects/Lighting'
import { Shadows } from './effects/Shadows'
import { Die } from './pieces/Die'
import { TokenGroup } from './pieces/TokenGroup'

export function BoardScene() {
  return (
    <>
      <color attach="background" args={['#dce9e2']} />
      <fog attach="fog" args={['#dce9e2', 14, 26]} />
      <Lighting />
      <SceneRig>
        <Board />
        <Links />
        <TokenGroup />
        <Die />
        <Shadows />
      </SceneRig>
    </>
  )
}
