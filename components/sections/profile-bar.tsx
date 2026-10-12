"use client"

import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion"
import { useState, useRef, useEffect } from "react"
import { ChevronDown, MapPin, Mail, Briefcase, X } from "lucide-react"
import { cn } from "@/lib/utils"

const bio = {
  name: "Jetro Da Costa",
  title: "Software Engineer",
  location: "South Africa",
  email: "enilson.mvc@gmail.com",
  summary:
  "Full-stack Software Engineer with 4+ years of experience building production-ready platforms. I specialize in developing scalable web applications across security operations, transport logistics, and e-learning sectors. My strength lies in translating real-world business workflows into efficient digital systems tailored to each industry’s context and operational needs. I apply internationally recognized standards, including ISO principles, to design software that promotes structure, security, compliance, and auditability. My approach combines clean architecture, business-focused problem solving, and user-centered design to deliver solutions with measurable real-world impact.",
  highlights: [
  "Led the design and development of Audazes Safe Portal — a platform for security operations and oversight",
  "Designed and developed GoodMove — a transport logistics platform for companies and workplaces",
  "Developed ABC Academy LMS — a digital platform for IT skills learning and staff training",
  "Delivered more than 100 projects for clients in more than 10 countries through Fiverr"
],
  availability: "Open to remote opportunities and relocation within the EU market",
}

export function ProfileBar() {
  const [isExpanded, setIsExpanded] = useState(false)
  const [isSticky, setIsSticky] = useState(false)
  const bioRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLDivElement>(null)
  const { scrollY } = useScroll()
  
  // Track when to become sticky
  useMotionValueEvent(scrollY, "change", (latest) => {
    if (triggerRef.current) {
      const triggerBottom = triggerRef.current.getBoundingClientRect().bottom
      // Become sticky when the expanded bio (or collapsed bar) scrolls past top
      if (isExpanded && bioRef.current) {
        const bioBottom = bioRef.current.getBoundingClientRect().bottom
        setIsSticky(bioBottom < 0)
      } else {
        setIsSticky(latest > 100)
      }
    }
  })

  // Close expanded bio when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (bioRef.current && !bioRef.current.contains(event.target as Node)) {
        if (isExpanded && !isSticky) {
          setIsExpanded(false)
        }
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [isExpanded, isSticky])

  return (
    <>
      {/* Main profile trigger in hero */}
      <div ref={triggerRef}>
        <motion.button
          onClick={() => setIsExpanded(!isExpanded)}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className={cn(
            "inline-flex items-center gap-3 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8 cursor-pointer hover:bg-primary/20 transition-colors group",
            isExpanded && "bg-primary/20 border-primary/40"
          )}
        >
          {/* Profile image */}
          <div className="relative w-8 h-8 rounded-full overflow-hidden border-2 border-primary/30">
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/JC%20PROFILE%20SIN%20BG-U4wn1zit2KqWcu8g1vwVnYooKheRfZ.png"
              alt="Jetro Da Costa"
              className="w-full h-full object-cover"
            />
          </div>
          
          {/* Status indicator */}
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
          </span>
          
          <span className="text-sm font-medium text-foreground">{bio.name}</span>
          <span className="text-muted-foreground text-sm">{bio.title}</span>
          
          <ChevronDown 
            className={cn(
              "w-4 h-4 text-muted-foreground transition-transform duration-300",
              isExpanded && "rotate-180"
            )} 
          />
        </motion.button>
      </div>

      {/* Expanded bio panel */}
      <AnimatePresence>
        {isExpanded && !isSticky && (
          <motion.div
            ref={bioRef}
            initial={{ opacity: 0, height: 0, marginBottom: 0 }}
            animate={{ opacity: 1, height: "auto", marginBottom: 32 }}
            exit={{ opacity: 0, height: 0, marginBottom: 0 }}
            transition={{ duration: 0.4, ease: [0.25, 0.4, 0.25, 1] }}
            className="w-full max-w-3xl mx-auto overflow-hidden"
          >
            <div className="glass rounded-2xl p-6 md:p-8 text-left border border-primary/20">
              <div className="flex flex-col md:flex-row gap-6">
                {/* Portrait */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.1 }}
                  className="flex-shrink-0"
                >
                  <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-2xl overflow-hidden border-2 border-primary/30 mx-auto md:mx-0">
                    <img
                      src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/JC%20PROFILE%20SIN%20BG-U4wn1zit2KqWcu8g1vwVnYooKheRfZ.png"
                      alt="Jetro Da Costa"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
                  </div>
                </motion.div>
                
                {/* Bio content */}
                <div className="flex-1 space-y-4">
                  <div>
                    <h3 className="text-2xl font-bold text-foreground">{bio.name}</h3>
                    <p className="text-primary font-medium">{bio.title}</p>
                  </div>
                  
                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-4 h-4" />
                      {bio.location}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Mail className="w-4 h-4" />
                      {bio.email}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Briefcase className="w-4 h-4" />
                      {bio.availability}
                    </span>
                  </div>
                  
                  <p className="text-muted-foreground leading-relaxed">
                    {bio.summary}
                  </p>
                  
                  <div className="pt-2">
                    <h4 className="text-sm font-semibold text-foreground mb-2">Key Highlights</h4>
                    <ul className="space-y-1.5">
                      {bio.highlights.map((highlight, i) => (
                        <motion.li
                          key={i}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.2 + i * 0.1 }}
                          className="flex items-start gap-2 text-sm text-muted-foreground"
                        >
                          <span className="text-primary mt-1">-</span>
                          {highlight}
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
              
              {/* Close hint */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-xs text-muted-foreground/60 text-center mt-6"
              >
                Click outside or scroll down to continue
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sticky bar - appears after scrolling past bio */}
      <AnimatePresence>
        {isSticky && (
          <motion.div
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -100, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed top-0 left-0 right-0 z-50 glass border-b border-border/50"
          >
            <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
              {/* Profile info */}
              <button
                onClick={() => {
                  setIsExpanded(!isExpanded)
                  if (!isExpanded) {
                    window.scrollTo({ top: 0, behavior: "smooth" })
                  }
                }}
                className="flex items-center gap-3 hover:opacity-80 transition-opacity"
              >
                <div className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-primary/30">
                  <img
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/JC%20PROFILE%20SIN%20BG-U4wn1zit2KqWcu8g1vwVnYooKheRfZ.png"
                    alt="Jetro Da Costa"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="text-left">
                  <p className="text-sm font-semibold text-foreground">{bio.name}</p>
                  <p className="text-xs text-muted-foreground">{bio.title}</p>
                </div>
                <span className="relative flex h-2 w-2 ml-1">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                </span>
              </button>
              
              {/* Quick nav */}
              <nav className="hidden md:flex items-center gap-6">
                {["Projects", "Capabilities", "Experience", "Contact"].map((item) => (
                  <a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {item}
                  </a>
                ))}
              </nav>
              
              {/* CTA */}
              <a
                href="#contact"
                className="flex items-center gap-2 px-4 py-2 text-sm font-medium bg-primary text-primary-foreground rounded-full hover:bg-primary/90 transition-colors"
              >
                Contact
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
