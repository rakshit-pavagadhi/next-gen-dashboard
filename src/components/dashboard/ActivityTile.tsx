"use client"

import { motion } from "framer-motion"
import { BarChart3 } from "lucide-react"

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } }
}

export function ActivityTile() {
  // Generate some mock data for the bar chart
  const data = [45, 80, 30, 95, 60, 20, 75]
  
  return (
    <motion.article 
      variants={item}
      className="bento-card col-span-1 md:col-span-1 lg:col-span-4 row-span-2 flex flex-col"
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-semibold text-lg text-white">Activity</h2>
        <BarChart3 className="w-5 h-5 text-zinc-500" />
      </div>
      
      <div className="flex-1 flex items-end justify-between gap-2 h-full">
        {data.map((value, i) => (
          <div key={i} className="w-full flex flex-col items-center gap-2 group">
            <div className="w-full h-32 bg-zinc-800/50 rounded-t-sm relative overflow-hidden">
              <motion.div 
                className="absolute bottom-0 left-0 right-0 top-0 bg-gradient-to-t from-indigo-500 to-indigo-400 rounded-t-sm group-hover:from-purple-500 group-hover:to-purple-400 transition-colors origin-bottom"
                initial={{ scaleY: 0 }}
                animate={{ scaleY: value / 100 }}
                transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.2 + (i * 0.05) }}
              />
            </div>
            <span className="text-xs text-zinc-500">
              {['M','T','W','T','F','S','S'][i]}
            </span>
          </div>
        ))}
      </div>
    </motion.article>
  )
}
