"use client"

import { motion } from "framer-motion"
import { ReactNode } from "react"

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
}

export function BentoGrid({ children }: { children: ReactNode }) {
  return (
    <motion.section 
      className="bento-grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 auto-rows-[minmax(180px,auto)]"
      variants={container}
      initial="hidden"
      animate="show"
    >
      {children}
    </motion.section>
  )
}
