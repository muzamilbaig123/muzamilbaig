"use client"

import type React from "react"

import Image from "next/image"
import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useRef } from "react"
import { cn } from "@/lib/utils"

type Props = {
  index: number
  title: string
  description: string
  image: string
  tech: string[]
  live?: string
  github?: string
}

export function ProjectCard({ index, title, description, image, tech, live, github }: Props) {
  const cardRef = useRef<HTMLDivElement | null>(null)

  function onPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    const el = cardRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    const rotX = (py - 0.5) * -8
    const rotY = (px - 0.5) * 8
    el.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateZ(0)`
  }

  function onPointerLeave() {
    const el = cardRef.current
    if (!el) return
    el.style.transform = `perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0)`
  }

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 28 },
        show: {
          opacity: 1,
          y: 0,
          transition: { type: "spring", stiffness: 120, damping: 18, delay: index * 0.02 },
        },
      }}
    >
      <Card
        className={cn(
          // glassmorphism surface and border using tokens
          "relative overflow-hidden bg-(--color-glass) border border-(--color-glass-border)",
          // neon glow on hover
          "transition-shadow duration-300",
          "hover:shadow-[0_0_0_1px_var(--color-glass-border),0_0_24px_2px_var(--color-brand-primary),0_0_48px_8px_var(--color-brand-accent)]",
        )}
      >
        <div
          ref={cardRef}
          onPointerMove={onPointerMove}
          onPointerLeave={onPointerLeave}
          className="h-full will-change-transform"
        >
          <CardHeader className="p-0">
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image
                src={image || "/placeholder.svg"}
                alt={title}
                fill
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                priority={index < 2}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[color:rgb(0_0_0_/0.35)] to-transparent pointer-events-none" />
            </div>
          </CardHeader>

          <CardContent className="p-5 md:p-6">
            <CardTitle className="text-lg md:text-xl">{title}</CardTitle>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>

            <div className="mt-3.5 flex flex-wrap gap-2">
              {tech.map((t) => (
                <Badge
                  key={t}
                  variant="secondary"
                  className="bg-transparent border border-(--color-glass-border) text-foreground"
                >
                  {t}
                </Badge>
              ))}
            </div>

            <div className="mt-5 flex items-center gap-3">
              {live && (
                <Button
                  asChild
                  variant="outline"
                  className="border-(--color-brand-primary) text-foreground hover:bg-(--color-brand-primary)/10 bg-transparent"
                >
                  <a href={live} target="_blank" rel="noreferrer noopener">
                    View Live
                  </a>
                </Button>
              )}
              {github && (
                <Button
                  asChild
                  variant="outline"
                  className="border-(--color-brand-accent) text-foreground hover:bg-(--color-brand-accent)/10 bg-transparent"
                >
                  <a href={github} target="_blank" rel="noreferrer noopener">
                    GitHub
                  </a>
                </Button>
              )}
            </div>
          </CardContent>
        </div>
      </Card>
    </motion.div>
  )
}
