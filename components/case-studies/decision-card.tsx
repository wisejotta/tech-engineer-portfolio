"use client"

import { motion } from "framer-motion"

interface Decision {
  question: string
  answer: string
}

export function DecisionCards({ decisions }: { decisions: Decision[] }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="my-12 grid md:grid-cols-2 gap-6"
    >
      {decisions.map((decision, index) => (
        <motion.div
          key={decision.question}
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.08 }}
          viewport={{ once: true }}
          className="bg-secondary/20 border border-primary/20 rounded-lg p-6 hover:border-primary/40 transition-colors"
        >
          <h4 className="font-semibold text-primary mb-3">{decision.question}</h4>
          <p className="text-sm text-muted-foreground leading-relaxed">{decision.answer}</p>
        </motion.div>
      ))}
    </motion.div>
  )
}
