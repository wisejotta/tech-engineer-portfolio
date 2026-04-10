"use client"

import { motion } from "framer-motion"
import { AnimatedSection, StaggerContainer, StaggerItem } from "@/components/ui/animated-section"
import { Button } from "@/components/ui/button"
import { Mail, Github, Linkedin, Twitter, ArrowUpRight, Copy, Check } from "lucide-react"
import { useState } from "react"

const contactLinks = [
  {
    icon: Mail,
    label: "Email",
    value: "jetro@dacosta.dev",
    href: "mailto:jetro@dacosta.dev",
    copyable: true,
  },
  {
    icon: Github,
    label: "GitHub",
    value: "@jetrodacosta",
    href: "https://github.com/jetrodacosta",
    copyable: false,
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "/in/jetrodacosta",
    href: "https://linkedin.com/in/jetrodacosta",
    copyable: false,
  },
  {
    icon: Twitter,
    label: "Twitter / X",
    value: "@jetrodacosta",
    href: "https://x.com/jetrodacosta",
    copyable: false,
  },
]

function ContactCard({ contact, index }: { contact: typeof contactLinks[0]; index: number }) {
  const [copied, setCopied] = useState(false)
  
  const handleCopy = async () => {
    if (contact.copyable) {
      await navigator.clipboard.writeText(contact.value)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }
  
  return (
    <StaggerItem>
      <motion.div
        className="group relative p-6 rounded-xl bg-card/50 border border-border/30 hover:border-primary/30 transition-all"
        whileHover={{ y: -4, scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        {/* Hover glow */}
        <motion.div
          className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"
          style={{
            background: "radial-gradient(circle at center, var(--primary) 0%, transparent 70%)",
            opacity: 0.05,
          }}
        />
        
        <div className="relative flex items-start justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
              <contact.icon className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">{contact.label}</p>
              <p className="font-medium text-foreground">{contact.value}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            {contact.copyable && (
              <motion.button
                onClick={handleCopy}
                className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                aria-label="Copy email"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-green-500" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </motion.button>
            )}
            <motion.a
              href={contact.href}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              aria-label={`Visit ${contact.label}`}
            >
              <ArrowUpRight className="w-4 h-4" />
            </motion.a>
          </div>
        </div>
      </motion.div>
    </StaggerItem>
  )
}

export function Contact() {
  return (
    <section id="contact" className="py-32 px-6 relative overflow-hidden">
      {/* Subtle background gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-primary/5 via-transparent to-transparent pointer-events-none" />
      
      <div className="max-w-4xl mx-auto relative z-10">
        <AnimatedSection className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-16 bg-border/50" />
            <span className="text-primary font-mono text-sm">04</span>
            <div className="h-px w-16 bg-border/50" />
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            {"Let's Work".split("").map((char, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.03 }}
                viewport={{ once: true }}
                className={char === "'" ? "" : ""}
              >
                {char === " " ? "\u00A0" : char}
              </motion.span>
            ))}
            <br />
            <span className="text-primary text-glow">
              {"Together".split("").map((char, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.4 + i * 0.03 }}
                  viewport={{ once: true }}
                >
                  {char === " " ? "\u00A0" : char}
                </motion.span>
              ))}
            </span>
          </h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            viewport={{ once: true }}
            className="text-lg text-muted-foreground max-w-xl mx-auto mb-8 leading-relaxed"
          >
            Open to staff-level engineering roles, technical advisory, and high-impact 
            consulting engagements. Let&apos;s discuss how I can help scale your engineering organization.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 1 }}
            viewport={{ once: true }}
          >
            <Button
              size="lg"
              className="group relative overflow-hidden bg-primary text-primary-foreground hover:bg-primary/90 glow px-8"
              asChild
            >
              <a href="mailto:jetro@dacosta.dev">
                <Mail className="w-5 h-5 mr-2" />
                <span className="relative z-10">Start a Conversation</span>
              </a>
            </Button>
          </motion.div>
        </AnimatedSection>
        
        {/* Contact cards */}
        <StaggerContainer className="grid sm:grid-cols-2 gap-4" staggerDelay={0.1}>
          {contactLinks.map((contact, index) => (
            <ContactCard key={contact.label} contact={contact} index={index} />
          ))}
        </StaggerContainer>
        
        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-24 pt-8 border-t border-border/30 text-center"
        >
          <p className="text-sm text-muted-foreground">
            Designed and engineered by Jetro Da Costa
          </p>
          <p className="text-xs text-muted-foreground/60 mt-2">
            {new Date().getFullYear()} Jetro Da Costa. All rights reserved.
          </p>
        </motion.footer>
      </div>
    </section>
  )
}
