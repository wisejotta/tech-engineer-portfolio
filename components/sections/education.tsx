"use client"

import { motion } from "framer-motion"
import { AnimatedSection, StaggerContainer, StaggerItem } from "@/components/ui/animated-section"
import { GraduationCap, BookOpen, Calendar, Award, BadgeCheck, ExternalLink } from "lucide-react"
import type { EducationItem } from "@/lib/portfolio-types"

// Certifications and badges data from CV
const certifications = [
  {
    name: "AWS Cloud Practitioner Training",
    issuer: "AWS Skill Builder, Cape Town",
    date: "2026",
    credentialUrl: "https://explore.skillbuilder.aws/learn/course/134/cloud-practitioner-essentials",
    icon: "aws",
  },
  {
    name: "AWS AI Practitioner Training",
    issuer: "AWS Skill Builder, Cape Town",
    date: "2026",
    credentialUrl: "https://explore.skillbuilder.aws/learn",
    icon: "aws",
  },
  {
    name: "DevOps Foundations",
    issuer: "LinkedIn Learning",
    date: "2025",
    credentialUrl: "https://www.linkedin.com/learning/",
    icon: "linkedin",
  },
  {
    name: "Agile Software Development",
    issuer: "LinkedIn Learning",
    date: "2025",
    credentialUrl: "https://www.linkedin.com/learning/",
    icon: "linkedin",
  },
  {
    name: "Certified Chaplain (Firefighting & First Aid)",
    issuer: "IEPAMEC Brazil",
    date: "2019",
    credentialUrl: "#",
    icon: "certificate",
  },
]

const badges = [
  { name: "React", color: "from-cyan-500 to-cyan-700" },
  { name: "TypeScript", color: "from-blue-500 to-blue-700" },
  { name: "Node.js", color: "from-green-500 to-green-700" },
  { name: "PostgreSQL", color: "from-indigo-500 to-indigo-700" },
  { name: "Supabase", color: "from-emerald-500 to-emerald-700" },
  { name: "RBAC / RLS", color: "from-red-500 to-red-700" },
  { name: "JWT Auth", color: "from-orange-500 to-orange-700" },
  { name: "System Design", color: "from-purple-500 to-purple-700" },
  { name: "API Design", color: "from-rose-500 to-rose-700" },
  { name: "HubSpot CMS", color: "from-amber-500 to-amber-700" },
  { name: "WordPress", color: "from-sky-500 to-sky-700" },
  { name: "Git", color: "from-gray-600 to-gray-800" },
]

const moduleSeeds: Record<string, string[]> = {
  "Advanced Diploma in ICT": [
    "Advanced Programming",
    "Software Architecture",
    "Distributed Systems",
    "Cloud Application Development",
    "Project Management for ICT",
    "Capstone System Design",
  ],
  "Diploma in IT": [
    "Programming Fundamentals",
    "Object-Oriented Design",
    "Database Design & SQL",
    "Web Development",
    "Systems Analysis",
    "Agile Team Collaboration",
  ],
  "Higher Certificate": [
    "Business Communication",
    "Business Operations",
    "Project Coordination",
    "Entrepreneurship Basics",
    "Professional Practice",
    "Customer Relationship Management",
  ],
}

function EducationCard({ item }: { item: EducationItem }) {
  const modules = moduleSeeds[item.degree] ?? ["Software Engineering Foundations", "Professional Practice"]

  return (
    <StaggerItem>
      <motion.article
        className="group h-full [perspective:1200px]"
        whileHover={{ y: -4 }}
      >
        <div className="relative h-full min-h-[340px] rounded-xl [transform-style:preserve-3d] transition-transform duration-700 group-hover:[transform:rotateY(180deg)]">
          <div className="glass absolute inset-0 rounded-xl border border-border/30 p-6 [backface-visibility:hidden]">
            <div className="flex items-start justify-between gap-4 mb-4">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 text-primary text-sm font-medium">
                  <GraduationCap className="w-4 h-4" />
                  {item.degree}
                </div>
                <h3 className="text-xl font-semibold">{item.major}</h3>
              </div>
              <div className="text-sm text-muted-foreground inline-flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                {item.period}
              </div>
            </div>

            <div className="inline-flex items-center gap-2 text-foreground/90 mb-4">
              <BookOpen className="w-4 h-4 text-primary" />
              <span>{item.university}</span>
            </div>

            <ul className="space-y-2 text-sm text-muted-foreground">
              {item.highlights.map((point) => (
                <li key={point} className="flex gap-2 items-start">
                  <span className="text-primary mt-1">-</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="glass absolute inset-0 rounded-xl border border-primary/30 p-6 [transform:rotateY(180deg)] [backface-visibility:hidden]">
            <h4 className="text-lg font-semibold text-foreground mb-1">Seed Modules</h4>
            <p className="text-sm text-muted-foreground mb-4">
              Core modules that shaped this qualification and practical delivery.
            </p>
            <ul className="grid grid-cols-1 gap-2 text-sm">
              {modules.map((module) => (
                <li
                  key={module}
                  className="rounded-md border border-border/40 bg-card/80 px-3 py-2 text-foreground/90"
                >
                  {module}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </motion.article>
    </StaggerItem>
  )
}

function CertificationCard({ cert, index }: { cert: typeof certifications[0]; index: number }) {
  return (
    <StaggerItem>
      <motion.a
        href={cert.credentialUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="glass p-4 rounded-xl border border-border/30 hover:border-primary/30 transition-all flex items-center gap-4 group"
        whileHover={{ scale: 1.02, x: 4 }}
      >
        <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
          <Award className="w-6 h-6 text-primary" />
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="font-semibold text-foreground truncate group-hover:text-primary transition-colors">
            {cert.name}
          </h4>
          <p className="text-sm text-muted-foreground">{cert.issuer}</p>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground shrink-0">
          <span>{cert.date}</span>
          <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
      </motion.a>
    </StaggerItem>
  )
}

function BadgeItem({ badge, index }: { badge: typeof badges[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.05, type: "spring", stiffness: 200 }}
      viewport={{ once: true }}
      className="group"
    >
      <div className={`px-4 py-2 rounded-full bg-gradient-to-r ${badge.color} text-white text-sm font-medium inline-flex items-center gap-2 shadow-lg shadow-black/20 hover:shadow-xl hover:scale-105 transition-all cursor-default`}>
        <BadgeCheck className="w-4 h-4" />
        {badge.name}
      </div>
    </motion.div>
  )
}

export function Education({ education }: { education: EducationItem[] }) {
  return (
    <section id="education" className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <AnimatedSection>
          <div className="flex items-center gap-4 mb-4">
            <span className="text-primary font-mono text-sm">03</span>
            <div className="h-px flex-1 bg-border/50" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Education</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mb-16">
            Academic background, certifications, and continuous learning focused on building strong software engineering foundations.
          </p>
        </AnimatedSection>

        {/* Education Cards */}
        <div className="mb-20">
          <AnimatedSection>
            <h3 className="text-2xl font-semibold mb-8 flex items-center gap-3">
              <GraduationCap className="w-6 h-6 text-primary" />
              Academic Background
            </h3>
          </AnimatedSection>
          
          <StaggerContainer className="grid md:grid-cols-2 gap-6" staggerDelay={0.12}>
            {education.map((item) => (
              <EducationCard key={`${item.degree}-${item.university}`} item={item} />
            ))}
          </StaggerContainer>
        </div>

        {/* Certifications Section */}
        <div className="mb-20">
          <AnimatedSection>
            <h3 className="text-2xl font-semibold mb-8 flex items-center gap-3">
              <Award className="w-6 h-6 text-primary" />
              Certifications
            </h3>
          </AnimatedSection>
          
          <StaggerContainer className="grid sm:grid-cols-2 gap-4" staggerDelay={0.1}>
            {certifications.map((cert, index) => (
              <CertificationCard key={cert.name} cert={cert} index={index} />
            ))}
          </StaggerContainer>
        </div>

        {/* Badges Section */}
        <div>
          <AnimatedSection>
            <h3 className="text-2xl font-semibold mb-8 flex items-center gap-3">
              <BadgeCheck className="w-6 h-6 text-primary" />
              Skills & Expertise Badges
            </h3>
          </AnimatedSection>
          
          <motion.div 
            className="flex flex-wrap gap-3"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {badges.map((badge, index) => (
              <BadgeItem key={badge.name} badge={badge} index={index} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
