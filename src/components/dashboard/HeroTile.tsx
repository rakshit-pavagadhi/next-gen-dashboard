"use client"

import { motion } from "framer-motion"
import { Flame } from "lucide-react"

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } }
}

export function HeroTile({ name = "Student" }: { name?: string }) {
  return (
    <motion.article 
      variants={item}
      className="bento-card col-span-1 md:col-span-2 lg:col-span-8 row-span-2 flex flex-col justify-between bg-gradient-to-br from-indigo-500/10 to-purple-500/5 border-indigo-500/20"
      whileHover={{ scale: 1.01 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <div className="space-y-2 z-10">
        <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-white">
          Welcome back, {name}
        </h1>
        <p className="text-zinc-400 text-lg">Ready to conquer your goals today?</p>
      </div>

      <div className="flex items-center gap-4 mt-8 z-10">
        <div className="flex items-center gap-2 bg-orange-500/10 text-orange-400 px-4 py-2 rounded-full border border-orange-500/20">
          <Flame className="w-5 h-5" />
          <span className="font-bold">12 Day Streak</span>
        </div>
        <p className="text-zinc-500 text-sm hidden sm:block">You're in the top 5% of learners this week!</p>
      </div>
      
      {/* Decorative background glow */}
      <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-indigo-500/20 rounded-full blur-[80px] pointer-events-none" />
    </motion.article>
  )
}
