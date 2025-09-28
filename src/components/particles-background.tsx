"use client"

import { Canvas, useFrame } from "@react-three/fiber"
import * as THREE from "three"
import { useMemo, useRef } from "react"

function Particles({ count = 1500 }) {
  const pointsRef = useRef<THREE.Points>(null!)

  const geometry = useMemo(() => {
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      // random sphere distribution
      const r = Math.cbrt(Math.random()) * 2.2
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      const x = r * Math.sin(phi) * Math.cos(theta)
      const y = r * Math.sin(phi) * Math.sin(theta)
      const z = r * Math.cos(phi)
      positions.set([x, y, z], i * 3)
    }
    const geo = new THREE.BufferGeometry()
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3))
    return geo
  }, [count])

  const material = useMemo(() => {
    const mat = new THREE.PointsMaterial({
      size: 0.02,
      color: new THREE.Color(0.8, 0.85, 0.95), // subtle neutral tone
      transparent: true,
      opacity: 0.8,
      sizeAttenuation: true,
    })
    return mat
  }, [])

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (pointsRef.current) {
      pointsRef.current.rotation.y = t * 0.02
      pointsRef.current.rotation.x = Math.sin(t * 0.1) * 0.02
    }
  })

  return <points ref={pointsRef} geometry={geometry} material={material} />
}

export default function ParticlesBackground() {
  return (
    <Canvas gl={{ antialias: true }} camera={{ position: [0, 0, 5], fov: 60 }} className="h-full w-full">
      <ambientLight intensity={0.4} />
      <Particles />
    </Canvas>
  )
}
