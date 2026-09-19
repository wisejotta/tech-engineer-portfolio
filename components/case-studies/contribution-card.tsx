"use client"

import { motion } from "framer-motion"
import { CheckCircle2 } from "lucide-react"

interface ContributionItem {
  label: string
  detail?: string
}

export function ContributionCard({ contributions }: { contributions: ContributionItem[] }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="bg-secondary/20 border border-border/30 rounded-lg p-8 my-8"
    >
      <h4 className="font-semibold text-foreground mb-6">My Contribution</h4>
      <div className="space-y-4">
        {contributions.map((item, index) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.06 }}
            viewport={{ once: true }}
            className="flex gap-4"
          >
            <CheckCircle2 className="w-5 h-5 flex-shrink-0 text-primary mt-0.5" />
            <div>
              <div className="font-medium text-foreground text-sm">{item.label}</div>
              {item.detail && <div className="text-xs text-muted-foreground mt-1">{item.detail}</div>}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
