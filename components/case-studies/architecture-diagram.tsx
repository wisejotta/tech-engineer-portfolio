"use client"

import { motion } from "framer-motion"

interface ArchitectureLayer {
  title: string
  items: string[]
  color: string
}

export function ArchitectureDiagram({ layers }: { layers: ArchitectureLayer[] }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="my-12"
    >
      <div className="space-y-4">
        {layers.map((layer, index) => (
          <motion.div
            key={layer.title}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
            className={`rounded-lg p-6 border-2 ${layer.color} backdrop-blur-sm`}
          >
            <h4 className="font-semibold mb-3 text-foreground">{layer.title}</h4>
            <div className="space-y-2">
              {layer.items.map((item) => (
                <div key={item} className="text-sm text-muted-foreground flex items-center gap-2">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-current opacity-50" />
                  {item}
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
