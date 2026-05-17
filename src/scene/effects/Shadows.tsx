export function Shadows() {
  return (
    <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.18, 0]}>
      <planeGeometry args={[24, 24]} />
      <shadowMaterial opacity={0.18} />
    </mesh>
  )
}
