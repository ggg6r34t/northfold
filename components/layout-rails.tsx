"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { ease, timing } from "@/lib/motion"

export function LayoutRails() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 hidden md:block"
    >
      <div className="relative mx-auto h-full w-full max-w-7xl px-6 lg:px-8">
        {/* Left rail */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: timing.slow, ease: ease.out, delay: 0.3 }}
          className="absolute left-6 lg:left-8 top-0 bottom-0 w-px bg-stone-900/6 dark:bg-white/8"
        />
        {/* Right rail */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: timing.slow, ease: ease.out, delay: 0.3 }}
          className="absolute right-6 lg:right-8 top-0 bottom-0 w-px bg-stone-900/6 dark:bg-white/8"
        />
      </div>
    </div>
  )
}
