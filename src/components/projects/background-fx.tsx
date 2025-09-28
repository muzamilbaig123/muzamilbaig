"use client"

import { Canvas, useFrame } from "@react-three/fiber"
import { Environment, Grid } from "@react-three/drei"
import { useMemo, useRef } from "react"
import * as THREE from "three"

function Particles() {
  const pointsRef = useRef<THREE.Points>(null)
  const geometry = useMemo(() => {
    const g = new THREE.BufferGeometry()
    const num = 800
    const positions = new Float32Array(num * 3)
    for (let i = 0; i < num; i++) {
      const x = (Math.random() - 0.5) * 30
      const y = (Math.random() - 0.5) * 18
      const z = (Math.random() - 0.5) * 20
      positions.set([x, y, z], i * 3)
    }
    g.setAttribute("position", new THREE.BufferAttribute(positions, 3))
    return g
  }, [])

  const material = useMemo(() => {
    const m = new THREE.PointsMaterial({
      size: 0.03,
      color: getComputedStyle(document.documentElement).getPropertyValue("--neon-cyan") || "#00ffff",
      transparent: true,
      opacity: 0.9,
    })
    return m
  }, [])

  useFrame((_state, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.06
      pointsRef.current.rotation.x += delta * 0.02
    }
  })

  return <points ref={pointsRef} geometry={geometry} material={material} />
}

function Orb() {
  const mesh = useRef<THREE.Mesh>(null)
  const colorCyan = getComputedStyle(document.documentElement).getPropertyValue("--neon-cyan") || "#00ffff"
  const colorMagenta = getComputedStyle(document.documentElement).getPropertyValue("--neon-magenta") || "#ff00ff"

  useFrame(({ clock }) => {
    if (!mesh.current) return
    const t = clock.getElapsedTime()
    mesh.current.rotation.y = t * 0.2
    const k = (Math.sin(t * 1.2) + 1) / 2
    const c = new THREE.Color(colorCyan).lerp(new THREE.Color(colorMagenta), k)
    ;(mesh.current.material as THREE.MeshStandardMaterial).emissive = c
    ;(mesh.current.material as THREE.MeshStandardMaterial).color = c.clone().multiplyScalar(0.2)
  })

  return (
    <mesh ref={mesh} position={[0, 0.5, -2]}>
      <sphereGeometry args={[1.2, 32, 32]} />
      <meshStandardMaterial emissive="#00ffff" emissiveIntensity={1.6} roughness={0.4} metalness={0.3} />
    </mesh>
  )
}

export function BackgroundFX() {
  return (
    <Canvas
      className="absolute inset-0 z-0 pointer-events-none"
      dpr={[1, 1.6]}
      camera={{ fov: 55, position: [0, 0, 8] }}
    >
      {/* faint ambient illumination */}
      <ambientLight intensity={0.3} />
      <directionalLight position={[3, 4, 5]} intensity={0.6} />
      <Orb />
      <Particles />
      {/* rotating grid behind cards */}
      <RotatingGrid />
      <Environment preset="night" />
    </Canvas>
  )
}

function RotatingGrid() {
  const g = useRef<THREE.Group>(null)
  useFrame((_s, d) => {
    if (!g.current) return
    g.current.rotation.z += d * 0.02
  })
  // neon subtle grid lines using CSS vars
  return (
    <group ref={g} position={[0, -1.2, -1]}>
      <Grid
        args={[30, 30]}
        cellSize={0.7}
        cellThickness={0.4}
        sectionSize={4}
        sectionThickness={1}
        fadeDistance={12}
        fadeStrength={1.5}
        infiniteGrid
        cellColor={"#00ffff22"}
        sectionColor={"#ff00ff33"}
      />
    </group>
  )
}
