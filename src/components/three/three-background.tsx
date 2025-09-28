"use client"

import type React from "react"

import { Canvas, useFrame } from "@react-three/fiber"
import { Environment } from "@react-three/drei"
import { useMemo, useRef } from "react"
import type * as THREE from "three"

type ThreeBackgroundProps = {
  /** 0 → 1 scroll progress from parent */
  scrollProgress?: number
  className?: string
}

function ParticleWaves() {
  // Generate a grid of points
  const pointsRef = useRef<THREE.Points>(null)
  const { positions, colors } = useMemo(() => {
    const width = 120
    const depth = 80
    const separation = 0.25
    const positions = new Float32Array(width * depth * 3)
    const colors = new Float32Array(width * depth * 3)

    let i = 0
    for (let z = 0; z < depth; z++) {
      for (let x = 0; x < width; x++) {
        const xPos = (x - width / 2) * separation
        const zPos = (z - depth / 2) * separation
        positions[i] = xPos
        positions[i + 1] = 0
        positions[i + 2] = zPos

        // Neon cyan points with slight falloff
        colors[i] = 0.0
        colors[i + 1] = 1.0
        colors[i + 2] = 1.0
        i += 3
      }
    }
    return { positions, colors }
  }, [])

  const geomRef = useRef<THREE.BufferGeometry>(null)

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    const g = geomRef.current
    if (!g) return
    const pos = g.attributes.position as THREE.BufferAttribute
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i)
      const z = pos.getZ(i)
      // Sine wave
      const y = Math.sin((x + t * 1.5) * 1.25) * 0.12 + Math.cos((z + t * 1.1) * 1.35) * 0.12
      pos.setY(i, y)
    }
    pos.needsUpdate = true
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry ref={geomRef}>
        {/* @ts-ignore */}
        <bufferAttribute attach="attributes-position" array={positions} count={positions.length / 3} itemSize={3} args={[]} />
        {/* @ts-ignore */}
        <bufferAttribute attach="attributes-color" array={colors} count={colors.length / 3} itemSize={3} args={[]} />
      </bufferGeometry>
      <pointsMaterial vertexColors size={0.02} sizeAttenuation transparent depthWrite={false} opacity={0.85} />
    </points>
  )
}

function ReactiveOrb({ progress = 0 }: { progress?: number }) {
  const meshRef = useRef<THREE.Mesh>(null)
  useFrame((_, delta) => {
    const m = meshRef.current
    if (!m) return
    // Rotate continuously + add scroll influence
    m.rotation.y += delta * (0.6 + progress * 1.2)
    m.rotation.x += delta * (0.2 + progress * 0.6)
    // Slight scale pulse with scroll
    const base = 1.0 + progress * 0.2
    m.scale.setScalar(base + Math.sin(performance.now() * 0.001) * 0.03)
  })

  return (
    <mesh ref={meshRef} position={[0, 0.6, -1.2]}>
      <icosahedronGeometry args={[0.6, 2]} />
      {/* Neon magenta basic glow look */}
      <meshBasicMaterial color={"var(--color-accent-magenta)"} />
    </mesh>
  )
}

export default function ThreeBackground({ scrollProgress = 0, className }: ThreeBackgroundProps) {
  return (
    <div
      className={className}
      style={
        {
          // Ensure neon colors map to tokens
          // These are used by materials via CSS variable resolution
          // @ts-ignore CSS var values for three material color strings
          "--color-accent-cyan": "var(--color-accent-cyan)",
          "--color-accent-magenta": "var(--color-accent-magenta)",
        } as React.CSSProperties
      }
    >
      <Canvas camera={{ position: [0, 0.8, 2.2], fov: 60 }} gl={{ antialias: true, alpha: true }}>
        <color attach="background" args={["#000000"]} />
        <group position={[0, -0.35, 0]}>
          <ParticleWaves />
        </group>
        <ReactiveOrb progress={scrollProgress} />
        <Environment preset="night" />
      </Canvas>
    </div>
  )
}
