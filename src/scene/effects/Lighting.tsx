import { useThemeConfig } from '../../theme/themeStore'

export function Lighting() {
  const theme = useThemeConfig()

  return (
    <>
      <ambientLight intensity={theme.lights.ambient} />
      <directionalLight
        castShadow
        intensity={theme.lights.directional}
        position={[3.8, 7.5, 6.2]}
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-8}
        shadow-camera-right={8}
        shadow-camera-top={8}
        shadow-camera-bottom={-8}
      />
      <pointLight intensity={1.1} position={[-5, 4, -3]} color={theme.lights.warm} />
      <pointLight intensity={0.85} position={[5.2, 3.2, 5]} color={theme.lights.cool} />
    </>
  )
}
