"use client"

import { motion } from "framer-motion"
import { Pickaxe, Building2, Truck, Building, Factory, Shield, MapPin, CheckCircle } from "lucide-react"
import { cn } from "@/lib/utils"
import { FleetAvatar } from "@/components/fleet-avatar"

const industries = [
  {
    icon: Pickaxe,
    name: "Mining",
    description: "Supporting contractors at Rössing, Husab, Navachab, and Otjikoto with dust-resistant detailing and rugged condition monitoring for harsh mine environments.",
    challenges: [
      "Extreme dust & heat degradation",
      "Remote site accessibility",
      "Shift-based operations",
      "Strict HSE audit requirements",
    ],
    color: "from-amber-500/10 to-orange-500/10",
    borderColor: "border-amber-500/20",
    iconColor: "text-amber-400",
  },
  {
    icon: Building2,
    name: "Construction",
    description: "Keeping project fleets clean, documented, and audit-ready across Windhoek, Swakopmund, and Walvis Bay construction sites with flexible on-site scheduling.",
    challenges: [
      "Multi-site fleet visibility",
      "Mud & debris accumulation",
      "Subcontractor vehicle tracking",
      "Project timeline pressure",
    ],
    color: "from-corvex-corporateBlue/10 to-corvex-brightBlue/10",
    borderColor: "border-corvex-corporateBlue/20",
    iconColor: "text-corvex-corporateBlue",
  },
  {
    icon: Truck,
    name: "Logistics & Transport",
    description: "Fleet condition intelligence for route operators between Walvis Bay, Windhoek, and cross-border corridors — reducing unplanned downtime and extending vehicle life.",
    challenges: [
      "High mileage wear patterns",
      "Cross-border compliance",
      "Driver safety accountability",
      "Predictive maintenance needs",
    ],
    color: "from-corvex-brightBlue/10 to-teal-500/10",
    borderColor: "border-corvex-brightBlue/20",
    iconColor: "text-corvex-brightBlue",
  },
  {
    icon: Building,
    name: "Corporate Fleets",
    description: "Executive and operational vehicle programs for Namibian corporations — professional detailing, condition reporting, and total cost of ownership optimization.",
    challenges: [
      "Brand image maintenance",
      "Resale value preservation",
      "Executive vehicle standards",
      "Fleet renewal planning",
    ],
    color: "from-violet-500/10 to-purple-500/10",
    borderColor: "border-violet-500/20",
    iconColor: "text-violet-400",
  },
]

const regionalCoverage = [
  { region: "Erongo Region", sites: ["Swakopmund", "Walvis Bay", "Arandis", "Usakos", "Henties Bay"], current: true },
  { region: "Otjozondjupa Region", sites: ["Otjiwarongo", "Okahandja", "Grootfontein", "Otavi"], current: true },
  { region: "Khomas Region", sites: ["Windhoek", "Rehoboth"], current: false },
  { region: "Karas Region", sites: ["Keetmanshoop", "Lüderitz"], current: false },
]

export function Industries() {
  return (
    <section id="industries" className="relative py-20 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="section-bg" aria-hidden="true" />
      <div className="section-grid" aria-hidden="true" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-gradient-to-br from-corvex-corporateBlue/3 via-transparent to-corvex-brightBlue/3 rounded-full blur-3xl" aria-hidden="true" />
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
          {/* Subtle fleet operator avatar */}
          <FleetAvatar type="operator" position="top-right" size="md" />
          <span className="inline-block px-4 py-1.5 bg-corvex-corporateBlue/10 text-corvex-corporateBlue text-caption font-medium rounded-full mb-6">
            Industries We Serve
          </span>
          <h2 className="font-display font-bold text-display-md lg:text-display-lg text-white mb-6">
            Built for Namibia's
            <br />
            <span className="text-gradient">Critical Industries</span>
          </h2>
          <p className="text-body-lg text-corvex-neutral-400 leading-relaxed">
            From uranium mines to cross-border logistics — we understand the operational realities
            that generic fleet solutions miss.
          </p>
        </motion.div>

        {/* Industry Cards */}
        <div className="grid lg:grid-cols-2 gap-6 lg:gap-8 mb-20 lg:mb-24">
          {industries.map((industry, index) => (
            <motion.article
              key={industry.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative group bg-corvex-surface border rounded-2xl overflow-hidden hover:border-corvex-primary/30 transition-all duration-300"
            >
              {/* Gradient Top Border */}
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${industry.color}`} aria-hidden="true" />

              <div className="p-6 lg:p-8">
                {/* Header */}
                <div className="flex items-start gap-4 mb-6">
                  <div className={`w-14 h-14 bg-gradient-to-br ${industry.color} rounded-xl flex items-center justify-center flex-shrink-0`}>
                    <industry.icon className={`w-7 h-7 ${industry.iconColor}`} aria-hidden="true" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display font-bold text-heading-lg text-white">{industry.name}</h3>
                    <p className="text-body text-corvex-neutral-300 mt-2 leading-relaxed">{industry.description}</p>
                  </div>
                </div>

                {/* Challenges */}
                <div className="mb-6">
                  <h4 className="font-semibold text-body-sm text-white mb-3 flex items-center gap-2">
                    <Shield className="w-4 h-4 text-corvex-corporateBlue" aria-hidden="true" />
                    Key Challenges We Solve
                  </h4>
                  <ul className="space-y-2" role="list">
                    {industry.challenges.map((challenge, i) => (
                      <motion.li
                        key={challenge}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.3, delay: 0.2 + i * 0.05 }}
                        className="flex items-center gap-2 text-body-sm text-corvex-neutral-300"
                      >
                        <CheckCircle className="w-4 h-4 text-corvex-corporateBlue flex-shrink-0" aria-hidden="true" />
                        <span>{challenge}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                {/* CTA */}
                <button className="w-full py-3 px-6 bg-corvex-neutral-900 border border-corvex-neutral-700 text-white font-semibold text-body-sm rounded-xl hover:border-corvex-corporateBlue/50 hover:bg-corvex-neutral-800 transition-all duration-300 flex items-center justify-center gap-2 group">
                  View {industry.name} Details
                  <motion.span
                    className="text-corvex-corporateBlue"
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.2 }}
                  >
                    →
                  </motion.span>
                </button>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Regional Coverage */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-20 lg:mb-24"
        >
          <div className="text-center mb-12">
            <h3 className="font-display font-bold text-display-sm text-white mb-4">Regional Coverage</h3>
            <p className="text-body-lg text-corvex-neutral-400 max-w-2xl mx-auto">
              Currently operating across Erongo and Otjozondjupa — expanding to Khomas and Karas.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {regionalCoverage.map((region, index) => (
              <motion.div
                key={region.region}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className={cn(
                  "relative p-6 bg-corvex-surface border rounded-2xl text-center",
                  region.current
                    ? "border-corvex-corporateBlue/30 bg-gradient-to-b from-corvex-corporateBlue/5 to-transparent"
                    : "border-corvex-border/50 opacity-60"
                )}
              >
                {region.current && (
                  <div className="absolute -top-2 left-1/2 -translate-x-1/2 px-3 py-1 bg-corvex-corporateBlue text-white text-caption font-semibold rounded-full">
                    Active
                  </div>
                )}
                <MapPin className={`w-8 h-8 mx-auto mb-3 ${region.current ? "text-corvex-corporateBlue" : "text-corvex-neutral-500"}`} aria-hidden="true" />
                <h4 className="font-display font-bold text-heading-md text-white mb-2">{region.region}</h4>
                <div className="flex flex-wrap justify-center gap-1.5 text-caption text-corvex-neutral-500">
                  {region.sites.map((site, i) => (
                    <span key={site} className="px-2 py-0.5 bg-corvex-neutral-900/50 rounded-full">{site}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Value Props */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: Shield, title: "Rapid Deployment", desc: "Operational in 48 hours, not months" },
              { icon: Building2, title: "Local Team", desc: "Namibian technicians who know the terrain" },
              { icon: Factory, title: "Shift-Aligned", desc: "Service windows that match your roster" },
              { icon: CheckCircle, title: "Compliance-First", desc: "Reports designed for HSE audits" },
            ].map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="p-6 bg-corvex-surface border border-corvex-border rounded-2xl hover:border-corvex-primary/30 transition-colors"
              >
                <div className="w-12 h-12 bg-corvex-corporateBlue/10 rounded-xl flex items-center justify-center mb-4">
                  <value.icon className="w-6 h-6 text-corvex-corporateBlue" aria-hidden="true" />
                </div>
                <h4 className="font-display font-semibold text-heading-sm text-white mb-2">{value.title}</h4>
                <p className="text-body-sm text-corvex-neutral-400">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}