"use client"

import { motion } from "framer-motion"
import { Sparkles, Search, BarChart3, FileText, CheckCircle, Truck } from "lucide-react"
import { cn } from "@/lib/utils"

const fcpSteps = [
  {
    icon: Sparkles,
    label: "CARE",
    title: "Vehicle Cleaning & Presentation",
    description: "Professional on-site cleaning and detailing scheduled around your operations. Interior, exterior, engine bay — consistent standards every visit.",
  },
  {
    icon: Search,
    label: "CHECK",
    title: "Condition Observation & Documentation",
    description: "Systematic visual inspection with photographic evidence. 30+ check points covering tyres, bodywork, fluids, corrosion, and safety items.",
  },
  {
    icon: BarChart3,
    label: "MONITOR",
    title: "Recurring Fleet Oversight",
    description: "Regular visits build a condition history for every vehicle. Trends emerge. Issues are caught early. Maintenance becomes planned, not reactive.",
  },
  {
    icon: FileText,
    label: "REPORT",
    title: "Clear Records & Operational Visibility",
    description: "Structured digital reports after every visit. Condition scores, flagged issues, maintenance recommendations — ready for HSE audits and fleet reviews.",
  },
]

export function FCP() {
  return (
    <section id="fcp" className="relative py-20 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="section-bg" aria-hidden="true" />
      <div className="section-grid" aria-hidden="true" />
      <div className="section-glow-bottom" aria-hidden="true" />
      <div className="absolute inset-0 bg-noise" aria-hidden="true" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16 lg:mb-20"
        >
          <span className="inline-block px-4 py-1.5 bg-corvex-corporateBlue/10 text-corvex-corporateBlue text-caption font-medium rounded-full mb-6">
            Fleet Care Programme
          </span>
          <h2 className="font-display font-bold text-display-md lg:text-display-lg text-white mb-6">
            FCP — Fleet Care
            <br />
            <span className="text-gradient">Programme</span>
          </h2>
          <p className="text-body-lg text-corvex-neutral-400 leading-relaxed">
            A structured approach to maintaining fleet appearance, condition awareness, and service consistency.
            Four phases. One integrated programme.
          </p>
        </motion.div>

        {/* FCP Process Steps */}
        <div className="space-y-8 mb-20 lg:mb-24">
          {fcpSteps.map((step, index) => (
            <motion.article
              key={step.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative grid lg:grid-cols-[80px_1fr_2fr] gap-6 lg:gap-8 items-start"
            >
              {/* Step Label */}
              <div className="relative lg:pr-6">
                <div className="absolute left-0 top-0 w-16 h-16 bg-corvex-corporateBlue/10 rounded-xl flex items-center justify-center">
                  <span className="font-display font-bold text-heading-lg text-corvex-corporateBlue">{step.label}</span>
                </div>
                <div className="absolute left-7 top-16 w-0.5 h-full bg-corvex-border hidden lg:block" aria-hidden="true" />
                <div className="relative z-10 mt-20">
                  <div className="w-16 h-16 bg-corvex-surface border border-corvex-border rounded-xl flex items-center justify-center">
                    <step.icon className="w-8 h-8 text-corvex-corporateBlue" aria-hidden="true" />
                  </div>
                </div>
              </div>

              {/* Step Content */}
              <div className="pt-4 lg:pt-0 lg:col-span-2">
                <div className="flex items-center gap-3 mb-3">
                  <span className="px-3 py-1 bg-corvex-corporateBlue/10 text-corvex-corporateBlue text-caption font-semibold rounded-full">
                    {step.label}
                  </span>
                  <h3 className="font-display font-bold text-heading-lg text-white">{step.title}</h3>
                </div>
                <p className="text-body-lg text-corvex-neutral-300 leading-relaxed max-w-2xl">{step.description}</p>
              </div>
            </motion.article>
          ))}
        </div>

        {/* AI Inspection Note */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="bg-corvex-surface/50 border border-corvex-border rounded-2xl p-6 lg:p-8"
        >
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-corvex-brightBlue/10 rounded-xl flex items-center justify-center flex-shrink-0">
              <Truck className="w-6 h-6 text-corvex-brightBlue" aria-hidden="true" />
            </div>
            <div className="flex-1">
              <h3 className="font-display font-semibold text-heading-md text-white mb-3">
                Optional: AI-Assisted WhatsApp Inspection
              </h3>
              <p className="text-body text-corvex-neutral-300 mb-4 leading-relaxed">
                As an embedded capability within FCP, on-site personnel can submit vehicle photos via WhatsApp
                for automated condition analysis. The system processes images, flags maintenance concerns,
                and generates structured reports — all within the existing programme workflow.
              </p>
              <ul className="space-y-2 text-body-sm text-corvex-neutral-400" role="list">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-corvex-brightBlue flex-shrink-0" aria-hidden="true" />
                  <span>No app download or training required</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-corvex-brightBlue flex-shrink-0" aria-hidden="true" />
                  <span>Works offline — syncs when signal returns</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-corvex-brightBlue flex-shrink-0" aria-hidden="true" />
                  <span>Integrated into FCP reporting and oversight</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-corvex-brightBlue flex-shrink-0" aria-hidden="true" />
                  <span>Optional capability — not a separate product</span>
                </li>
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Benefits Summary */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12"
        >
          <div className="text-center mb-10">
            <h3 className="font-display font-bold text-display-sm text-white mb-4">What FCP Delivers</h3>
            <p className="text-body-lg text-corvex-neutral-400 max-w-2xl mx-auto">
              Structured fleet care that gives you operational visibility without operational friction.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: Sparkles, title: "Consistent Standards", desc: "Same quality every visit, every vehicle" },
              { icon: Search, title: "Early Issue Detection", desc: "Catch problems before they escalate" },
              { icon: BarChart3, title: "Condition History", desc: "Trend data for maintenance planning" },
              { icon: FileText, title: "Audit-Ready Records", desc: "Documentation built for compliance" },
            ].map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
                className="p-6 bg-corvex-surface border border-corvex-border rounded-2xl hover:border-corvex-primary/30 transition-colors text-center"
              >
                <div className="w-12 h-12 bg-corvex-corporateBlue/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <benefit.icon className="w-6 h-6 text-corvex-corporateBlue" aria-hidden="true" />
                </div>
                <h4 className="font-display font-semibold text-heading-sm text-white mb-2">{benefit.title}</h4>
                <p className="text-body-sm text-corvex-neutral-400">{benefit.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}