"use client"

import { motion } from "framer-motion"
import { Truck, Shield, Target, Building2, MapPin, Users } from "lucide-react"
import { cn } from "@/lib/utils"

const values = [
  {
    icon: Target,
    title: "Professional",
    description: "Every vehicle, every site, every time. Consistent standards that reflect your organisation.",
  },
  {
    icon: Shield,
    title: "Reliable",
    description: "We show up on schedule, equipped and ready. Your operations don't wait, and neither do we.",
  },
  {
    icon: Building2,
    title: "Practical",
    description: "Built for Namibian realities — dust, distance, shift rosters. Solutions that work in the field.",
  },
  {
    icon: Users,
    title: "Consistent",
    description: "Same quality, same process, every visit. Fleet care you can plan around with confidence.",
  },
]

export function About() {
  return (
    <section id="about" className="relative py-20 lg:py-32 overflow-hidden">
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
            About CORVEX Fleet
          </span>
          <h2 className="font-display font-bold text-display-md lg:text-display-lg text-white mb-6">
            Modern Fleet Care for
            <br />
            <span className="text-gradient">Demanding Operations</span>
          </h2>
          <p className="text-body-lg text-corvex-neutral-400 leading-relaxed">
            CORVEX Fleet is a Namibian company providing professional vehicle care, fleet presentation,
            and condition awareness services. Based in Otjiwarongo, serving Erongo and Otjozondjupa regions.
          </p>
        </motion.div>

        {/* Core Introduction */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-20 lg:mb-24"
        >
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="space-y-6">
              <h3 className="font-display font-bold text-display-sm text-white">
                Professional Vehicle Care for Business Fleets
              </h3>
              <p className="text-body-lg text-corvex-neutral-300 leading-relaxed">
                We help companies operating demanding fleets — in mining, construction, logistics, and corporate
                environments — maintain vehicle presentation and condition awareness through structured, recurring
                programmes. No ad-hoc cleaning. No surprise breakdowns from missed issues.
              </p>
              <p className="text-body-lg text-corvex-neutral-300 leading-relaxed">
                Our approach is simple: regular professional cleaning, systematic condition documentation,
                and clear reporting. This gives fleet managers the visibility they need to plan maintenance,
                manage costs, and keep vehicles representing their organisation professionally.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { icon: Truck, title: "Fleet Cleaning & Detailing", desc: "Professional on-site cleaning for operational vehicles" },
                { icon: Shield, title: "Condition Documentation", desc: "Regular visual checks with photographic records" },
                { icon: Target, title: "Fleet Care Programme", desc: "Structured recurring care with clear reporting" },
                { icon: MapPin, title: "Local Operations", desc: "Based in Otjiwarongo, serving central Namibia" },
              ].map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.2 + index * 0.1 }}
                  className="p-6 bg-corvex-surface border border-corvex-border rounded-2xl hover:border-corvex-primary/30 transition-colors"
                >
                  <div className="w-12 h-12 bg-corvex-corporateBlue/10 rounded-xl flex items-center justify-center mb-4">
                    <item.icon className="w-6 h-6 text-corvex-corporateBlue" aria-hidden="true" />
                  </div>
                  <h4 className="font-display font-semibold text-heading-sm text-white mb-2">{item.title}</h4>
                  <p className="text-body-sm text-corvex-neutral-400">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Values */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-20 lg:mb-24"
        >
          <div className="text-center mb-12">
            <h3 className="font-display font-bold text-display-sm text-white mb-4">How We Operate</h3>
            <p className="text-body-lg text-corvex-neutral-400 max-w-2xl mx-auto">
              Not marketing values — the principles that guide every decision, every site visit, every client interaction.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {values.map((value, index) => (
              <motion.article
                key={value.title}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="p-6 bg-corvex-surface border border-corvex-border rounded-2xl hover:border-corvex-primary/30 transition-colors"
              >
                <div className="w-12 h-12 bg-corvex-corporateBlue/10 rounded-xl flex items-center justify-center mb-4">
                  <value.icon className="w-6 h-6 text-corvex-corporateBlue" aria-hidden="true" />
                </div>
                <h4 className="font-display font-semibold text-heading-sm text-white mb-2">{value.title}</h4>
                <p className="text-body-sm text-corvex-neutral-400 leading-relaxed">{value.description}</p>
              </motion.article>
            ))}
          </div>
        </motion.div>

        {/* Company Details */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Building2, title: "100% Namibian Owned", desc: "Locally founded and operated" },
              { icon: Users, title: "Youth-Led Leadership", desc: "Fresh perspective on fleet care" },
              { icon: Shield, title: "HSE Aligned", desc: "Processes built for compliance" },
              { icon: MapPin, title: "Central Namibia Base", desc: "Otjiwarongo, serving Erongo & Otjozondjupa" },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="p-6 bg-corvex-surface/50 border border-corvex-border/50 rounded-2xl"
              >
                <div className="w-10 h-10 bg-corvex-corporateBlue/10 rounded-lg flex items-center justify-center mb-3">
                  <item.icon className="w-5 h-5 text-corvex-corporateBlue" aria-hidden="true" />
                </div>
                <h4 className="font-display font-semibold text-heading-sm text-white mb-1">{item.title}</h4>
                <p className="text-body-sm text-corvex-neutral-500">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}