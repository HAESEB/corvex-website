"use client"

import { motion } from "framer-motion"
import { Truck, Shield, Wrench, User, HardHat, Gauge } from "lucide-react"
import { cn } from "@/lib/utils"

type AvatarType = "operator" | "manager" | "driver" | "inspector" | "vehicle" | "condition"

interface FleetAvatarProps {
  type: AvatarType
  className?: string
  position?: "top-left" | "top-right" | "bottom-left" | "bottom-right" | "center"
  size?: "sm" | "md" | "lg"
}

const avatarConfig = {
  operator: { icon: User, bg: "bg-corvex-corporateBlue/15", border: "border-corvex-corporateBlue/30" },
  manager: { icon: Shield, bg: "bg-corvex-brightBlue/15", border: "border-corvex-brightBlue/30" },
  driver: { icon: HardHat, bg: "bg-corvex-corporateBlue/15", border: "border-corvex-corporateBlue/30" },
  inspector: { icon: Gauge, bg: "bg-corvex-corporateBlue/15", border: "border-corvex-corporateBlue/30" },
  vehicle: { icon: Truck, bg: "bg-corvex-brightBlue/15", border: "border-corvex-brightBlue/30" },
  condition: { icon: Wrench, bg: "bg-corvex-corporateBlue/15", border: "border-corvex-corporateBlue/30" },
}

const positionClasses = {
  "top-left": "top-4 left-4",
  "top-right": "top-4 right-4",
  "bottom-left": "bottom-4 left-4",
  "bottom-right": "bottom-4 right-4",
  "center": "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2",
}

const sizeClasses = {
  sm: "w-10 h-10",
  md: "w-14 h-14",
  lg: "w-20 h-20",
}

export function FleetAvatar({ type, className, position = "bottom-right", size = "md" }: FleetAvatarProps) {
  const config = avatarConfig[type]
  const Icon = config.icon

  return (
    <motion.div
      className={cn(
        "absolute z-10 pointer-events-none select-none",
        positionClasses[position],
        className
      )}
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "0px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      aria-hidden="true"
    >
      <motion.div
        className={cn(
          "rounded-full border flex items-center justify-center backdrop-blur-sm",
          config.bg,
          config.border,
          sizeClasses[size]
        )}
        animate={{
          y: [0, -8, 0],
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        style={{ willChange: "transform" }}
      >
        <Icon className={cn(
          size === "sm" ? "w-5 h-5" : size === "md" ? "w-6 h-6" : "w-9 h-9",
          "text-corvex-corporateBlue"
        )} />
      </motion.div>

      {/* Subtle glow effect */}
      <div
        className={cn(
          "absolute inset-0 rounded-full blur-md opacity-40 -z-10",
          config.bg
        )}
        aria-hidden="true"
      />
    </motion.div>
  )
}