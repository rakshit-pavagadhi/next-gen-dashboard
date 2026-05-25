"use client"

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { LayoutDashboard, BookOpen, Activity, Settings, LogOut, ChevronRight } from 'lucide-react'
import { cn } from '@/utils/utils'

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', id: 'dashboard' },
  { icon: BookOpen, label: 'Courses', id: 'courses' },
  { icon: Activity, label: 'Activity', id: 'activity' },
  { icon: Settings, label: 'Settings', id: 'settings' },
]

export function Sidebar() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [isExpanded, setIsExpanded] = useState(false)

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) {
        setIsExpanded(false)
      }
    }
    window.addEventListener('resize', handleResize)
    // Don't call handleResize initially to avoid hydration mismatch
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <>
      {/* Desktop Sidebar */}
      <motion.nav 
        className="hidden md:flex flex-col h-screen fixed left-0 top-0 border-r border-border bg-background/50 backdrop-blur-md z-50 transition-all duration-300"
        initial={{ width: 80 }}
        animate={{ width: isExpanded ? 240 : 80 }}
      >
        <div className="flex items-center justify-between p-6 h-24">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex-shrink-0" />
          {isExpanded && <span className="font-semibold text-xl ml-3 tracking-tight">EduEdge</span>}
          <div className="flex-1" />
          <button 
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-1 rounded-md hover:bg-accent text-zinc-400 hover:text-white transition-colors hidden lg:block"
          >
            <ChevronRight className={cn("w-5 h-5 transition-transform", isExpanded ? "rotate-180" : "")} />
          </button>
        </div>

        <div className="flex-1 px-4 py-8 space-y-2 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = activeTab === item.id

            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className="relative flex items-center w-full p-3 rounded-xl text-zinc-400 hover:text-white transition-colors group"
              >
                {isActive && (
                  <motion.div
                    layoutId="sidebar-active"
                    className="absolute inset-0 bg-accent rounded-xl"
                    initial={false}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <Icon className={cn("w-6 h-6 relative z-10 flex-shrink-0", isActive ? "text-indigo-400" : "")} />
                {isExpanded && (
                  <span className="ml-4 relative z-10 font-medium">
                    {item.label}
                  </span>
                )}
              </button>
            )
          })}
        </div>

        <div className="p-4 border-t border-border/50">
          <button className="flex items-center w-full p-3 rounded-xl text-zinc-400 hover:text-red-400 transition-colors group">
            <LogOut className="w-6 h-6 flex-shrink-0" />
            {isExpanded && <span className="ml-4 font-medium">Logout</span>}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 border-t border-border bg-background/80 backdrop-blur-md z-50 p-4 pb-safe flex justify-around">
        {navItems.slice(0, 4).map((item) => {
          const Icon = item.icon
          const isActive = activeTab === item.id
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn(
                "p-3 rounded-full transition-colors relative",
                isActive ? "text-indigo-400" : "text-zinc-500 hover:text-zinc-300"
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="mobile-active"
                  className="absolute inset-0 bg-accent rounded-full"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <Icon className="w-6 h-6 relative z-10" />
            </button>
          )
        })}
      </nav>
    </>
  )
}
