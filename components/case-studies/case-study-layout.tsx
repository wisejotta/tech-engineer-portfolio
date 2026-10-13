"use client"

import { motion } from "framer-motion"
import { AnimatedSection, StaggerContainer, StaggerItem } from "@/components/ui/animated-section"

interface CaseStudyLayoutProps {
  title: string
  subtitle: string
  sections: {
    id: string
    title: string
    children: React.ReactNode
  }[]
}

export function CaseStudyLayout({ title, subtitle, sections }: CaseStudyLayoutProps) {
  return (
    <article className="min-h-screen py-20 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <AnimatedSection className="mb-20">
          <motion.div className="mb-6">
            <span className="text-sm font-mono text-primary/60">Case Study</span>
            <h1 className="text-5xl md:text-6xl font-bold mt-4 mb-4">{title}</h1>
            <p className="text-xl text-muted-foreground max-w-2xl">{subtitle}</p>
          </motion.div>
        </AnimatedSection>

        {/* Sections */}
        {sections.map((section) => (
          <motion.section
            key={section.id}
            id={`section-${section.id}`}
            className="mb-20 scroll-mt-20"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <div className="flex flex-col gap-4 md:flex-row md:gap-8 mb-12">
              <div className="flex-shrink-0 text-sm font-mono text-primary/60 md:w-24">
                {section.id.toUpperCase()}
              </div>
              <div className="flex-1">
                <h2 className="text-3xl font-bold mb-8">{section.title}</h2>
                <div className="prose prose-invert max-w-none">
                  {section.children}
                </div>
              </div>
            </div>
          </motion.section>
        ))}
      </div>
    </article>
  )
}
