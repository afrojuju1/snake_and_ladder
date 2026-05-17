export function Lighting() {
  return (
    <>
      <ambientLight intensity={1.2} />
      <directionalLight
        castShadow
        intensity={2.8}
        position={[3, 8, 5]}
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-8}
        shadow-camera-right={8}
        shadow-camera-top={8}
        shadow-camera-bottom={-8}
      />
      <pointLight intensity={0.8} position={[-5, 4, -3]} color="#f8d58a" />
    </>
  )
}
