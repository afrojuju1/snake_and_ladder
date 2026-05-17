export function Lighting() {
  return (
    <>
      <ambientLight intensity={1.45} />
      <directionalLight
        castShadow
        intensity={3.25}
        position={[3.8, 7.5, 6.2]}
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-8}
        shadow-camera-right={8}
        shadow-camera-top={8}
        shadow-camera-bottom={-8}
      />
      <pointLight intensity={1.1} position={[-5, 4, -3]} color="#f8d58a" />
      <pointLight intensity={0.85} position={[5.2, 3.2, 5]} color="#7bd8ff" />
    </>
  )
}
