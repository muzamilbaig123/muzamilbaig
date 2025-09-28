"use client"
import { useEffect, useRef } from "react"
import * as THREE from "three"

export default function AnimatedBg() {
  const mountRef = useRef<HTMLDivElement | null>(null)
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null)
//   @ts-ignore
  const frameRef = useRef<number>()

  useEffect(() => {
    if (!mountRef.current) return

    const width = mountRef.current.clientWidth
    const height = mountRef.current.clientHeight

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000)
    camera.position.z = 60

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
    })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    rendererRef.current = renderer
    mountRef.current.appendChild(renderer.domElement)

    // Particles
    const count = 800
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 200
      positions[i + 1] = (Math.random() - 0.5) * 200
      positions[i + 2] = (Math.random() - 0.5) * 200
    }

    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3))

    // Try to use CSS variable color; fallback to cyan
    let color = new THREE.Color("#00ffff")
    try {
      const css = getComputedStyle(document.documentElement).getPropertyValue("--primary")
      if (css) {
        color = new THREE.Color(css.trim())
      }
    } catch (e) {
      // ignore, fallback to cyan
    }

    const material = new THREE.PointsMaterial({
      color,
      size: 0.8,
      transparent: true,
      opacity: 0.6,
      depthWrite: false,
    })

    const points = new THREE.Points(geometry, material)
    scene.add(points)

    const onResize = () => {
      if (!mountRef.current || !rendererRef.current) return
      const w = mountRef.current.clientWidth
      const h = mountRef.current.clientHeight
      rendererRef.current.setSize(w, h)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
    }

    window.addEventListener("resize", onResize)

    const animate = () => {
      frameRef.current = requestAnimationFrame(animate)
      points.rotation.y += 0.0008
      points.rotation.x += 0.0004
      renderer.render(scene, camera)
    }
    animate()

    return () => {
      window.removeEventListener("resize", onResize)
      if (frameRef.current) cancelAnimationFrame(frameRef.current)
      geometry.dispose()
      material.dispose()
      renderer.dispose()
      if (mountRef.current?.contains(renderer.domElement)) {
        mountRef.current.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <div
      ref={mountRef}
      className="absolute inset-0 pointer-events-none [mask-image:radial-gradient(60%_60%_at_50%_50%,#000_60%,transparent_100%)]"
      aria-hidden="true"
    />
  )
}
