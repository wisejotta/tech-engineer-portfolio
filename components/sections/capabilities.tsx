"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"
import { AnimatedSection, StaggerContainer, StaggerItem } from "@/components/ui/animated-section"
import { 
  Layers, 
  Server, 
  Database, 
  Shield, 
  Rocket,
  Code2,
  Globe,
  Cpu,
  Lock,
  GitBranch
} from "lucide-react"

const capabilities = [
  {
    id: "frontend",
    icon: Layers,
    title: "Frontend Systems",
    description: "Building responsive, performant user interfaces with modern frameworks and state management patterns.",
    technologies: [
      { name: "React", level: 95 },
      { name: "Next.js", level: 90 },
      { name: "TypeScript", level: 92 },
      { name: "Tailwind CSS", level: 95 },
      { name: "Framer Motion", level: 85 },
      { name: "React Query", level: 88 },
    ],
    color: "var(--primary)",
  },
  {
    id: "backend",
    icon: Server,
    title: "Backend Logic",
    description: "Architecting scalable APIs and services with robust error handling and performance optimization.",
    technologies: [
      { name: "Node.js", level: 90 },
      { name: "Express", level: 88 },
      { name: "GraphQL", level: 82 },
      { name: "REST APIs", level: 95 },
      { name: "Python", level: 78 },
      { name: "Go", level: 65 },
    ],
    color: "var(--accent)",
  },
  {
    id: "data",
    icon: Database,
    title: "Data & Persistence",
    description: "Designing efficient data models and implementing reliable storage solutions at scale.",
    technologies: [
      { name: "PostgreSQL", level: 92 },
      { name: "MongoDB", level: 85 },
      { name: "Redis", level: 80 },
      { name: "Prisma", level: 88 },
      { name: "Supabase", level: 85 },
      { name: "Elasticsearch", level: 70 },
    ],
    color: "var(--chart-3)",
  },
  {
    id: "security",
    icon: Shield,
    title: "Security & Auth",
    description: "Implementing secure authentication, authorization, and data protection patterns.",
    technologies: [
      { name: "OAuth 2.0", level: 90 },
      { name: "JWT", level: 92 },
      { name: "RBAC", level: 88 },
      { name: "Encryption", level: 85 },
      { name: "SSO/SAML", level: 75 },
      { name: "Penetration Testing", level: 70 },
    ],
    color: "var(--chart-4)",
  },
  {
    id: "devops",
    icon: Rocket,
    title: "Tooling & Delivery",
    description: "Streamlining development workflows with CI/CD, containerization, and cloud infrastructure.",
    technologies: [
      { name: "Docker", level: 85 },
      { name: "AWS", level: 80 },
      { name: "Vercel", level: 95 },
      { name: "GitHub Actions", level: 88 },
      { name: "Terraform", level: 65 },
      { name: "Kubernetes", level: 60 },
    ],
    color: "var(--chart-5)",
  },
]

function SkillBar({ name, level, delay }: { name: string; level: number; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      transition={{ duration: 0.4, delay }}
      className="space-y-2"
    >
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-foreground">{name}</span>
        <span className="text-xs font-mono text-muted-foreground">{level}%</span>
      </div>
      <div className="h-1.5 bg-secondary/50 rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-primary"
          initial={{ width: 0 }}
          animate={{ width: `${level}%` }}
          transition={{ duration: 0.8, delay: delay + 0.2, ease: "easeOut" }}
        />
      </div>
    </motion.div>
  )
}

export function Capabilities() {
  const [activeCapability, setActiveCapability] = useState(capabilities[0])
  
  return (
    <section id="capabilities" className="py-32 px-6 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent pointer-events-none" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <AnimatedSection>
          <div className="flex items-center gap-4 mb-4">
            <span className="text-primary font-mono text-sm">02</span>
            <div className="h-px flex-1 bg-border/50" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Engineering Capabilities</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mb-16">
            Technologies and patterns I use to build reliable, scalable systems. 
            Each capability is proven through real-world projects.
          </p>
        </AnimatedSection>
        
        <div className="grid lg:grid-cols-5 gap-8">
          {/* Capability tabs */}
          <StaggerContainer className="lg:col-span-2 space-y-2" staggerDelay={0.1}>
            {capabilities.map((capability) => {
              const Icon = capability.icon
              const isActive = activeCapability.id === capability.id
              
              return (
                <StaggerItem key={capability.id}>
                  <motion.button
                    onClick={() => setActiveCapability(capability)}
                    className={`w-full text-left p-4 rounded-xl border transition-all ${
                      isActive
                        ? "bg-primary/10 border-primary/30"
                        : "bg-card/50 border-border/30 hover:border-border"
                    }`}
                    whileHover={{ x: 4 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`p-2 rounded-lg ${
                          isActive ? "bg-primary/20 text-primary" : "bg-secondary/50 text-muted-foreground"
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className={`font-medium truncate ${isActive ? "text-foreground" : "text-muted-foreground"}`}>
                          {capability.title}
                        </h3>
                      </div>
                      {isActive && (
                        <motion.div
                          layoutId="activeIndicator"
                          className="w-1 h-8 bg-primary rounded-full"
                        />
                      )}
                    </div>
                  </motion.button>
                </StaggerItem>
              )
            })}
          </StaggerContainer>
          
          {/* Active capability details */}
          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCapability.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="glass p-8 rounded-2xl h-full"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div 
                    className="p-3 rounded-xl"
                    style={{ background: `color-mix(in oklch, ${activeCapability.color} 20%, transparent)` }}
                  >
                    <activeCapability.icon 
                      className="w-6 h-6" 
                      style={{ color: activeCapability.color }}
                    />
                  </div>
                  <h3 className="text-2xl font-semibold">{activeCapability.title}</h3>
                </div>
                
                <p className="text-muted-foreground leading-relaxed mb-8">
                  {activeCapability.description}
                </p>
                
                <div className="space-y-4">
                  {activeCapability.technologies.map((tech, index) => (
                    <SkillBar
                      key={tech.name}
                      name={tech.name}
                      level={tech.level}
                      delay={index * 0.1}
                    />
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        
        {/* Bottom stats */}
        <AnimatedSection delay={0.3}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 pt-16 border-t border-border/30">
            {[
              { icon: Code2, label: "Lines of Code", value: "500K+" },
              { icon: Globe, label: "Projects Delivered", value: "30+" },
              { icon: Cpu, label: "Systems Designed", value: "15+" },
              { icon: GitBranch, label: "Open Source Contributions", value: "50+" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <stat.icon className="w-6 h-6 mx-auto mb-3 text-primary" />
                <div className="text-3xl font-bold text-foreground mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
