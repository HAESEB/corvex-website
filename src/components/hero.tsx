"use client"

import { motion } from "framer-motion"
import { ArrowRight, Truck, Shield, CheckCircle } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { cn } from "@/lib/utils"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 lg:pt-20">
      {/* Background - clean and minimal */}
      <div className="absolute inset-0 bg-white" aria-hidden="true" />

      {/* Subtle gradients */}
      <div className="absolute inset-0 hero-gradient-1" aria-hidden="true" />
      <div className="absolute inset-0 hero-gradient-2" aria-hidden="true" />

      {/* Very subtle grid pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10" aria-hidden="true" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-8"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-corvex-neutral-100 border border-corvex-neutral-200 rounded-full"
            >
              <span className="w-2 h-2 bg-corvex-corporateBlue rounded-full" aria-hidden="true" />
              <span className="text-caption font-medium text-corvex-corporateBlue uppercase tracking-wider">
                Namibian Fleet Care Specialists
              </span>
            </motion.div>

            {/* Headline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
              className="space-y-4"
            >
              <h1 className="font-display font-bold text-display-xl lg:text-display-lg text-corvex-black leading-tight">
                Professional Fleet Care.
                <br />
                <span className="text-gradient">Built for the Road Ahead.</span>
              </h1>
              <p className="text-body-lg lg:text-heading-sm text-corvex-neutral-600 max-w-xl leading-relaxed">
                CORVEX provides professional fleet care, vehicle presentation, and condition-focused services
                for businesses operating demanding fleets in Namibia. Structured programmes. Consistent results.
              </p>
            </motion.div>

            {/* Key metrics - simple and credible */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
              className="flex flex-wrap gap-8 sm:gap-12"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-corvex-corporateBlue/10 rounded-lg flex items-center justify-center">
                  <Truck className="w-5 h-5 text-corvex-corporateBlue" aria-hidden="true" />
                </div>
                <div>
                  <div className="font-display font-bold text-heading-lg text-corvex-black">50+</div>
                  <div className="text-caption text-corvex-neutral-500">Vehicles Under Care</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-corvex-brightBlue/10 rounded-lg flex items-center justify-center">
                  <Shield className="w-5 h-5 text-corvex-brightBlue" aria-hidden="true" />
                </div>
                <div>
                  <div className="font-display font-bold text-heading-lg text-corvex-black">4</div>
                  <div className="text-caption text-corvex-neutral-500">Industries Served</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-corvex-corporateBlue/10 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-corvex-corporateBlue" aria-hidden="true" />
                </div>
                <div>
                  <div className="font-display font-bold text-heading-lg text-corvex-black">2</div>
                  <div className="text-caption text-corvex-neutral-500">Regions Covered</div>
                </div>
              </div>
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5, ease: "easeOut" }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link
                href="#services"
                className="group relative px-8 py-4 bg-corvex-black text-white font-semibold text-body rounded-lg overflow-hidden transition-all duration-300 flex items-center justify-center gap-2"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Explore Our Services
                  <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
              <Link
                href="#contact"
                className="px-8 py-4 bg-white border-2 border-corvex-neutral-300 text-corvex-black font-semibold text-body rounded-lg hover:border-corvex-corporateBlue hover:bg-corvex-neutral-50 transition-all duration-300 flex items-center justify-center"
              >
                Contact Us
              </Link>
            </motion.div>
          </motion.div>

          {/* Right Side - Premium vehicle imagery */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative">
              {/* Main image container */}
              <div className="relative aspect-[4/3] lg:aspect-[3/2] rounded-2xl overflow-hidden bg-corvex-neutral-100">
                <Image
                  src="/hero-1920.jpg"
                  alt="Professional fleet vehicles in Namibian landscape"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                  style={{ objectFit: 'cover' }}
                />
              </div>

              {/* Accent elements */}
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-corvex-corporateBlue/10 rounded-2xl border border-corvex-corporateBlue/20" aria-hidden="true" />
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-corvex-brightBlue/10 rounded-2xl border border-corvex-brightBlue/20" aria-hidden="true" />

              {/* Floating stat card */}
              <motion.div
                className="absolute bottom-8 right-8 bg-white border border-corvex-neutral-200 rounded-xl p-6 shadow-xl card-lift"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-corvex-corporateBlue rounded-lg flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-white" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="font-display font-bold text-heading-md text-corvex-black">Fleet Care Programme</div>
                    <div className="text-body-sm text-corvex-neutral-600">Structured. Consistent. Reliable.</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator - subtle (static, no infinite animation) */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-corvex-neutral-400 animate-fade-in" style={{ animationDelay: '1.2s' }}>
          <span className="text-caption uppercase tracking-wider">Scroll to explore</span>
          <div className="w-6 h-10 border border-corvex-neutral-300 rounded-full flex justify-center pt-2">
            <div className="w-1.5 h-1.5 bg-corvex-neutral-400 rounded-full" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  )
}