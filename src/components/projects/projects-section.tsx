"use client"

import { motion } from "framer-motion"
import { ProjectCard } from "./project-card"
import { BackgroundFX } from "./background-fx"

type Project = {
  title: string
  description: string
  image: string
  tech: string[]
  live?: string
  github?: string
}

const projects: Project[] = [
  {
    title: "Neon Commerce",
    description: "Headless e-commerce storefront with blazing-fast Next.js pages and smart caching.",
    image: "/ecommerce-ui-mockup.jpg",
    tech: ["Next.js", "Tailwind", "Stripe", "SWR"],
    live: "#",
    github: "#",
  },
  {
    title: "AI Notes",
    description: "Summarize, tag, and search notes with on-device embeddings and RAG.",
    image: "/ai-notes-dashboard.jpg",
    tech: ["Next.js", "AI SDK", "Supabase", "OpenAI"],
    live: "#",
    github: "#",
  },
  {
    title: "Motion Studio",
    description: "Micro-interactions and animations library built on Framer Motion + shadcn/ui.",
    image: "/motion-components-gallery.jpg",
    tech: ["Framer Motion", "shadcn/ui", "TypeScript"],
    live: "#",
    github: "#",
  },
  {
    title: "Data Viz Kit",
    description: "Composable charts with Recharts and shadcn/ui tokens.",
    image: "/data-visualization-dashboard.png",
    tech: ["Recharts", "shadcn/ui", "Next.js"],
    live: "#",
    github: "#",
  },
  {
    title: "3D Playground",
    description: "Interactive 3D scenes and physics with React Three Fiber + drei.",
    image: "/3d-scene-mockup.jpg",
    tech: ["R3F", "drei", "Three.js"],
    live: "#",
    github: "#",
  },
  {
    title: "Portfolio v3",
    description: "Futuristic dark-mode personal portfolio with neon accents.",
    image: "/portfolio-landing-mockup.jpg",
    tech: ["Next.js", "Tailwind", "Framer Motion"],
    live: "#",
    github: "#",
  },
]

export function ProjectsSection() {
  return (
    <section className="relative w-full min-h-screen py-16 md:py-24 bg-[var(--color-projects-bg)] overflow-hidden">
      <BackgroundFX />

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6">
        <motion.h2
          className="text-3xl md:text-5xl font-semibold text-balance bg-gradient-to-r from-(--color-brand-primary) to-(--color-brand-accent) bg-clip-text text-transparent drop-shadow"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ type: "spring", stiffness: 120, damping: 18 }}
        >
          My Projects
        </motion.h2>

        <motion.div
          className="mt-10 md:mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.12 } },
          }}
        >
          {projects.map((p, idx) => (
            <ProjectCard
              key={p.title}
              index={idx}
              title={p.title}
              description={p.description}
              image={p.image}
              tech={p.tech}
              live={p.live}
              github={p.github}
            />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
