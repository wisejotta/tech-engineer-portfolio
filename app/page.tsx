import { Navigation } from "@/components/sections/navigation"
import { Hero } from "@/components/sections/hero"
import { Projects } from "@/components/sections/projects"
import { Capabilities } from "@/components/sections/capabilities"
import { Education } from "@/components/sections/education"
import { Experience } from "@/components/sections/experience"
import { Contact } from "@/components/sections/contact"

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden noise">
      {/* Global background elements */}
      <div className="fixed inset-0 bg-gradient-to-br from-background via-background to-primary/5 pointer-events-none" />
      <div className="fixed inset-0 bg-grid opacity-20 pointer-events-none" />
      
      {/* Navigation */}
      <Navigation />
      
      {/* Page sections */}
      <Hero />
      <Projects />
      <Capabilities />
      <Education />
      <Experience />
      <Contact />
    </main>
  )
}
