import { Navigation } from "@/components/sections/navigation"
import { Hero } from "@/components/sections/hero"
import { Projects } from "@/components/sections/projects"
import { Capabilities } from "@/components/sections/capabilities"
import { Education } from "@/components/sections/education"
import { Experience } from "@/components/sections/experience"
import { Contact } from "@/components/sections/contact"
import { getPortfolioContent } from "@/lib/portfolio-content-service"

export const revalidate = 300

export default async function Home() {
  const content = await getPortfolioContent()

  return (
    <main className="relative min-h-screen overflow-hidden noise">
      {/* Global background elements */}
      <div className="fixed inset-0 bg-gradient-to-br from-background via-background to-primary/5 pointer-events-none" />
      <div className="fixed inset-0 bg-grid opacity-20 pointer-events-none" />
      
      {/* Navigation */}
      <Navigation />
      
      {/* Page sections */}
      <Hero />
      <Projects projects={content.projects} />
      <Capabilities capabilities={content.capabilities} />
      <Education education={content.education} />
      <Experience experiences={content.experiences} />
      <Contact contactLinks={content.contactLinks} />
    </main>
  )
}
