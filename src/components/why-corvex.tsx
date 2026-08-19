"use client"

import { motion } from "framer-motion"
import { Shield, Truck, Target, Users, Zap, Award, CheckCircle } from "lucide-react"
import { cn } from "@/lib/utils"
import { FleetAvatar } from "@/components/fleet-avatar"

const advantages = [
  {
    icon: Shield,
    title: "Professional",
    description: "Consistent standards across every vehicle, every site, every visit. Your fleet represents your organisation — we treat it that way.",
  },
  {
    icon: Target,
    title: "Reliable",
    description: "We show up on schedule, equipped and ready. No missed appointments, no excuses. Your operations don't wait.",
  },
  {
    icon: Truck,
    title: "Practical",
    description: "Built for Namibian realities — dust, distance, shift rosters, connectivity gaps. Solutions that work in the field, not just on paper.",
  },
  {
    icon: Users,
    title: "Consistent",
    description: "Same process, same quality, same reporting. Fleet care you can plan around with confidence, month after month.",
  },
  {
    icon: Zap,
    title: "Technology-Enabled",
    description: "Digital reporting, photographic evidence, condition tracking — modern tools that reduce administrative burden, not add to it.",
  },
  {
    icon: Award,
    title: "Locally Owned",
    description: "100% Namibian, youth-led, PDN-owned. We're invested in the operations that keep this country moving.",
  },
]

export function WhyCorvex() {
  return (
    <section id="why-corvex" className="relative py-20 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="section-bg" aria-hidden="true" />
      <div className="section-grid" aria-hidden="true" />
      <div className="section-glow-top" aria-hidden="true" />
      <div className="absolute inset-0 bg-noise" aria-hidden="true" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16 lg:mb-20 relative"
        >
          {/* Subtle fleet manager avatar */}
          <FleetAvatar type="manager" position="top-right" size="md" />
          <span className="inline-block px-4 py-1.5 bg-corvex-corporateBlue/10 text-corvex-corporateBlue text-caption font-medium rounded-full mb-6">
            Why CORVEX
          </span>
          <h2 className="font-display font-bold text-display-md lg:text-display-lg text-white mb-6">
            Why Companies Choose
            <br />
            <span className="text-gradient">CORVEX Fleet</span>
          </h2>
          <p className="text-body-lg text-corvex-neutral-400 leading-relaxed">
            Six reasons. No fluff. Just what matters for fleet operations.
          </p>
        </motion.div>

        {/* Advantages Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {advantages.map((advantage, index) => (
            <motion.article
              key={advantage.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-6 lg:p-8 bg-corvex-surface border border-corvex-border rounded-2xl hover:border-corvex-primary/30 transition-all duration-300"
            >
              <div className="w-12 h-12 bg-corvex-corporateBlue/10 rounded-xl flex items-center justify-center mb-5">
                <advantage.icon className="w-6 h-6 text-corvex-corporateBlue" aria-hidden="true" />
              </div>
              <h3 className="font-display font-bold text-heading-md text-white mb-3">{advantage.title}</h3>
              <p className="text-body text-corvex-neutral-300 leading-relaxed">{advantage.description}</p>
            </motion.article>
          ))}
        </div>

        {/* Trust Summary */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16"
        >
          <div className="bg-corvex-surface/50 border border-corvex-border rounded-2xl p-6 lg:p-8">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-corvex-corporateBlue rounded-xl flex items-center justify-center">
                  <CheckCircle className="w-8 h-8 text-white" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-heading-lg text-white">Ready to Start?</h3>
                  <p className="text-body text-corvex-neutral-400">Join the companies already running structured fleet care programmes with CORVEX.</p>
                </div>
              </div>
              <a
                href="#contact"
                className="px-8 py-4 bg-corvex-corporateBlue text-white font-semibold text-body rounded-lg hover:bg-corvex-corporateBlue/90 transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
              >
                Contact Us
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}