import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial, MeshWobbleMaterial } from '@react-three/drei'
import * as THREE from 'three'

function AnimatedSphere({ position, color, speed, distort }) {
  const meshRef = useRef()

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * speed * 0.3
      meshRef.current.rotation.y = state.clock.elapsedTime * speed * 0.2
    }
  })

  return (
    <Float speed={speed * 2} rotationIntensity={0.5} floatIntensity={2}>
      <mesh ref={meshRef} position={position}>
        <icosahedronGeometry args={[1, 4]} />
        <MeshDistortMaterial
          color={color}
          attach="material"
          distort={distort}
          speed={2}
          roughness={0.2}
          metalness={0.8}
          transparent
          opacity={0.5}
        />
      </mesh>
    </Float>
  )
}

function AnimatedTorus({ position, color, speed }) {
  const meshRef = useRef()

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * speed
      meshRef.current.rotation.z = state.clock.elapsedTime * speed * 0.5
    }
  })

  return (
    <Float speed={speed * 3} rotationIntensity={1} floatIntensity={1.5}>
      <mesh ref={meshRef} position={position}>
        <torusGeometry args={[0.8, 0.3, 16, 100]} />
        <MeshWobbleMaterial
          color={color}
          attach="material"
          factor={0.4}
          speed={1.5}
          roughness={0.3}
          metalness={0.9}
          transparent
          opacity={0.4}
        />
      </mesh>
    </Float>
  )
}

function AnimatedOctahedron({ position, color, speed }) {
  const meshRef = useRef()

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * speed * 0.4
      meshRef.current.rotation.y = state.clock.elapsedTime * speed * 0.6
    }
  })

  return (
    <Float speed={speed * 2.5} rotationIntensity={0.8} floatIntensity={2.5}>
      <mesh ref={meshRef} position={position}>
        <octahedronGeometry args={[0.7, 0]} />
        <MeshDistortMaterial
          color={color}
          attach="material"
          distort={0.3}
          speed={3}
          roughness={0.1}
          metalness={1}
          transparent
          opacity={0.35}
        />
      </mesh>
    </Float>
  )
}

function ParticleField() {
  const pointsRef = useRef()
  const count = 250

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count * 3; i++) {
      pos[i] = (Math.random() - 0.5) * 25
    }
    return pos
  }, [])

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.015
      pointsRef.current.rotation.x = state.clock.elapsedTime * 0.008
    }
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        color="#1677FF"
        transparent
        opacity={0.7}
        sizeAttenuation
      />
    </points>
  )
}

function Rings() {
  const groupRef = useRef()

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.x = state.clock.elapsedTime * 0.08
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.12
    }
  })

  return (
    <group ref={groupRef}>
      <mesh>
        <torusGeometry args={[3, 0.02, 16, 100]} />
        <meshStandardMaterial color="#1677FF" transparent opacity={0.2} emissive="#1677FF" emissiveIntensity={0.4} />
      </mesh>
      <mesh rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[3.5, 0.015, 16, 100]} />
        <meshStandardMaterial color="#38BDF8" transparent opacity={0.15} emissive="#38BDF8" emissiveIntensity={0.4} />
      </mesh>
      <mesh rotation={[0, Math.PI / 4, 0]}>
        <torusGeometry args={[4, 0.01, 16, 100]} />
        <meshStandardMaterial color="#071A3D" transparent opacity={0.1} emissive="#1677FF" emissiveIntensity={0.3} />
      </mesh>
    </group>
  )
}

function GlowingOrbs() {
  const groupRef = useRef()

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.children.forEach((child, i) => {
        child.position.y = Math.sin(state.clock.elapsedTime * 0.3 + i * 2) * 2
        child.position.x = Math.cos(state.clock.elapsedTime * 0.2 + i * 1.5) * 1.5
      })
    }
  })

  return (
    <group ref={groupRef}>
      <mesh position={[-4, 1, -3]}>
        <sphereGeometry args={[0.5, 16, 16]} />
        <meshStandardMaterial color="#1677FF" transparent opacity={0.15} emissive="#1677FF" emissiveIntensity={1} />
      </mesh>
      <mesh position={[4, -1, -4]}>
        <sphereGeometry args={[0.4, 16, 16]} />
        <meshStandardMaterial color="#38BDF8" transparent opacity={0.12} emissive="#38BDF8" emissiveIntensity={1} />
      </mesh>
      <mesh position={[2, 3, -5]}>
        <sphereGeometry args={[0.3, 16, 16]} />
        <meshStandardMaterial color="#1677FF" transparent opacity={0.1} emissive="#1677FF" emissiveIntensity={0.8} />
      </mesh>
    </group>
  )
}

export default function Scene3D() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.2} />
        <directionalLight position={[5, 5, 5]} intensity={0.8} color="#ffffff" />
        <pointLight position={[-5, -5, 5]} intensity={0.6} color="#1677FF" />
        <pointLight position={[5, 5, -5]} intensity={0.4} color="#38BDF8" />

        <AnimatedSphere position={[-3, 2, -2]} color="#1677FF" speed={0.5} distort={0.4} />
        <AnimatedSphere position={[3.5, -1.5, -3]} color="#071A3D" speed={0.3} distort={0.3} />
        <AnimatedTorus position={[2, 2.5, -1]} color="#38BDF8" speed={0.4} />
        <AnimatedOctahedron position={[-2.5, -2, -2]} color="#1677FF" speed={0.6} />
        <AnimatedOctahedron position={[4, 1, -4]} color="#0B2A5B" speed={0.35} />

        <Rings />
        <GlowingOrbs />
        <ParticleField />
      </Canvas>
    </div>
  )
}
