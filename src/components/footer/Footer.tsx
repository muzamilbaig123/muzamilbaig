"use client"

import type React from "react"

import Link from "next/link"
import { motion, useInView } from "framer-motion"
import { useRef, useCallback } from "react"
import { FooterCanvas } from "./footer-canvas"
import { Github, Linkedin, Twitter, Instagram, ArrowUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const nav = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
]

const socials = [
  { href: "https://github.com/", label: "GitHub", Icon: Github },
  { href: "https://www.linkedin.com/", label: "LinkedIn", Icon: Linkedin },
  { href: "https://twitter.com/", label: "Twitter/X", Icon: Twitter },
  { href: "https://instagram.com/", label: "Instagram", Icon: Instagram },
]

export function Footer() {
  const sectionRef = useRef<HTMLDivElement | null>(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" })

  const toTop = useCallback(() => {
    const hero = document.getElementById("hero")
    if (hero) {
      hero.scrollIntoView({ behavior: "smooth", block: "start" })
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" })
    }
  }, [])

  return (
    <footer
      ref={sectionRef}
      style={
        {
          "--neon": "#22d3ee",
          "--tint": "rgba(34, 211, 238, 0.25)",
          backgroundColor: "#0A0A0A",
        } as React.CSSProperties
      }
      className="relative overflow-hidden"
      aria-labelledby="footer-heading"
    >
      {/* Neon divider with glow */}
      <div className="h-px w-full bg-[color:var(--neon)]" style={{ filter: "drop-shadow(0 0 12px var(--neon))" }} />

      {/* Three.js animated background */}
      <FooterCanvas />

      {/* Content container */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={isInView ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="relative"
      >
        <div className="mx-auto max-w-6xl px-6 py-10 md:py-14">
          <h2 id="footer-heading" className="sr-only">
            Site footer
          </h2>

          {/* Top row: Logo/Name - Links - Socials */}
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            {/* Left: Name/Tagline */}
            <div className="flex flex-col gap-1">
              <div className="text-xl font-semibold tracking-tight text-foreground">
                {/* Replace with your logo if available */}
                Your Name
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">{"Building modern web experiences"}</p>
            </div>

            {/* Center: Quick Links */}
            <nav aria-label="Quick links">
              <ul className="flex flex-wrap items-center justify-start gap-5 text-sm">
                {nav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={cn(
                        "relative text-foreground/90 hover:text-foreground transition-colors",
                        // underline animation
                        'after:content-[""] after:absolute after:left-0 after:-bottom-0.5 after:h-px after:w-full after:origin-left',
                        "after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300",
                        "after:bg-[color:var(--neon)]",
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Right: Social icons */}
            <div className="flex items-center gap-4">
              {socials.map(({ href, label, Icon }) => (
                <Link
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={label}
                  className={cn(
                    "group grid size-9 place-items-center rounded-full transition-transform",
                    "hover:scale-110 focus-visible:scale-110 outline-none",
                  )}
                  style={{ filter: "drop-shadow(0 0 10px var(--tint))" }}
                >
                  <Icon
                    className="size-5 text-foreground group-hover:text-[color:var(--neon)] transition-colors"
                    style={{ filter: "drop-shadow(0 0 8px var(--neon))" }}
                  />
                </Link>
              ))}
            </div>
          </div>

          {/* Bottom row */}
          <div className="mt-10 flex items-center justify-between gap-4">
            <p className="text-xs text-muted-foreground">{"© 2025 Your Name. Built with Next.js, Three.js & ❤️"}</p>

            <Button
              onClick={toTop}
              aria-label="Back to top"
              variant="ghost"
              className={cn(
                "relative size-10 rounded-full",
                "border border-[color:var(--neon)]",
                "hover:bg-[color:var(--neon)] hover:text-black",
                "transition-all",
                "hover:rotate-6",
              )}
              style={{ boxShadow: "0 0 18px var(--tint) inset, 0 0 12px var(--tint)" }}
            >
              <ArrowUp className="size-4" />
            </Button>
          </div>
        </div>
      </motion.div>
    </footer>
  )
}
