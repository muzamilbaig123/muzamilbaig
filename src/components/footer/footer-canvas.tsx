"use client"

import { Canvas, useFrame } from "@react-three/fiber"
import { useRef, useMemo } from "react"
import * as THREE from "three"

function GlowPlane() {
  const materialRef = useRef<THREE.ShaderMaterial>(null)

  const uniforms = useMemo(
    () => ({
      u_time: { value: 0 },
      u_intensity: { value: 0.75 },
    }),
    [],
  )

  useFrame((_, delta) => {
    if (materialRef.current) {
      materialRef.current.uniforms.u_time.value += delta
    }
  })

  // Simple animated neon-like radial gradient with subtle time drift
  const vertexShader = /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `

  const fragmentShader = /* glsl */ `
    precision highp float;
    varying vec2 vUv;
    uniform float u_time;
    uniform float u_intensity;

    // Neon teal base
    vec3 neon = vec3(0.0, 0.95, 1.0);

    float noise(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
    }

    float smoothNoise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);

      float a = noise(i);
      float b = noise(i + vec2(1.0, 0.0));
      float c = noise(i + vec2(0.0, 1.0));
      float d = noise(i + vec2(1.0, 1.0));

      vec2 u = f*f*(3.0-2.0*f);
      return mix(a, b, u.x) + (c - a)*u.y*(1.0 - u.x) + (d - b)*u.x*u.y;
    }

    void main() {
      // Centered UV
      vec2 p = (vUv - 0.5) * vec2(1.6, 1.0);
      float r = length(p);

      // Drifting bands
      float t = u_time * 0.25;
      float band = 0.35 + 0.15 * sin(6.2831 * (r - t));
      float pulse = exp(-8.0 * abs(r - band));

      // Subtle noisy modulation
      float n = smoothNoise(vUv * 3.0 + t);
      float glow = (pulse + 0.25*n) * u_intensity;

      vec3 col = mix(vec3(0.0), neon, glow);
      // Fade out towards edges
      float vignette = smoothstep(0.95, 0.4, r);
      col *= vignette;

      // Soft additive feel
      gl_FragColor = vec4(col, clamp(glow, 0.0, 0.6));
    }
  `

  return (
    <mesh>
      <planeGeometry args={[2, 1]} />
      <shaderMaterial
        ref={materialRef}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  )
}

export function FooterCanvas() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <Canvas gl={{ antialias: false, alpha: true }} camera={{ position: [0, 0, 1], fov: 50 }}>
        <GlowPlane />
      </Canvas>
    </div>
  )
}
