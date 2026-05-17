import type { CSSProperties } from 'react'
import { themeList } from '../theme/themes'
import { useThemeStore } from '../theme/themeStore'

interface ThemeSelectorProps {
  compact?: boolean
}

export function ThemeSelector({ compact = false }: ThemeSelectorProps) {
  const themeId = useThemeStore((state) => state.themeId)
  const setThemeId = useThemeStore((state) => state.setThemeId)

  return (
    <div className={compact ? 'theme-selector compact' : 'theme-selector'} aria-label="Board theme">
      {themeList.map((theme) => (
        <button
          key={theme.id}
          type="button"
          className={theme.id === themeId ? 'theme-choice selected' : 'theme-choice'}
          style={{
            '--choice-tile-a': theme.board.tileA,
            '--choice-tile-b': theme.board.tileB,
            '--choice-snake': theme.snake.body,
            '--choice-ladder': theme.ladder.rung,
          } as CSSProperties}
          onClick={() => setThemeId(theme.id)}
        >
          <span className="theme-preview" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </span>
          <span className="theme-name">{compact ? theme.shortLabel : theme.label}</span>
          {!compact && <span className="theme-description">{theme.description}</span>}
        </button>
      ))}
    </div>
  )
}
