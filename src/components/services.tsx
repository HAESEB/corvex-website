"use client"

import { motion } from "framer-motion"
import { Truck, Shield, Sparkles, ClipboardList, CheckCircle } from "lucide-react"
import { cn } from "@/lib/utils"

const services = [
  {
    icon: Sparkles,
    title: "Fleet Cleaning & Detailing",
    description: "Professional cleaning and detailing designed for company vehicles and operational fleets. On-site service that works around your shift schedules.",
    features: [
      "Interior deep clean & sanitisation",
      "Exterior wash, wax & paint protection",
      "Engine bay & undercarriage cleaning",
      "Mining & construction vehicle detailing",
      "Flexible scheduling (daily/weekly/monthly)",
    ],
  },
  {
    icon: Shield,
    title: "Fleet Condition Care",
    description: "Regular visual checks and condition documentation to help identify issues before they become bigger operational problems. Structured, consistent, documented.",
    features: [
      "Systematic 30+ point visual inspection",
      "Tyre condition & tread documentation",
      "Bodywork & corrosion assessment",
      "Fluid level & leak checks",
      "Photographic evidence for every visit",
    ],
  },
  {
    icon: Truck,
    title: "Vehicle Presentation",
    description: "Keep company vehicles clean, professional and representative of the organisation. Consistent standards across your entire fleet.",
    features: [
      "Executive vehicle detailing",
      "Brand image maintenance",
      "Resale value preservation",
      "Client-facing vehicle standards",
      "Multi-site consistency",
    ],
  },
  {
    icon: ClipboardList,
    title: "Fleet Care Programme (FCP)",
    description: "A structured recurring fleet-care programme combining vehicle care, condition monitoring, documentation and operational support.",
    features: [
      "Scheduled cleaning & detailing visits",
      "Recurring condition inspections",
      "Digital condition reports",
      "Operational oversight & coordination",
      "Optional AI-assisted WhatsApp inspection",
    ],
  },
]

export function Services() {
  return (
    <section id="services" className="relative py-20 lg:py-32 overflow-hidden">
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
          className="text-center max-w-3xl mx-auto mb-16 lg:mb-20"
        >
          <span className="inline-block px-4 py-1.5 bg-corvex-corporateBlue/10 text-corvex-corporateBlue text-caption font-medium rounded-full mb-6">
            Our Services
          </span>
          <h2 className="font-display font-bold text-display-md lg:text-display-lg text-white mb-6">
            Fleet Care,
            <br />
            <span className="text-gradient">Done Properly.</span>
          </h2>
          <p className="text-body-lg text-corvex-neutral-400 leading-relaxed">
            Four core services. One standard of excellence. Built for the realities of Namibian operations.
          </p>
        </motion.div>

        {/* Service Cards */}
        <div className="grid lg:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <motion.article
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="service-card group"
            >
              {/* Icon */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
                className="w-14 h-14 bg-corvex-corporateBlue/10 rounded-xl flex items-center justify-center mb-6 text-corvex-corporateBlue"
              >
                <service.icon className="w-7 h-7" aria-hidden="true" />
              </motion.div>

              {/* Content */}
              <h3 className="font-display font-bold text-heading-lg text-white mb-4">{service.title}</h3>
              <p className="text-body text-corvex-neutral-300 mb-6 leading-relaxed">{service.description}</p>

              {/* Features */}
              <ul className="space-y-3" role="list">
                {service.features.map((feature, i) => (
                  <motion.li
                    key={feature}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: 0.2 + i * 0.05 }}
                    className="flex items-start gap-3 text-body-sm text-corvex-neutral-300"
                  >
                    <CheckCircle className="w-5 h-5 text-corvex-corporateBlue flex-shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{feature}</span>
                  </motion.li>
                ))}
              </ul>

              {/* FCP highlight */}
              {service.title === "Fleet Care Programme (FCP)" && (
                <div className="mt-6 pt-6 border-t border-corvex-border">
                  <p className="text-body-sm text-corvex-neutral-400">
                    The FCP can incorporate AI-assisted WhatsApp inspection as an embedded capability —
                    on-site personnel submit photos via WhatsApp for automated condition analysis and reporting.
                    This is a feature within the programme, not a separate product.
                  </p>
                </div>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}