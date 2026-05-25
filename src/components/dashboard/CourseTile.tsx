"use client"

import { motion } from "framer-motion"
import * as LucideIcons from "lucide-react"

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } }
}

export interface CourseData {
  id: string
  title: string
  progress: number
  icon_name: string
}

interface CourseTileProps {
  course: CourseData
}

export function CourseTile({ course }: CourseTileProps) {
  // Dynamically resolve icon from Lucide
  const Icon = (LucideIcons as any)[course.icon_name] || LucideIcons.Book

  return (
    <motion.article 
      variants={item}
      className="bento-card col-span-1 md:col-span-1 lg:col-span-4 min-h-[180px] bg-gradient-mesh flex flex-col group cursor-pointer"
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-zinc-900/90 pointer-events-none" />
      
      {/* Glow effect on hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-gradient-to-tr from-indigo-500/10 to-transparent" />
      
      <div className="relative z-10 flex items-center justify-between mb-4">
        <div className="p-2.5 bg-zinc-800/80 rounded-xl border border-zinc-700/50 text-indigo-400 group-hover:text-white group-hover:bg-indigo-500/80 transition-colors shadow-sm">
          <Icon className="w-5 h-5" />
        </div>
        <span className="text-sm font-medium text-zinc-400 group-hover:text-zinc-300 transition-colors">
          {course.progress}%
        </span>
      </div>
      
      <div className="relative z-10 mt-auto">
        <h3 className="font-semibold text-lg text-white mb-4 line-clamp-1 group-hover:text-indigo-200 transition-colors">
          {course.title}
        </h3>
        
        {/* Animated Progress Bar */}
        <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
          <motion.div 
            className="h-full w-full bg-indigo-500 rounded-full shadow-[0_0_10px_rgba(99,102,241,0.5)] origin-left"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: course.progress / 100 }}
            transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.2 }}
          />
        </div>
      </div>
    </motion.article>
  )
}
