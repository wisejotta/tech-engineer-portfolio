"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import { AnimatedSection, StaggerContainer, StaggerItem } from "@/components/ui/animated-section"
import { Briefcase, Calendar, MapPin, ExternalLink } from "lucide-react"

const experiences = [
  {
    role: "Senior Software Engineer",
    company: "Tech Corporation",
    location: "San Francisco, CA",
    period: "2022 - Present",
    description: "Leading the development of cloud-native applications and microservices architecture. Mentoring junior engineers and driving technical decisions.",
    achievements: [
      "Reduced API response times by 60% through optimization",
      "Led migration to microservices, improving scalability",
      "Implemented CI/CD pipelines reducing deployment time by 75%",
    ],
    technologies: ["React", "Node.js", "AWS", "Kubernetes"],
    link: "#",
  },
  {
    role: "Full Stack Developer",
    company: "Startup Inc",
    location: "New York, NY",
    period: "2020 - 2022",
    description: "Built and maintained multiple customer-facing applications. Collaborated closely with design and product teams to deliver features.",
    achievements: [
      "Developed real-time collaboration features used by 50k+ users",
      "Built payment processing system handling $2M+ monthly",
      "Improved test coverage from 40% to 90%",
    ],
    technologies: ["Next.js", "PostgreSQL", "Redis", "Stripe"],
    link: "#",
  },
  {
    role: "Software Developer",
    company: "Digital Agency",
    location: "Remote",
    period: "2018 - 2020",
    description: "Delivered high-quality web applications for clients across various industries. Focused on performance and user experience.",
    achievements: [
      "Shipped 20+ client projects with 98% satisfaction rate",
      "Introduced TypeScript, reducing runtime errors by 40%",
      "Built reusable component library used across projects",
    ],
    technologies: ["React", "TypeScript", "GraphQL", "MongoDB"],
    link: "#",
  },
]

const principles = [
  {
    number: "01",
    title: "Architecture First",
    description: "Every project starts with understanding the problem domain and designing a scalable architecture. Good foundations enable faster iteration.",
  },
  {
    number: "02",
    title: "Code Quality",
    description: "Clean, tested, documented code is not optional. It's the foundation of maintainable systems that can evolve over time.",
  },
  {
    number: "03",
    title: "User-Centered",
    description: "Technology serves people. Every technical decision should ultimately improve the experience for end users.",
  },
  {
    number: "04",
    title: "Continuous Learning",
    description: "The field evolves rapidly. Staying current with best practices and new technologies is essential for delivering value.",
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
