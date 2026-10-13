"use client"

import { motion } from "framer-motion"

interface DomainNode {
  name: string
  children?: DomainNode[]
  indent?: number
}

export function DomainModel({ root, description }: { root: DomainNode; description?: string }) {
  function renderNode(node: DomainNode, index: number, depth: number = 0): React.ReactNode {
    const indent = depth * 32
    return (
      <motion.div
        key={`${node.name}-${index}`}
        initial={{ opacity: 0, x: -10 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ delay: index * 0.05 }}
        viewport={{ once: true }}
        className="font-mono text-sm"
      >
        <div style={{ marginLeft: `${indent}px` }} className="py-1">
          {depth > 0 && <span className="text-muted-foreground">├── </span>}
          <span className={depth === 0 ? "font-semibold text-foreground" : "text-muted-foreground"}>
            {node.name}
          </span>
        </div>
        {node.children?.map((child, i) => renderNode(child, i, depth + 1))}
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="bg-secondary/20 border border-border/30 rounded-lg p-8 my-8"
    >
      <div className="overflow-x-auto">
        {renderNode(root, 0)}
      </div>
      {description && <p className="text-muted-foreground text-sm mt-6 italic">{description}</p>}
    </motion.div>
  )
}
