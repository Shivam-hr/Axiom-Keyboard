import { useRef, useMemo, Suspense } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Float, useGLTF, OrbitControls } from '@react-three/drei'


function KeyboardBody() {
  const groupRef = useRef()
  const { scene } = useGLTF('/keyboard.glb')

  useFrame((state) => {
    const t = state.clock.elapsedTime
    groupRef.current.rotation.y = Math.sin(t * 0.3) * 0.4 + 0.2
    groupRef.current.rotation.x = Math.sin(t * 0.2) * 0.08
    groupRef.current.position.y = Math.sin(t * 0.5) * 0.08
  })

  return (
    <group ref={groupRef} scale={4}>
      <primitive object={scene} />
    </group>
  )
}

function Particles() {
  const pointsRef = useRef()
  const count = 200

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 12
      pos[i * 3 + 1] = (Math.random() - 0.5) * 8
      pos[i * 3 + 2] = (Math.random() - 0.5) * 8
    }
    return pos
  }, [])

  useFrame((state) => {
    pointsRef.current.rotation.y = state.clock.elapsedTime * 0.03
    pointsRef.current.rotation.x = state.clock.elapsedTime * 0.01
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          array={positions}
          count={count}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.025}
        color="#00F5D4"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  )
}

function Ground() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.8, 0]}>
      <planeGeometry args={[20, 20]} />
      <meshStandardMaterial color="#050508" metalness={0.8} roughness={0.5} />
    </mesh>
  )
}

export default function KeyboardScene() {
  return (
    <Canvas
      camera={{ position: [0, 1.5, 4], fov: 45 }}
      gl={{ antialias: true, alpha: true }}
      style={{ background: 'transparent' }}
      shadows
    >
      <ambientLight intensity={0.2} />
      <spotLight
        position={[5, 8, 5]}
        angle={0.3}
        penumbra={1}
        intensity={2}
        color="#00F5D4"
        castShadow
      />
      <spotLight
        position={[-5, 6, -3]}
        angle={0.4}
        penumbra={1}
        intensity={1.5}
        color="#FF2D78"
      />
      <pointLight position={[0, 2, 0]} intensity={0.5} color="#7B5CF0" />

      <Suspense fallback={null}>
        <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.3}>
          <KeyboardBody />
        </Float>
        <OrbitControls enableZoom={false} enablePan={false} />
        <Particles />
        <Ground />
        <Environment preset="night" />
      </Suspense>
      <fog attach="fog" args={['#050508', 8, 20]} />
    </Canvas>
  )
}

useGLTF.preload('/keyboard.glb')