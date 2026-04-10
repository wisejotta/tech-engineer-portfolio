"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import { AnimatedSection, StaggerContainer, StaggerItem } from "@/components/ui/animated-section"
import { Briefcase, Calendar, MapPin, ExternalLink } from "lucide-react"

const experiences = [
  {
    role: "Staff Software Engineer",
    company: "Fortune 500 Tech",
    location: "San Francisco, CA",
    period: "2022 - Present",
    description: "Technical lead for platform engineering, driving architecture decisions across a $50M+ product portfolio. Own the technical roadmap for distributed systems serving 10M+ users.",
    achievements: [
      "Architected event-driven platform reducing system latency by 70%",
      "Led team of 8 engineers delivering $15M in annual cost savings",
      "Established engineering standards adopted across 40+ teams",
    ],
    technologies: ["Go", "Kubernetes", "AWS", "Kafka", "PostgreSQL"],
    link: "#",
  },
  {
    role: "Senior Software Engineer",
    company: "High-Growth Fintech",
    location: "New York, NY",
    period: "2020 - 2022",
    description: "Core infrastructure engineer building payment systems processing billions in transaction volume. Led security initiatives and compliance automation.",
    achievements: [
      "Built payment orchestration layer handling $2B+ annually",
      "Achieved SOC 2 Type II certification, reducing audit time by 60%",
      "Designed real-time fraud detection system with 99.7% accuracy",
    ],
    technologies: ["TypeScript", "Node.js", "PostgreSQL", "Redis", "Stripe"],
    link: "#",
  },
  {
    role: "Software Engineer",
    company: "Enterprise SaaS",
    location: "Remote",
    period: "2018 - 2020",
    description: "Full-stack engineer on B2B collaboration platform. Owned end-to-end feature development from architecture to deployment.",
    achievements: [
      "Shipped core collaboration features used by 500+ enterprise clients",
      "Reduced page load times by 65% through performance optimization",
      "Built GraphQL API layer serving 1M+ daily requests",
    ],
    technologies: ["React", "TypeScript", "GraphQL", "Python", "MongoDB"],
    link: "#",
  },
]

const principles = [
  {
    number: "01",
    title: "Systems Thinking",
    description: "I approach every problem by understanding the entire system - from user needs to infrastructure constraints. Great solutions emerge from holistic analysis.",
  },
  {
    number: "02",
    title: "Ship with Confidence",
    description: "Rigorous testing, observability, and gradual rollouts aren&apos;t overhead - they&apos;re how you move fast without breaking things in production.",
  },
  {
    number: "03",
    title: "Simplify Ruthlessly",
    description: "The best code is the code you don&apos;t write. I optimize for maintainability and clarity over clever solutions that only their author understands.",
  },
  {
    number: "04",
    title: "Multiply Impact",
    description: "Building platforms, mentoring engineers, and establishing patterns that scale across teams creates leverage far beyond individual contributions.",
  },
]

function ExperienceCard({ experience, index }: { experience: typeof experiences[0]; index: number }) {
  return (
    <StaggerItem>
      <motion.article
        className="relative pl-8 pb-12 last:pb-0"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        {/* Timeline line */}
        <div className="absolute left-0 top-0 bottom-0 w-px bg-border/50">
          <motion.div
            className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-primary border-4 border-background"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            viewport={{ once: true }}
          />
        </div>
        
        {/* Content */}
        <motion.div
          className="glass p-6 rounded-xl hover:border-primary/30 transition-colors"
          whileHover={{ x: 4 }}
        >
          <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-1">{experience.role}</h3>
              <div className="flex items-center gap-2 text-primary">
                <Briefcase className="w-4 h-4" />
                <span className="font-medium">{experience.company}</span>
                {experience.link && (
                  <a href={experience.link} className="hover:text-foreground transition-colors">
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>
            <div className="text-sm text-muted-foreground space-y-1">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>{experience.period}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>{experience.location}</span>
              </div>
            </div>
          </div>
          
          <p className="text-muted-foreground leading-relaxed mb-4">
            {experience.description}
          </p>
          
          <ul className="space-y-2 mb-4">
            {experience.achievements.map((achievement, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.1 }}
                viewport={{ once: true }}
                className="flex items-start gap-2 text-sm text-foreground/80"
              >
                <span className="text-primary mt-1">-</span>
                {achievement}
              </motion.li>
            ))}
          </ul>
          
          <div className="flex flex-wrap gap-2">
            {experience.technologies.map((tech) => (
              <span
                key={tech}
                className="px-2 py-1 text-xs font-mono bg-secondary/50 text-muted-foreground rounded"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </motion.article>
    </StaggerItem>
  )
}

function PrincipleCard({ principle, index }: { principle: typeof principles[0]; index: number }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })
  
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0])
  const y = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [50, 0, 0, -50])
  
  return (
    <motion.div
      ref={ref}
      style={{ opacity, y }}
      className="py-8"
    >
      <div className="flex items-start gap-6">
        <span className="text-6xl font-bold text-primary/20 font-mono">{principle.number}</span>
        <div>
          <h4 className="text-2xl font-semibold text-foreground mb-2">{principle.title}</h4>
          <p className="text-muted-foreground leading-relaxed max-w-xl">{principle.description}</p>
        </div>
      </div>
    </motion.div>
  )
}

export function Experience() {
  return (
    <section id="experience" className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection>
          <div className="flex items-center gap-4 mb-4">
            <span className="text-primary font-mono text-sm">03</span>
            <div className="h-px flex-1 bg-border/50" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Experience & Process</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mb-16">
            My professional journey and the principles that guide how I approach 
            building software systems.
          </p>
        </AnimatedSection>
        
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Experience timeline */}
          <div>
            <AnimatedSection>
              <h3 className="text-2xl font-semibold mb-8 flex items-center gap-3">
                <Briefcase className="w-6 h-6 text-primary" />
                Work History
              </h3>
            </AnimatedSection>
            
            <StaggerContainer staggerDelay={0.2}>
              {experiences.map((experience, index) => (
                <ExperienceCard key={experience.company} experience={experience} index={index} />
              ))}
            </StaggerContainer>
          </div>
          
          {/* Principles - sticky scroll */}
          <div className="lg:sticky lg:top-32 lg:self-start">
            <AnimatedSection>
              <h3 className="text-2xl font-semibold mb-8">Engineering Principles</h3>
            </AnimatedSection>
            
            <div className="space-y-4">
              {principles.map((principle, index) => (
                <PrincipleCard key={principle.number} principle={principle} index={index} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
