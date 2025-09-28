"use client"

import { cn } from "@/lib/utils"
import ParticlesBackground from "@/components/particles-background"
import styles from "./hero-animations.module.css"

export default function Hero() {
  return (
    <section id="home" className="relative w-full min-h-screen overflow-hidden">
      {/* 3D Background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <ParticlesBackground />
        {/* subtle vignette for depth */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,oklch(0.269_0_0)_0%,transparent_60%)]/40 dark:bg-[radial-gradient(ellipse_at_top,oklch(0.269_0_0)_0%,transparent_60%)]/30" />
      </div>

      <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
          {/* Left: Copy */}
          <div className="text-center md:text-left">
            {/* Name */}
            <h1
              className={cn(
                "text-balance font-sans font-bold leading-tight",
                "text-4xl sm:text-5xl md:text-6xl lg:text-7xl",
              )}
            >
              Muzamil Baig
            </h1>

            {/* Title */}
            <p className="mt-3 text-xl md:text-2xl font-medium text-primary">Full Stack Developer</p>

            {/* Tagline */}
            <p className="mt-4 text-pretty text-base md:text-lg text-muted-foreground">
              I craft fast, scalable web apps with modern stacks and a focus on clean code and great UX.
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row md:justify-start">
              <a
                href="#contact"
                className={cn(
                  "inline-flex items-center justify-center rounded-full",
                  "bg-primary text-primary-foreground",
                  "px-6 py-3 text-sm md:text-base font-medium",
                  "transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60",
                )}
              >
                Contact Me
              </a>
              <a
                href="/resume/MuzamilBaig.pdf"
                download
                className={cn(
                  "inline-flex items-center justify-center rounded-full",
                  "border border-border text-foreground",
                  "px-6 py-3 text-sm md:text-base font-medium",
                  "transition-colors duration-200 hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60",
                )}
              >
                Download Resume
              </a>
            </div>
          </div>

          {/* Right: Profile */}
          <div className="flex justify-center md:justify-end">
            <div
              className={cn(
                "relative h-56 w-56 md:h-72 md:w-72",
                "rounded-full bg-card ring-1 ring-border shadow-xl overflow-hidden",
                "transition-transform duration-300 hover:-translate-y-1",
                styles.float,
              )}
              aria-hidden="false"
            >
              <img src="https://avatars.githubusercontent.com/u/155902157?v=4" alt="Portrait profile photo" className="h-full w-full object-cover" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
