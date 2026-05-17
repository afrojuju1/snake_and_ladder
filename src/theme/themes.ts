export type ThemeId = 'classic' | 'arcade' | 'storybook'

export interface GameTheme {
  id: ThemeId
  label: string
  shortLabel: string
  description: string
  scene: {
    background: string
    fog: string
    halo: string
    shadow: string
  }
  board: {
    tileA: string
    tileB: string
    corner: string
    rimA: string
    rimB: string
    cornerRim: string
    label: string
    frameBase: string
    frameRail: string
    framePost: string
    goalRing: string
  }
  snake: {
    body: string
    head: string
    tail: string
    accent: string
    eye: string
    pupil: string
    emissive: string
  }
  ladder: {
    rail: string
    rung: string
    cap: string
    metalness: number
  }
  lights: {
    warm: string
    cool: string
    ambient: number
    directional: number
  }
  ui: {
    selected: string
    action: string
    action2: string
  }
}

export const themes: Record<ThemeId, GameTheme> = {
  classic: {
    id: 'classic',
    label: 'Toy Tabletop',
    shortLabel: 'Toy',
    description: 'Warm wood, sage tiles, friendly emerald pieces.',
    scene: {
      background: '#dce9e2',
      fog: '#dce9e2',
      halo: '#d8e8dc',
      shadow: '#d6e7dd',
    },
    board: {
      tileA: '#f5efe1',
      tileB: '#bfd8bf',
      corner: '#f3cc62',
      rimA: '#e7decb',
      rimB: '#a9c7ab',
      cornerRim: '#d1a73f',
      label: '#20332a',
      frameBase: '#392919',
      frameRail: '#5d3c21',
      framePost: '#7a512b',
      goalRing: '#f7d86b',
    },
    snake: {
      body: '#0f6f5e',
      head: '#07483d',
      tail: '#47b884',
      accent: '#6bd0a4',
      eye: '#f8fff8',
      pupil: '#101513',
      emissive: '#0b2a24',
    },
    ladder: {
      rail: '#8d5524',
      rung: '#f0c25d',
      cap: '#f5c65f',
      metalness: 0.08,
    },
    lights: {
      warm: '#f8d58a',
      cool: '#7bd8ff',
      ambient: 1.45,
      directional: 3.25,
    },
    ui: {
      selected: '#dfa63a',
      action: '#1c7658',
      action2: '#15553f',
    },
  },
  arcade: {
    id: 'arcade',
    label: 'Jeweled Arcade',
    shortLabel: 'Arcade',
    description: 'Glossy dark tiles, gold trim, neon jewel pieces.',
    scene: {
      background: '#17172b',
      fog: '#17172b',
      halo: '#262054',
      shadow: '#181533',
    },
    board: {
      tileA: '#1b3350',
      tileB: '#33255c',
      corner: '#f1c84c',
      rimA: '#274b67',
      rimB: '#4d3479',
      cornerRim: '#ffe087',
      label: '#dffbff',
      frameBase: '#15101f',
      frameRail: '#3f2c67',
      framePost: '#d9a93e',
      goalRing: '#51f2ff',
    },
    snake: {
      body: '#16d0c5',
      head: '#532bd8',
      tail: '#9a58ff',
      accent: '#f4c95a',
      eye: '#ffffff',
      pupil: '#16111f',
      emissive: '#16d0c5',
    },
    ladder: {
      rail: '#f1b94a',
      rung: '#2ee7d4',
      cap: '#f8dd74',
      metalness: 0.36,
    },
    lights: {
      warm: '#ffd46e',
      cool: '#6bf6ff',
      ambient: 1.2,
      directional: 3.6,
    },
    ui: {
      selected: '#7c4dff',
      action: '#1ccfc4',
      action2: '#5334c8',
    },
  },
  storybook: {
    id: 'storybook',
    label: 'Storybook Grove',
    shortLabel: 'Grove',
    description: 'Parchment tiles, carved wood, leafy whimsical pieces.',
    scene: {
      background: '#e8ead2',
      fog: '#e8ead2',
      halo: '#d7dfbd',
      shadow: '#d2ddbd',
    },
    board: {
      tileA: '#efe2c5',
      tileB: '#a9c997',
      corner: '#f0d77a',
      rimA: '#e0cca6',
      rimB: '#86ad79',
      cornerRim: '#c5a950',
      label: '#314728',
      frameBase: '#4a321d',
      frameRail: '#7b4f2d',
      framePost: '#9b6d3f',
      goalRing: '#f1de83',
    },
    snake: {
      body: '#4f9b4a',
      head: '#2f7038',
      tail: '#8bcf6c',
      accent: '#f3dfad',
      eye: '#fff7db',
      pupil: '#24301e',
      emissive: '#365d2f',
    },
    ladder: {
      rail: '#6c4b2a',
      rung: '#a2c56c',
      cap: '#d7b56b',
      metalness: 0.04,
    },
    lights: {
      warm: '#ffe0a1',
      cool: '#a3e8b0',
      ambient: 1.55,
      directional: 3,
    },
    ui: {
      selected: '#6fa957',
      action: '#4b8d45',
      action2: '#2f7038',
    },
  },
}

export const themeList = Object.values(themes)
