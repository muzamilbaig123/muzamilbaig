"use client"

import type React from "react"
import { useRef } from "react"
import { motion, useInView, useScroll, useSpring, useTransform } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import SkillsBackground from "@/components/three/skills-background"

type Skill = { name: string; level: number } // level 0-100
type Category = { title: string; skills: Skill[] }

const categories: Category[] = [
  {
    title: "Frontend",
    skills: [
      { name: "HTML", level: 95 },
      { name: "CSS", level: 90 },
      { name: "JavaScript", level: 92 },
      { name: "React", level: 90 },
      { name: "Next.js", level: 88 },
      { name: "Tailwind CSS", level: 90 },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Node.js", level: 88 },
      { name: "Express", level: 82 },
      { name: "MongoDB", level: 80 },
      { name: "Firebase", level: 76 },
    ],
  },
  {
    title: "Tools / Platforms",
    skills: [
      { name: "Git", level: 85 },
      { name: "Vercel", level: 85 },
      { name: "Framer Motion", level: 80 },
      { name: "Three.js", level: 78 },
    ],
  },
]

export default function SkillsSection() {
  // Local CSS variables to avoid editing global tokens
  // --c-bg: background, --c-fg: text, --c-cyan, --c-magenta for accents
  const sectionRef = useRef<HTMLDivElement>(null)
  const inView = useInView(sectionRef, { margin: "-20% 0px -20% 0px", once: true })

  // Scroll progress to drive 3D orb and subtle parallax
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: scrollContainerRef, offset: ["start start", "end end"] })
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 60, damping: 20, mass: 0.5 })

  const orbProgressRef = useRef(0)
  smoothProgress.on("change", (v) => {
    orbProgressRef.current = v
  })

  // Title zoom/shine
  const titleScale = useTransform(smoothProgress, [0, 0.5], [0.9, 1])
  const titleOpacity = useTransform(smoothProgress, [0, 0.2], [0.2, 1])

  // Staggered cards animation
  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    show: {
      opacity: 1,
      y: 0,
      transition: { staggerChildren: 0.15, delayChildren: 0.1 },
    },
  }
  const cardVariants = {
    hidden: { opacity: 0, y: 26, scale: 0.98 },
    show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 100, damping: 16 } },
  }

  // Progress animation when in view
  const meterMotion = (level: number) => ({
    initial: { width: "0%" },
    animate: inView ? { width: `${level}%` } : { width: "0%" },
    transition: { duration: 1.1, ease: [0.22, 1, 0.36, 1] },
  })

  return (
    <section
      ref={sectionRef}
      aria-labelledby="skills-title"
      className="relative min-h-screen w-full overflow-hidden"
      style={
        {
          "--c-bg": "#0A0A0A",
          "--c-fg": "rgba(255,255,255,0.92)",
          "--c-muted": "rgba(255,255,255,0.6)",
          "--c-cyan": "#00FFFF",
          "--c-magenta": "#FF00FF",
          "--glass": "rgba(255,255,255,0.06)",
          "--border-grad": "linear-gradient(135deg, var(--c-cyan), var(--c-magenta))",
          background: "var(--c-bg)",
          color: "var(--c-fg)",
        } as React.CSSProperties
      }
    >
      {/* Three.js background */}
      <SkillsBackground progressRef={orbProgressRef} cyan={"#00FFFF"} magenta={"#FF00FF"} />

      <div
        ref={scrollContainerRef}
        className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col items-center px-6 py-24 md:py-28"
      >
        {/* Title */}
        <motion.h2
          id="skills-title"
          style={{ scale: titleScale, opacity: titleOpacity }}
          className="text-balance mb-10 text-center text-4xl font-bold tracking-tight md:mb-14 md:text-6xl"
        >
          <span
            className="bg-clip-text text-transparent"
            style={{
              backgroundImage: "linear-gradient(90deg, var(--c-cyan), var(--c-magenta))",
              textShadow: "0 0 18px rgba(0,255,255,0.35), 0 0 26px rgba(255,0,255,0.25)",
            }}
          >
            My Skills
          </span>
        </motion.h2>

        {/* Cards Grid */}
        <motion.div
          className="grid w-full grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {categories.map((cat) => (
            // @ts-ignore
            <motion.div key={cat.title} variants={cardVariants}>
              <Card
                className="border-transparent bg-(--glass) backdrop-blur-md transition-transform duration-300 hover:-translate-y-1"
                style={{
                  boxShadow: "0 0 0 1px rgba(255,255,255,0.06)",
                  background: "linear-gradient(0deg, rgba(255,255,255,0.06), rgba(255,255,255,0.05))",
                  borderImage: "var(--border-grad) 1",
                }}
              >
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg font-semibold" style={{ textShadow: "0 0 14px rgba(0,255,255,0.25)" }}>
                    {cat.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-2">
                  <ul className="space-y-4">
                    {cat.skills.map((s) => (
                      <li key={s.name} className="group">
                        {/* Skill row with 3D tilt and neon glow */}
                        <motion.div
                          className="flex items-center justify-between"
                          whileHover={{ rotateY: 8, rotateX: -2 }}
                          transition={{ type: "spring", stiffness: 140, damping: 14 }}
                          style={{ transformStyle: "preserve-3d" }}
                        >
                          <div className="text-sm font-medium" style={{ color: "var(--c-fg)" }}>
                            {s.name}
                          </div>
                          <div aria-hidden className="text-xs" style={{ color: "var(--c-muted)" }}>
                            {s.level}%
                          </div>
                        </motion.div>

                        {/* Progress meter */}
                        <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[rgba(255,255,255,0.06)]">
                            {/* @ts-ignore */}
                          <motion.div
                            className="h-full rounded-full"
                            style={{
                              background: "linear-gradient(90deg, var(--c-cyan), var(--c-magenta))",
                              boxShadow: "0 0 12px rgba(0,255,255,0.35), 0 0 14px rgba(255,0,255,0.25) inset",
                            }}
                            {...meterMotion(s.level)}
                          />
                        </div>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Subtle footer copy */}
        <p className="mt-10 text-center text-sm" style={{ color: "var(--c-muted)" }}>
          Always learning. Always shipping.
        </p>
      </div>
    </section>
  )
}
