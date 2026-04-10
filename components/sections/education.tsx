"use client"

import { motion } from "framer-motion"
import { AnimatedSection, StaggerContainer, StaggerItem } from "@/components/ui/animated-section"
import { GraduationCap, BookOpen, Calendar } from "lucide-react"
import type { EducationItem } from "@/lib/portfolio-types"

export function Education({ education }: { education: EducationItem[] }) {

const education = [
  {
    degree: "Diploma in Information Technology",
    major: "Software Engineering",
    university: "Cape Peninsula University of Technology",
    period: "2018 - 2020",
    highlights: [
      "Built full-stack coursework projects with relational databases and REST APIs",
      "Focused on software architecture, OOP, and systems analysis",
      "Collaborated in agile team projects with version control best practices",
    ],
  },
  {
    degree: "Professional Certification Track",
    major: "Cloud & Modern Web Development",
    university: "AWS Training / Online Professional Programs",
    period: "2021 - Present",
    highlights: [
      "Advanced practical coursework in cloud deployment and scalability",
      "Continuous learning in security-first engineering practices",
      "Hands-on specialization in modern TypeScript and backend service design",
    ],
  },
]

export function Education() {
  return (
    <section id="education" className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection>
          <div className="flex items-center gap-4 mb-4">
            <span className="text-primary font-mono text-sm">03</span>
            <div className="h-px flex-1 bg-border/50" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Education</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mb-16">
            Academic background and structured learning focused on building strong software engineering foundations.
          </p>
        </AnimatedSection>

        <StaggerContainer className="grid md:grid-cols-2 gap-6" staggerDelay={0.12}>
          {education.map((item) => (
            <StaggerItem key={`${item.degree}-${item.university}`}>
              <motion.article
                className="glass p-6 rounded-xl border border-border/30 hover:border-primary/30 transition-colors h-full"
                whileHover={{ y: -4 }}
              >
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
              </motion.article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}
