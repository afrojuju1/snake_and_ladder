import { useEffect, useRef } from 'react'
import { useGameStore } from '../game/gameStore'

type Tone = 'roll' | 'ladder' | 'snake' | 'move' | 'win' | 'bump'

type AudioWindow = Window &
  typeof globalThis & {
    webkitAudioContext?: typeof AudioContext
  }

function playTone(tone: Tone) {
  const audioWindow = window as AudioWindow
  const AudioContextClass = audioWindow.AudioContext || audioWindow.webkitAudioContext

  if (!AudioContextClass) {
    return
  }

  const context = new AudioContextClass()
  if (context.state === 'suspended') {
    void context.resume().catch(() => undefined)
  }
  const now = context.currentTime
  const gain = context.createGain()
  const oscillator = context.createOscillator()
  const toneMap = {
    roll: { frequency: 170, end: 0.11, type: 'square' as OscillatorType, volume: 0.035 },
    ladder: { frequency: 520, end: 0.22, type: 'triangle' as OscillatorType, volume: 0.045 },
    snake: { frequency: 130, end: 0.28, type: 'sawtooth' as OscillatorType, volume: 0.035 },
    move: { frequency: 290, end: 0.09, type: 'sine' as OscillatorType, volume: 0.026 },
    win: { frequency: 660, end: 0.42, type: 'triangle' as OscillatorType, volume: 0.05 },
    bump: { frequency: 96, end: 0.15, type: 'square' as OscillatorType, volume: 0.03 },
  }[tone]

  oscillator.type = toneMap.type
  oscillator.frequency.setValueAtTime(toneMap.frequency, now)
  oscillator.frequency.exponentialRampToValueAtTime(
    tone === 'snake' ? 72 : toneMap.frequency * 1.6,
    now + toneMap.end,
  )
  gain.gain.setValueAtTime(0, now)
  gain.gain.linearRampToValueAtTime(toneMap.volume, now + 0.012)
  gain.gain.exponentialRampToValueAtTime(0.001, now + toneMap.end)
  oscillator.connect(gain)
  gain.connect(context.destination)
  oscillator.start(now)
  oscillator.stop(now + toneMap.end)
  window.setTimeout(() => void context.close(), (toneMap.end + 0.08) * 1000)
}

export function AudioEffects() {
  const phase = useGameStore((state) => state.phase)
  const currentRoll = useGameStore((state) => state.currentRoll)
  const latestLog = useGameStore((state) => state.turnLog[0])
  const audioEnabled = useGameStore((state) => state.audioEnabled)
  const previousRollRef = useRef<number | null>(null)
  const previousLogRef = useRef<string | undefined>(undefined)

  useEffect(() => {
    if (audioEnabled && phase === 'rolling' && currentRoll !== previousRollRef.current) {
      previousRollRef.current = currentRoll
      playTone('roll')
    }
  }, [audioEnabled, currentRoll, phase])

  useEffect(() => {
    if (!audioEnabled || !latestLog || latestLog === previousLogRef.current) {
      return
    }

    previousLogRef.current = latestLog

    if (latestLog.includes('climbed')) {
      playTone('ladder')
    } else if (latestLog.includes('slid')) {
      playTone('snake')
    } else if (latestLog.includes('reached 100')) {
      playTone('win')
    } else if (latestLog.includes('stayed')) {
      playTone('bump')
    } else {
      playTone('move')
    }
  }, [audioEnabled, latestLog])

  return null
}
