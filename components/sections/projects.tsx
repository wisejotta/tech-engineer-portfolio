"use client"

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion"
import { ArrowUpRight, Github } from "lucide-react"
import Link from "next/link"
import { AnimatedSection, StaggerContainer, StaggerItem } from "@/components/ui/animated-section"
import type { Project } from "@/lib/portfolio-types"

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  
  const mouseXSpring = useSpring(x)
  const mouseYSpring = useSpring(y)
  
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["5deg", "-5deg"])
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-5deg", "5deg"])
  
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const width = rect.width
    const height = rect.height
    const mouseX = e.clientX - rect.left
    const mouseY = e.clientY - rect.top
    x.set((mouseX / width) - 0.5)
    y.set((mouseY / height) - 0.5)
  }
  
  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }
  
  return (
    <StaggerItem>
      <motion.article
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className={`group relative rounded-2xl overflow-hidden bg-card border border-border/50 hover:border-primary/30 transition-colors ${
          project.featured ? "md:col-span-2 md:row-span-2" : ""
        }`}
      >
        {/* Glow effect on hover */}
        <motion.div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: "radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), var(--primary) 0%, transparent 40%)",
            opacity: 0.1,
          }}
        />
        
        {/* Project image */}
        <div className={`relative overflow-hidden bg-secondary/30 ${project.featured ? "aspect-[16/10]" : "aspect-video"}`}>
          <motion.img
            src={project.image}
            alt={`${project.title} screenshot`}
            className="absolute inset-0 w-full h-full object-cover"
            initial={{ scale: 1 }}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.6 }}
          />
          {/* Project number overlay */}
          <div className="absolute top-4 left-4 px-3 py-1 bg-background/80 backdrop-blur-sm rounded-full border border-border/50">
            <span className="text-sm font-mono text-primary">{String(index + 1).padStart(2, "0")}</span>
          </div>
          
          {/* Hover overlay */}
          <motion.div
            className="absolute inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity"
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
          >
            {project.title.includes("Audazes") ? (
              <Link
                href="/work/audazes"
                className="p-3 rounded-full bg-primary text-primary-foreground"
                aria-label="Explore Audazes case study"
              >
                <ArrowUpRight className="w-5 h-5" />
              </Link>
            ) : (
              <motion.a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-primary text-primary-foreground"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                aria-label="View live project"
              >
                <ArrowUpRight className="w-5 h-5" />
              </motion.a>
            )}
            {project.github && (
              <motion.a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-secondary text-secondary-foreground"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                aria-label="View on GitHub"
              >
                <Github className="w-5 h-5" />
              </motion.a>
            )}
          </motion.div>
        </div>
        
        {/* Content */}
        <div className="p-6" style={{ transform: "translateZ(20px)" }}>
          <div className="flex items-start justify-between mb-3">
            <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
              {project.title}
            </h3>
            <motion.div
              className="text-muted-foreground group-hover:text-primary transition-colors"
              initial={{ x: 0, y: 0 }}
              whileHover={{ x: 4, y: -4 }}
            >
              <ArrowUpRight className="w-5 h-5" />
            </motion.div>
          </div>
          
          <p className="text-muted-foreground text-sm leading-relaxed mb-4">
            {project.description}
          </p>
          
          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-1 text-xs font-mono bg-secondary/50 text-muted-foreground rounded border border-border/30"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </motion.article>
    </StaggerItem>
  )
}

export function Projects({ projects }: { projects: Project[] }) {
  return (
    <section id="work" className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection>
          <div className="flex items-center gap-4 mb-4">
            <span className="text-primary font-mono text-sm">01</span>
            <div className="h-px flex-1 bg-border/50" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Selected Work</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mb-4">
            Selected systems that demonstrate how I approach architecture, data, security, workflows, and production delivery. Explore the work, then inspect the evidence.
          </p>
          <p className="text-muted-foreground/70 text-sm max-w-2xl mb-16">
            Images shown on these project cards are representative previews for context and may not reflect the current live interfaces.
          </p>
        </AnimatedSection>
        
        <StaggerContainer
          className="grid md:grid-cols-2 gap-6"
          staggerDelay={0.15}
        >
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}
