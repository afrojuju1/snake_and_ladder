import { MoveLog } from './MoveLog'
import { PlayerPanel } from './PlayerPanel'
import { RollPanel } from './RollPanel'
import { SettingsPanel } from './SettingsPanel'
import { WinnerDialog } from './WinnerDialog'

export function Hud() {
  return (
    <aside className="hud-panel" aria-label="Game controls">
      <div className="hud-header">
        <p className="game-label">3D tabletop</p>
        <h1>Snake and Ladder</h1>
      </div>
      <RollPanel />
      <PlayerPanel />
      <SettingsPanel />
      <MoveLog />
      <WinnerDialog />
    </aside>
  )
}
