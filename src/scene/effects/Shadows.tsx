export function Shadows() {
  return (
    <group>
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.28, 0]}>
        <planeGeometry args={[24, 24]} />
        <shadowMaterial opacity={0.18} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.31, 0]}>
        <circleGeometry args={[8.5, 64]} />
        <meshBasicMaterial color="#d6e7dd" transparent opacity={0.34} />
      </mesh>
    </group>
  )
}
