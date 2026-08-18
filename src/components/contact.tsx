"use client"

import { motion } from "framer-motion"
import { MapPin, Phone, Mail, MessageSquare, Truck, Shield, CheckCircle, ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"

const contactInfo = [
  {
    icon: MapPin,
    title: "Head Office",
    details: ["CORVEX Fleet CC", "Otjiwarongo", "Otjozondjupa Region, Namibia"],
  },
  {
    icon: Phone,
    title: "Call Us",
    details: ["+264 81 123 4567", "+264 81 987 6543", "Mon–Fri: 07:00–18:00"],
  },
  {
    icon: Mail,
    title: "Email Us",
    details: ["info@corvexfleet.com", "sales@corvexfleet.com", "Response within 24 hours"],
  },
  {
    icon: MessageSquare,
    title: "WhatsApp",
    details: ["+264 81 123 4567", "Direct line for enquiries", "Inspection submissions (FCP clients)"],
  },
]

export function Contact() {
  return (
    <section id="contact" className="relative py-20 lg:py-32 overflow-hidden">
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
            Get in Touch
          </span>
          <h2 className="font-display font-bold text-display-md lg:text-display-lg text-white mb-6">
            Let's Talk
            <br />
            <span className="text-gradient">Fleet.</span>
          </h2>
          <p className="text-body-lg text-corvex-neutral-400 leading-relaxed">
            Whether you operate a small business fleet or a demanding operational fleet,
            CORVEX can help you create a more consistent approach to vehicle care.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-8 lg:gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            {contactInfo.map((info, index) => (
              <motion.div
                key={info.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="group p-6 bg-corvex-surface border border-corvex-border rounded-2xl hover:border-corvex-primary/30 transition-colors"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-corvex-corporateBlue/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <info.icon className="w-6 h-6 text-corvex-corporateBlue" aria-hidden="true" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display font-bold text-heading-sm text-white mb-2">{info.title}</h3>
                    <div className="space-y-1">
                      {info.details.map((detail, i) => (
                        <p key={i} className="text-body-sm text-corvex-neutral-400">{detail}</p>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Promise */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.4 }}
              className="bg-corvex-corporateBlue/10 border border-corvex-corporateBlue/20 rounded-2xl p-6"
            >
              <div className="flex items-center gap-3 mb-3">
                <Shield className="w-5 h-5 text-corvex-corporateBlue" aria-hidden="true" />
                <h3 className="font-display font-bold text-heading-sm text-white">Our Promise</h3>
              </div>
              <ul className="space-y-2 text-body-sm text-corvex-neutral-300">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-corvex-corporateBlue flex-shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Response within 24 hours</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-corvex-corporateBlue flex-shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Programme operational in 48 hours</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-corvex-corporateBlue flex-shrink-0 mt-0.5" aria-hidden="true" />
                  <span>No lock-in contracts — scale as needed</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-corvex-corporateBlue flex-shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Local Namibian support team</span>
                </li>
              </ul>
            </motion.div>
          </motion.div>

          {/* Contact Form / CTA */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="bg-corvex-surface border border-corvex-border rounded-2xl p-6 lg:p-8">
              <h3 className="font-display font-bold text-heading-lg text-white mb-6">Start the Conversation</h3>

              <form className="space-y-6" action="mailto:info@corvexfleet.com" method="POST" encType="text/plain">
                {/* Name & Company */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-body-sm font-medium text-white mb-2">Full Name *</label>
                    <input
                      id="name"
                      type="text"
                      required
                      className="w-full px-4 py-3 bg-corvex-neutral-900 border border-corvex-neutral-700 rounded-xl text-white placeholder-corvex-neutral-500 focus:border-corvex-corporateBlue focus:outline-none focus:ring-2 focus:ring-corvex-corporateBlue/20 transition-colors"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="company" className="block text-body-sm font-medium text-white mb-2">Company *</label>
                    <input
                      id="company"
                      type="text"
                      required
                      className="w-full px-4 py-3 bg-corvex-neutral-900 border border-corvex-neutral-700 rounded-xl text-white placeholder-corvex-neutral-500 focus:border-corvex-corporateBlue focus:outline-none focus:ring-2 focus:ring-corvex-corporateBlue/20 transition-colors"
                      placeholder="Company name"
                    />
                  </div>
                </div>

                {/* Email & Phone */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="email" className="block text-body-sm font-medium text-white mb-2">Email *</label>
                    <input
                      id="email"
                      type="email"
                      required
                      className="w-full px-4 py-3 bg-corvex-neutral-900 border border-corvex-neutral-700 rounded-xl text-white placeholder-corvex-neutral-500 focus:border-corvex-corporateBlue focus:outline-none focus:ring-2 focus:ring-corvex-corporateBlue/20 transition-colors"
                      placeholder="you@company.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-body-sm font-medium text-white mb-2">Phone</label>
                    <input
                      id="phone"
                      type="tel"
                      className="w-full px-4 py-3 bg-corvex-neutral-900 border border-corvex-neutral-700 rounded-xl text-white placeholder-corvex-neutral-500 focus:border-corvex-corporateBlue focus:outline-none focus:ring-2 focus:ring-corvex-corporateBlue/20 transition-colors"
                      placeholder="+264 81 123 4567"
                    />
                  </div>
                </div>

                {/* Fleet Size & Industry */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="fleetSize" className="block text-body-sm font-medium text-white mb-2">Fleet Size *</label>
                    <select
                      id="fleetSize"
                      required
                      className="w-full px-4 py-3 bg-corvex-neutral-900 border border-corvex-neutral-700 rounded-xl text-white focus:border-corvex-corporateBlue focus:outline-none focus:ring-2 focus:ring-corvex-corporateBlue/20 transition-colors"
                    >
                      <option value="">Select fleet size</option>
                      <option value="1-10">1-10 vehicles</option>
                      <option value="11-25">11-25 vehicles</option>
                      <option value="26-50">26-50 vehicles</option>
                      <option value="51-100">51-100 vehicles</option>
                      <option value="100+">100+ vehicles</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="industry" className="block text-body-sm font-medium text-white mb-2">Industry *</label>
                    <select
                      id="industry"
                      required
                      className="w-full px-4 py-3 bg-corvex-neutral-900 border border-corvex-neutral-700 rounded-xl text-white focus:border-corvex-corporateBlue focus:outline-none focus:ring-2 focus:ring-corvex-corporateBlue/20 transition-colors"
                    >
                      <option value="">Select industry</option>
                      <option value="mining">Mining</option>
                      <option value="construction">Construction</option>
                      <option value="logistics">Logistics & Transport</option>
                      <option value="corporate">Corporate Fleets</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-body-sm font-medium text-white mb-2">Tell Us About Your Fleet</label>
                  <textarea
                    id="message"
                    rows={4}
                    className="w-full px-4 py-3 bg-corvex-neutral-900 border border-corvex-neutral-700 rounded-xl text-white placeholder-corvex-neutral-500 focus:border-corvex-corporateBlue focus:outline-none focus:ring-2 focus:ring-corvex-corporateBlue/20 transition-colors resize-none"
                    placeholder="Sites, current challenges, timeline, specific requirements..."
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="w-full py-4 bg-corvex-corporateBlue text-white font-semibold text-body rounded-lg hover:bg-corvex-corporateBlue/90 transition-colors flex items-center justify-center gap-2"
                >
                  Send Enquiry
                  <ArrowRight className="w-5 h-5" aria-hidden="true" />
                </button>

                <p className="text-caption text-corvex-neutral-500 text-center">
                  By submitting, you agree to be contacted by CORVEX Fleet regarding your enquiry. We never share your data.
                </p>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}