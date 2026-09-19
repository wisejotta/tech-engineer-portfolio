"use client"

import { motion } from "framer-motion"
import { ChevronDown } from "lucide-react"

interface WorkflowStep {
  title: string
  description?: string
}

export function WorkflowDiagram({ steps }: { steps: WorkflowStep[] }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="my-12"
    >
      <div className="space-y-4">
        {steps.map((step, index) => (
          <motion.div
            key={step.title}
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.08 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Step box */}
            <div className="bg-secondary/30 border border-border/30 rounded-lg p-4">
              <div className="font-semibold text-foreground">{step.title}</div>
              {step.description && (
                <div className="text-sm text-muted-foreground mt-2">{step.description}</div>
              )}
            </div>

            {/* Arrow to next step */}
            {index < steps.length - 1 && (
              <div className="flex justify-center py-2">
                <motion.div
                  animate={{ y: [0, 4, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                >
                  <ChevronDown className="w-5 h-5 text-muted-foreground" />
                </motion.div>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
