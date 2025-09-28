"use client"

import type React from "react"
import { useMemo, useRef } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { Float } from "@react-three/drei"
import * as THREE from "three";

type ParticleGridProps = {
  colorA?: string
  colorB?: string
}

function ParticleGrid({ colorA = "#00FFFF", colorB = "#FF00FF" }: ParticleGridProps) {
  const pointsRef = useRef<THREE.Points>(null)
  const countX = 120
  const countZ = 120
  const spacing = 0.25

  const positions = useMemo(() => {
    const arr = new Float32Array(countX * countZ * 3)
    let i = 0
    for (let x = 0; x < countX; x++) {
      for (let z = 0; z < countZ; z++) {
        const xp = (x - countX / 2) * spacing
        const zp = (z - countZ / 2) * spacing
        arr[i++] = xp
        arr[i++] = 0
        arr[i++] = zp
      }
    }
    return arr
  }, [])

  const color = useMemo(() => new THREE.Color(colorA), [colorA])

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    const pts = pointsRef.current
    if (!pts) return
    const geo = pts.geometry as THREE.BufferGeometry
    const pos = geo.attributes.position as THREE.BufferAttribute
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i)
      const z = pos.getZ(i)
      const wave = Math.sin((x + t) * 0.8) * 0.15 + Math.cos((z + t) * 0.8) * 0.15
      pos.setY(i, wave)
    }
    pos.needsUpdate = true
    // Subtle hue shift
    color.offsetHSL(0.0002, 0, 0)
    ;(pts.material as THREE.PointsMaterial).color = color
  })

  return (
    <points ref={pointsRef}>
  <bufferGeometry>
  <bufferAttribute
    attach="attributes-position"
    count={positions.length / 3}
    // @ts-ignore
    array={new THREE.Float32BufferAttribute(positions, 3)}
  />
</bufferGeometry>

      <pointsMaterial
        size={0.02}
        sizeAttenuation
        depthWrite={false}
        transparent
        opacity={0.9}
        blending={THREE.AdditiveBlending}
        color={colorA}
      />
    </points>
  )
}

function ReactiveOrb({ progressRef }: { progressRef: React.MutableRefObject<number> }) {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    const p = progressRef.current
    if (meshRef.current) {
      meshRef.current.rotation.x = t * 0.3 + p * Math.PI * 0.5
      meshRef.current.rotation.y = t * 0.5 + p * Math.PI
      meshRef.current.position.y = Math.sin(t * 0.6) * 0.3 + p * 0.6
      meshRef.current.scale.setScalar(1 + 0.15 * Math.sin(t * 1.2))
    }
  })

  return (
    <Float floatIntensity={1.2} speed={1}>
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[0.8, 2]} />
        <meshStandardMaterial
          color="#00FFFF"
          emissive="#00FFFF"
          emissiveIntensity={2}
          metalness={0.4}
          roughness={0.2}
        />
      </mesh>
    </Float>
  )
}

export function SkillsBackground({
  progressRef,
  cyan = "#00FFFF",
  magenta = "#FF00FF",
}: {
  progressRef: React.MutableRefObject<number>
  cyan?: string
  magenta?: string
}) {
  return (
    <div className="absolute inset-0 -z-10">
      <Canvas
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        camera={{ position: [0, 1.2, 3.5], fov: 55 }}
        dpr={[1, 2]}
      >
        <color attach="background" args={["#0A0A0A"]} />
        <ambientLight intensity={0.4} />
        <pointLight position={[2, 2, 2]} intensity={1.5} color={cyan} />
        <pointLight position={[-2, -1, -2]} intensity={1} color={magenta} />
        <group position={[0, -0.6, 0]}>
          <ParticleGrid colorA={cyan} colorB={magenta} />
        </group>
        <group position={[0, 0.3, 0]}>
          <ReactiveOrb progressRef={progressRef} />
        </group>
      </Canvas>
    </div>
  )
}

export default SkillsBackground
