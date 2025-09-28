"use client"
import { useCallback, useRef, useState } from "react"
import type React from "react"

import { motion, useScroll, useMotionValueEvent } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import ThreeBackground from "@/components/three/three-background"

type Props = {
  className?: string
}

export default function AboutSection({ className }: Props) {
  const imgRef = useRef<HTMLDivElement | null>(null)

  const handleTilt = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const el = imgRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const rx = ((y - rect.height / 2) / rect.height) * -10
    const ry = ((x - rect.width / 2) / rect.width) * 10
    el.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) translateZ(0)`
  }, [])

  const resetTilt = useCallback(() => {
    const el = imgRef.current
    if (!el) return
    el.style.transform = "rotateX(0deg) rotateY(0deg) translateZ(0)"
  }, [])

  const sectionRef = useRef<HTMLElement | null>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  })
  const [progress, setProgress] = useState(0)
  useMotionValueEvent(scrollYProgress, "change", (v) => setProgress(v))

  return (
    <section
      ref={sectionRef}
      className={cn(
        "relative isolate overflow-hidden",
        "bg-background text-foreground",
        "min-h-screen py-20 md:py-28",
        className,
      )}
      aria-label="About Me section"
    >
      <ThreeBackground scrollProgress={progress} className="absolute inset-0 -z-10 opacity-80" />

      <div className="container mx-auto px-4 max-w-6xl relative">
        <header className="mb-10 md:mb-14">
          <h2
            className={cn("text-balance text-3xl md:text-5xl font-bold tracking-tight")}
            style={{
              textShadow: "0 0 18px color-mix(in oklch, var(--color-accent-cyan) 55%, transparent)",
            }}
          >
            About Me
          </h2>
        </header>

        <div className={cn("grid gap-8 md:gap-10 items-center", "md:grid-cols-2")}>
          <div className="flex justify-center md:justify-start">
            <motion.div
              ref={imgRef}
              onMouseMove={handleTilt}
              onMouseLeave={resetTilt}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              animate={{ y: [0, -6, 0] }}
              transition={{
                duration: 6,
                repeat: Number.POSITIVE_INFINITY,
                repeatType: "mirror",
                ease: "easeInOut",
              }}
              whileHover={{ scale: 1.03 }}
              className={cn(
                "size-48 md:size-64 rounded-full",
                "relative",
                "bg-card/40 backdrop-blur border",
                "border-[color-mix(in oklch,var(--color-accent-cyan) 35%,transparent)]",
              )}
              style={{
                boxShadow:
                  "0 0 35px color-mix(in oklch, var(--color-accent-cyan) 30%, transparent), inset 0 0 20px color-mix(in oklch, var(--color-accent-cyan) 15%, transparent)",
              }}
              aria-label="Profile photo"
            >
              <img
                src="https://avatars.githubusercontent.com/u/155902157?v=4"
                alt="Profile portrait of Muzamil Baig"
                className="absolute inset-0 size-full rounded-full object-cover"
                crossOrigin="anonymous"
                onError={(e) => {
                  ;(e.currentTarget as HTMLImageElement).src = "/developer-portrait-silhouette.jpg"
                }}
              />
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <div className="group relative rounded-xl p-[1px] bg-[linear-gradient(140deg,var(--color-accent-cyan),transparent_45%),linear-gradient(325deg,var(--color-accent-magenta),transparent_45%)]">
              <Card
                className={cn(
                  "rounded-[calc(var(--radius-lg))] bg-card/30 backdrop-blur-md border",
                  "border-[color-mix(in oklch,var(--color-accent-cyan) 20%,var(--color-border))]",
                  "p-6 md:p-8",
                )}
                style={{
                  boxShadow: "0 0 28px color-mix(in oklch, var(--color-accent-cyan) 18%, transparent)",
                }}
              >
                <p className="text-pretty leading-relaxed text-sm md:text-base">
                  My name is <strong className="font-semibold">Muzamil Baig</strong>. I work at{" "}
                  <strong
                    className="font-semibold"
                    style={{
                      textShadow: "0 0 10px color-mix(in oklch, var(--color-accent-cyan) 45%, transparent)",
                    }}
                  >
                    Techlorence
                  </strong>
                  , a software house that specializes in website development, app development, marketing, and graphic
                  design. I am a{" "}
                  <strong
                    className="font-semibold"
                    style={{
                      color: "var(--color-accent-cyan)",
                      textShadow: "0 0 10px color-mix(in oklch, var(--color-accent-cyan) 45%, transparent)",
                    }}
                  >
                    Custom Web Developer
                  </strong>{" "}
                  and also work with{" "}
                  <strong
                    className="font-semibold"
                    style={{
                      color: "var(--color-accent-cyan)",
                      textShadow: "0 0 10px color-mix(in oklch, var(--color-accent-cyan) 45%, transparent)",
                    }}
                  >
                    WordPress
                  </strong>
                  , but my expertise is strongest in custom web development.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
                    <Button
                      className={cn(
                        "text-[color:var(--primary-foreground)]",
                        "bg-[color:var(--color-accent-cyan)]",
                        "hover:brightness-110 focus-visible:ring-2 focus-visible:ring-[color:var(--color-accent-cyan)]",
                      )}
                      style={{
                        boxShadow: "0 0 24px color-mix(in oklch, var(--color-accent-cyan) 30%, transparent)",
                      }}
                    >
                      Download Resume
                    </Button>
                  </motion.div>

                  <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
                    <Button
                      variant="outline"
                      className={cn(
                        "border-[color:var(--color-accent-cyan)] text-[color:var(--color-accent-cyan)]",
                        "hover:bg-[color:var(--color-accent-cyan)] hover:text-[color:var(--primary-foreground)]",
                        "focus-visible:ring-2 focus-visible:ring-[color:var(--color-accent-cyan)]",
                      )}
                      style={{
                        boxShadow: "0 0 18px color-mix(in oklch, var(--color-accent-cyan) 25%, transparent)",
                      }}
                    >
                      Contact Me
                    </Button>
                  </motion.div>
                </div>
              </Card>
              <div
                className="pointer-events-none absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  boxShadow:
                    "0 0 36px 2px color-mix(in oklch, var(--color-accent-cyan) 35%, transparent), 0 0 60px 4px color-mix(in oklch, var(--color-accent-magenta) 25%, transparent)",
                }}
              />
            </div>
          </motion.div>
        </div>

        <motion.div
          className="mt-10 grid gap-6 md:gap-8 md:grid-cols-3"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          variants={{
            hidden: { opacity: 0 },
            show: {
              opacity: 1,
              transition: { staggerChildren: 0.18, delayChildren: 0.05 },
            },
          }}
        >
          {[
            {
              title: "Experience",
              items: [
                "3+ years custom web dev",
                "Frontend: Next.js, Tailwind, shadcn/ui",
                "Backend: API routes & server actions",
              ],
            },
            {
              title: "Education",
              items: [
                "B.S. Computer Science (in progress/complete)",
                "Self-taught projects & open-source",
                "Continuous learning in modern stacks",
              ],
            },
            {
              title: "Skills",
              items: ["Next.js, React, TypeScript", "Tailwind, Framer Motion", "Three.js (R3F)"],
            },
          ].map((card, idx) => (
            <motion.div
              key={card.title}
              variants={{
                hidden: { opacity: 0, y: 14 },
                show: { opacity: 1, y: 0 },
              }}
            >
              <div className="group relative rounded-xl p-[1px] bg-[linear-gradient(140deg,var(--color-accent-cyan),transparent_45%),linear-gradient(325deg,var(--color-accent-magenta),transparent_45%)]">
                <Card
                  className={cn(
                    "rounded-[calc(var(--radius-lg))] bg-card/20 backdrop-blur-md border",
                    "border-[color-mix(in oklch,var(--color-accent-cyan) 18%,var(--color-border))]",
                    "p-5 md:p-6 h-full",
                  )}
                  style={{
                    boxShadow: "0 0 22px color-mix(in oklch, var(--color-accent-cyan) 14%, transparent)",
                  }}
                >
                  <h3
                    className="text-lg font-semibold"
                    style={{
                      color: "var(--color-accent-cyan)",
                      textShadow: "0 0 10px color-mix(in oklch, var(--color-accent-cyan) 35%, transparent)",
                    }}
                  >
                    {card.title}
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm leading-relaxed">
                    {card.items.map((it) => (
                      <li key={it} className="text-muted-foreground">
                        {it}
                      </li>
                    ))}
                  </ul>
                </Card>
                <div
                  className="pointer-events-none absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    boxShadow:
                      "0 0 30px 2px color-mix(in oklch, var(--color-accent-cyan) 30%, transparent), 0 0 48px 3px color-mix(in oklch, var(--color-accent-magenta) 20%, transparent)",
                  }}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
