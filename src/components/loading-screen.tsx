"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { cn } from "@/lib/utils"

export function LoadingScreen() {
  const [isVisible, setIsVisible] = useState(true)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    // Simulate loading progress
    let progressValue = 0
    const interval = setInterval(() => {
      progressValue += Math.random() * 15
      if (progressValue >= 100) {
        progressValue = 100
        clearInterval(interval)
        // Brief pause at 100% then fade out
        setTimeout(() => {
          setIsVisible(false)
        }, 300)
      }
      setProgress(progressValue)
    }, 120)

    // Fallback - ensure screen disappears even if something goes wrong
    const timeout = setTimeout(() => {
      clearInterval(interval)
      setProgress(100)
      setIsVisible(false)
    }, 3000)

    return () => {
      clearInterval(interval)
      clearTimeout(timeout)
    }
  }, [])

  if (!isVisible) return null

  return (
    <motion.div
      initial={false}
      animate={{ opacity: isVisible ? 1 : 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
      className="fixed inset-0 z-[100] bg-corvex-black flex items-center justify-center overflow-hidden"
      role="status"
      aria-label="Loading CORVEX Fleet website"
      aria-busy="true"
    >
      {/* Subtle background gradients */}
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(21,101,192,0.15)_0%,transparent_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(25,118,210,0.08)_0%,transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(21,101,192,0.06)_0%,transparent_50%)]" />
      </div>

      {/* Grid pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5" aria-hidden="true" />

      {/* Noise texture */}
      <div className="absolute inset-0 bg-noise opacity-10" aria-hidden="true" />

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative z-10 flex flex-col items-center gap-8"
      >
        {/* Logo with glow effect */}
        <div className="relative flex flex-col items-center gap-6">
          {/* Outer glow ring */}
          <motion.div
            className="relative w-32 h-32 rounded-full bg-gradient-to-br from-corvex-corporateBlue/30 via-transparent to-corvex-brightBlue/20 blur-xl"
            animate={{
              scale: [1, 1.05, 1],
              opacity: [0.6, 1, 0.6],
            }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            style={{ willChange: "transform, opacity" }}
            aria-hidden="true"
          />

          {/* Logo */}
          <motion.div
            className="relative w-28 h-28 md:w-32 md:h-32"
            animate={{
              y: [0, -4, 0],
              rotate: [0, 0.5, 0, -0.5, 0],
            }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            style={{ willChange: "transform" }}
          >
            <Image
              src="/corvex_fleet_logo_optimized.png"
              alt="CORVEX Fleet"
              width={128}
              height={128}
              className="w-full h-full object-contain drop-shadow-[0_0_30px_rgba(21,101,192,0.4)]"
              priority
            />
          </motion.div>

          {/* Brand name */}
          <div className="flex flex-col items-center gap-1 text-center">
            <motion.span
              className="font-display font-bold text-2xl md:text-3xl text-white tracking-tight"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
            >
              CORVEX
            </motion.span>
            <motion.span
              className="font-display font-bold text-xl md:text-2xl text-corvex-corporateBlue tracking-tight"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4, ease: "easeOut" }}
            >
              Fleet
            </motion.span>
          </div>
        </div>

        {/* Progress bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5, ease: "easeOut" }}
          className="w-64 md:w-80 relative"
        >
          {/* Track */}
          <div className="w-full h-1.5 bg-corvex-neutral-800 rounded-full overflow-hidden">
            {/* Progress fill */}
            <motion.div
              className="h-full bg-gradient-to-r from-corvex-corporateBlue to-corvex-brightBlue rounded-full origin-left"
              animate={{ scaleX: [0, progress / 100] }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              style={{
                transformOrigin: "left center",
                willChange: "transform",
              }}
            />
          </div>

          {/* Percentage text */}
          <motion.div
            className="absolute -bottom-10 left-1/2 -translate-x-1/2 text-caption text-corvex-neutral-400 font-mono"
            animate={{ opacity: [1, 0.6, 1] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            {Math.round(progress)}%
          </motion.div>
        </motion.div>

        {/* Loading text */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.6, ease: "easeOut" }}
          className="text-caption text-corvex-neutral-500 uppercase tracking-wider"
        >
          Initializing fleet systems
        </motion.p>

        {/* Subtle animated dots */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.7, ease: "easeOut" }}
          className="flex items-center gap-1.5"
          aria-hidden="true"
        >
          {[1, 2, 3].map((i) => (
            <motion.span
              key={i}
              className="w-2 h-2 bg-corvex-corporateBlue/60 rounded-full"
              animate={{ y: [0, -6, 0], opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15, ease: "easeInOut" }}
              style={{ willChange: "transform, opacity" }}
            />
          ))}
        </motion.div>
      </motion.div>

      {/* Reduced motion media query handled via CSS */}
      <style jsx>{`
        @media (prefers-reduced-motion: reduce) {
          * {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </motion.div>
  )
}