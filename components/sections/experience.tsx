"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import { AnimatedSection, StaggerContainer, StaggerItem } from "@/components/ui/animated-section"
import { Briefcase, Calendar, MapPin, ExternalLink } from "lucide-react"

const experiences = [
  {
    role: "Founder & Lead Developer",
    company: "Audazes Security",
    location: "South Africa / Remote",
    period: "2023 - Present",
    description: "Founded and built a comprehensive security operations and asset management platform. Leading full product development from architecture to deployment, serving enterprise security clients.",
    achievements: [
      "Architected real-time security monitoring with WebSocket-based alerts",
      "Built GPS-integrated asset tracking serving multiple client sites",
      "Implemented role-based access control and audit logging for compliance",
    ],
    technologies: ["React", "Node.js", "PostgreSQL", "WebSockets", "AWS"],
    link: "https://audazes.vip",
  },
  {
    role: "Technical Lead",
    company: "GoodMove Transport",
    location: "Cape Town, South Africa",
    period: "2022 - Present",
    description: "Designed and developed a transport logistics platform serving companies, churches, and event organizers. End-to-end ownership from booking system to fleet management.",
    achievements: [
      "Built automated booking and dispatch system processing 100s of monthly requests",
      "Integrated Google Maps API for route optimization and real-time tracking",
      "Implemented payment processing with Stripe for seamless transactions",
    ],
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Google Maps API", "Stripe"],
    link: "https://goodmove.co.za",
  },
  {
    role: "Full Stack Developer",
    company: "ABC Academy",
    location: "South Africa",
    period: "2021 - Present",
    description: "Built a learning management system focused on digital IT skill development. Created interactive course delivery, progress tracking, and certification workflows.",
    achievements: [
      "Developed video streaming infrastructure for course content delivery",
      "Built gamified progress system with achievements and certifications",
      "Created admin dashboard for content management and student analytics",
    ],
    technologies: ["React", "Node.js", "MongoDB", "Video Streaming", "REST API"],
    link: "https://abc-academy.co.za",
  },
  {
    role: "Freelance WordPress Developer",
    company: "Fiverr",
    location: "Remote / Global",
    period: "2019 - Present",
    description: "Established freelance practice delivering custom WordPress solutions for international clients. Specializing in business websites, e-commerce, and performance optimization.",
    achievements: [
      "Delivered 50+ projects with 5-star client satisfaction rating",
      "Built e-commerce stores generating significant monthly revenue for clients",
      "Optimized sites achieving 90+ Google PageSpeed scores",
    ],
    technologies: ["WordPress", "PHP", "WooCommerce", "Elementor", "SEO"],
    link: "https://fiverr.com/jetrodacosta",
  },
]

const principles = [
  {
    number: "01",
    title: "End-to-End Ownership",
    description: "From initial concept to production deployment, I own the entire lifecycle. This means understanding business requirements, designing architecture, writing code, and ensuring operational excellence.",
  },
  {
    number: "02",
    title: "Build for Scale",
    description: "Every system I architect is designed to grow. Clean abstractions, modular code, and proper infrastructure ensure today&apos;s solution handles tomorrow&apos;s demand.",
  },
  {
    number: "03",
    title: "User-Centered Engineering",
    description: "Technical excellence means nothing if users struggle. I prioritize performance, accessibility, and intuitive interfaces that solve real problems for real people.",
  },
  {
    number: "04",
    title: "Continuous Improvement",
    description: "Technology evolves rapidly. I stay current with industry best practices, emerging technologies, and modern development patterns to deliver cutting-edge solutions.",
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
            <span className="text-primary font-mono text-sm">04</span>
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
