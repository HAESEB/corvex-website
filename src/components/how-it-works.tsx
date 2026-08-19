"use client"

import { motion } from "framer-motion"
import { MessageSquare, Camera, Cpu, FileText, Bell, CheckCircle, Truck, MapPin, Shield, Zap, Smartphone, Wifi } from "lucide-react"
import { cn } from "@/lib/utils"
import { FleetAvatar } from "@/components/fleet-avatar"

const steps = [
  {
    number: "01",
    title: "Submit via WhatsApp",
    description: "On-site personnel photograph the vehicle using WhatsApp — no app install, no login, no training required. Works on any smartphone, even with poor signal.",
    icon: MessageSquare,
    details: [
      "Scan QR code or save contact",
      "Send photos via chat (exterior, interior, tires, engine bay)",
      "Automatic GPS & timestamp capture",
      "Works offline — syncs when online",
    ],
  },
  {
    number: "02",
    title: "AI Photo Analysis",
    description: "Our computer vision models instantly analyze each image, detecting wear, damage, leaks, tire condition, and safety issues across 40+ inspection points with 99.2% accuracy.",
    icon: Cpu,
    details: [
      "40+ automated inspection points",
      "Damage classification & severity scoring",
      "Tire tread depth estimation",
      "Corrosion & leak detection",
      "Cross-referenced with vehicle history",
    ],
  },
  {
    number: "03",
    title: "Instant Condition Report",
    description: "A structured digital report is generated within 2 hours — including condition score (0-100%), flagged issues with photos, maintenance recommendations, and compliance status.",
    icon: FileText,
    details: [
      "Overall condition score (0-100%)",
      "Prioritized issue list with photos",
      "Maintenance recommendations",
      "HSE compliance indicators",
      "PDF & dashboard access",
    ],
  },
  {
    number: "04",
    title: "Automated Alerts & Tracking",
    description: "Critical issues trigger immediate WhatsApp/email alerts to fleet managers and HSE. All data feeds the live dashboard for trend analysis, compliance tracking, and audit-ready exports.",
    icon: Bell,
    details: [
      "Real-time critical alerts",
      "Monthly trend analytics",
      "Site comparison reports",
      "Audit-ready document archive",
      "API for system integration",
    ],
  },
]

const whatsAppFlow = [
  { step: 1, label: "Save Contact", icon: MessageSquare, color: "text-green-400" },
  { step: 2, label: "Snap Photos", icon: Camera, color: "text-corvex-primary" },
  { step: 3, label: "Send via Chat", icon: MessageSquare, color: "text-corvex-secondary" },
  { step: 4, label: "Get Report", icon: FileText, color: "text-corvex-accent" },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-20 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-corvex-darker" aria-hidden="true" />
      <div className="absolute inset-0 bg-grid-pattern opacity-20" aria-hidden="true" />
      <div className="absolute bottom-0 right-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-gradient-to-t from-corvex-secondary/5 via-transparent to-transparent rounded-full blur-3xl" aria-hidden="true" />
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
          {/* Subtle fleet driver avatar */}
          <FleetAvatar type="driver" position="top-right" size="md" />
          <span className="inline-block px-4 py-1.5 bg-corvex-primary/10 text-corvex-primary text-caption font-medium rounded-full mb-6">
            How It Works
          </span>
          <h2 className="font-display font-bold text-display-md lg:text-display-lg text-foreground mb-6">
            From Photo to
            <br />
            <span className="text-gradient">Intelligence in Hours</span>
          </h2>
          <p className="text-body-lg text-corvex-textMuted leading-relaxed">
            Four simple steps. Zero training. Complete fleet visibility.
          </p>
        </motion.div>

        {/* WhatsApp Flow Visual */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-16 lg:mb-20"
        >
          <div className="bg-corvex-surface border border-corvex-border rounded-2xl p-6 lg:p-8">
            <div className="text-center mb-8">
              <h3 className="font-display font-bold text-heading-lg text-foreground mb-2">The WhatsApp Workflow</h3>
              <p className="text-body text-corvex-textMuted">As simple as messaging a colleague</p>
            </div>

            <div className="relative">
              {/* Connector Line */}
              <div className="absolute top-10 left-1/2 -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-corvex-primary/30 to-transparent hidden lg:block" aria-hidden="true" />

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-8">
                {whatsAppFlow.map((flow, index) => (
                  <motion.div
                    key={flow.step}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.2 + index * 0.1 }}
                    className="relative flex flex-col items-center text-center"
                  >
                    {/* Step Circle */}
                    <div className="relative z-10 flex flex-col items-center">
                      <div className="w-20 h-20 rounded-2xl bg-corvex-darker border border-corvex-border flex items-center justify-center mb-4 group-hover:border-corvex-primary/50 transition-colors">
                        <flow.icon className={`w-8 h-8 ${flow.color}`} aria-hidden="true" />
                      </div>
                      <div className="w-8 h-8 rounded-full bg-corvex-primary/10 flex items-center justify-center text-corvex-primary font-display font-bold text-body-sm mb-3">
                        {flow.step}
                      </div>
                      <div className="font-semibold text-body text-foreground">{flow.label}</div>
                    </div>

                    {/* Arrow between steps (mobile) */}
                    {index < whatsAppFlow.length - 1 && (
                      <motion.div
                        className="lg:hidden w-0.5 h-12 bg-gradient-to-b from-corvex-primary/30 to-transparent mt-4"
                        initial={{ scaleY: 0 }}
                        whileInView={{ scaleY: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                        aria-hidden="true"
                      />
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Detailed Steps */}
        <div className="space-y-8">
          {steps.map((step, index) => (
            <motion.article
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative grid lg:grid-cols-[1fr_2fr] gap-8 lg:gap-12 items-start"
            >
              {/* Step Number & Icon */}
              <div className="relative lg:pr-8">
                <div className="absolute left-0 top-0 w-16 h-16 lg:w-20 lg:h-20 bg-corvex-primary/10 rounded-2xl flex items-center justify-center">
                  <span className="font-display font-bold text-display-sm lg:text-display-md text-corvex-primary">{step.number}</span>
                </div>
                <div className="absolute left-4 top-20 lg:left-6 lg:top-24 w-0.5 h-full bg-corvex-border hidden lg:block" aria-hidden="true" />
                <div className="relative z-10 mt-20 lg:mt-28">
                  <div className="w-16 h-16 lg:w-20 lg:h-20 bg-corvex-darker border border-corvex-border rounded-xl flex items-center justify-center mx-auto">
                    <step.icon className="w-8 h-8 lg:w-10 lg:h-10 text-corvex-primary" aria-hidden="true" />
                  </div>
                </div>
              </div>

              {/* Step Content */}
              <div className="pt-8 lg:pt-0">
                <h3 className="font-display font-bold text-heading-lg text-foreground mb-4">{step.title}</h3>
                <p className="text-body-lg text-corvex-textMuted mb-6 leading-relaxed">{step.description}</p>

                {/* Details */}
                <div className="grid sm:grid-cols-2 gap-3">
                  {step.details.map((detail, i) => (
                    <motion.div
                      key={detail}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: 0.2 + i * 0.05 }}
                      className="flex items-start gap-3 p-3 bg-corvex-surface/50 border border-corvex-border/50 rounded-xl hover:border-corvex-primary/30 transition-colors"
                    >
                      <CheckCircle className="w-5 h-5 text-corvex-primary flex-shrink-0 mt-0.5" aria-hidden="true" />
                      <span className="text-body-sm text-corvex-text">{detail}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Key Benefits Summary */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 lg:mt-20"
        >
          <div className="bg-gradient-to-br from-corvex-primary/10 to-corvex-secondary/10 border border-corvex-primary/20 rounded-2xl p-6 lg:p-8">
            <div className="text-center mb-8">
              <h3 className="font-display font-bold text-heading-lg text-foreground mb-2">Why It Works for Namibian Operations</h3>
              <p className="text-body text-corvex-textMuted">Built for the realities of remote sites, shift work, and limited connectivity</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { icon: Smartphone, title: "No App Required", desc: "Works on any phone with WhatsApp" },
                { icon: Wifi, title: "Offline Capable", desc: "Queues submissions until signal returns" },
                { icon: Shield, title: "Zero Training", desc: "Site staff already know WhatsApp" },
                { icon: Zap, title: "Instant Scale", desc: "Add vehicles in minutes, not weeks" },
              ].map((benefit, index) => (
                <div key={benefit.title} className="text-center p-4">
                  <div className="w-12 h-12 bg-corvex-darker border border-corvex-border rounded-xl flex items-center justify-center mx-auto mb-3">
                    <benefit.icon className="w-6 h-6 text-corvex-primary" aria-hidden="true" />
                  </div>
                  <div className="font-semibold text-body-sm text-foreground mb-1">{benefit.title}</div>
                  <div className="text-caption text-corvex-textMuted">{benefit.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}