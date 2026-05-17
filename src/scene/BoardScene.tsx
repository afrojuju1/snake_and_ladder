import { Board } from './board/Board'
import { Links } from './board/Links'
import { Lighting } from './effects/Lighting'
import { Shadows } from './effects/Shadows'
import { Die } from './pieces/Die'
import { TokenGroup } from './pieces/TokenGroup'

export function BoardScene() {
  return (
    <>
      <color attach="background" args={['#dce9e2']} />
      <fog attach="fog" args={['#dce9e2', 12, 24]} />
      <Lighting />
      <group rotation={[Math.PI / 2, 0, 0]}>
        <Board />
        <Links />
        <TokenGroup />
        <Die />
        <Shadows />
      </group>
    </>
  )
}
