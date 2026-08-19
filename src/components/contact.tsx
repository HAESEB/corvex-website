"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { MapPin, Phone, Mail, MessageSquare, Truck, Shield, CheckCircle, ArrowRight, Send, Loader2, AlertCircle } from "lucide-react"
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
    details: ["haesebindustries.ltd@gmail.com", "Response within 24 hours"],
  },
  {
    icon: MessageSquare,
    title: "WhatsApp",
    details: ["+264 81 123 4567", "Direct line for enquiries", "Inspection submissions (FCP clients)"],
  },
]

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    fleetSize: "",
    industry: "",
    message: "",
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")
  const [errorMessage, setErrorMessage] = useState("")

  const validateField = (name: string, value: string): string => {
    switch (name) {
      case "name":
        return value.trim().length < 2 ? "Name must be at least 2 characters" : ""
      case "company":
        return value.trim().length < 2 ? "Company name must be at least 2 characters" : ""
      case "email":
        return !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? "Valid email address is required" : ""
      case "fleetSize":
        return !value ? "Fleet size is required" : ""
      case "industry":
        return !value ? "Industry is required" : ""
      case "message":
        return value.trim().length < 10 ? "Message must be at least 10 characters" : ""
      default:
        return ""
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    // Clear error for this field on change
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Validate all fields
    const newErrors: Record<string, string> = {}
    let hasErrors = false

    ;(["name", "company", "email", "fleetSize", "industry", "message"] as const).forEach((field) => {
      const error = validateField(field, formData[field])
      if (error) {
        newErrors[field] = error
        hasErrors = true
      }
    })

    if (hasErrors) {
      setErrors(newErrors)
      return
    }

    setIsSubmitting(true)
    setSubmitStatus("idle")
    setErrorMessage("")

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (response.ok && data.success) {
        setSubmitStatus("success")
        // Reset form
        setFormData({
          name: "",
          company: "",
          email: "",
          phone: "",
          fleetSize: "",
          industry: "",
          message: "",
        })
      } else {
        setSubmitStatus("error")
        setErrorMessage(data.errors?.join(", ") || data.message || "Failed to submit enquiry. Please try again.")
      }
    } catch {
      setSubmitStatus("error")
      setErrorMessage("Network error. Please check your connection and try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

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

              {submitStatus === "success" ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-20 h-20 bg-corvex-corporateBlue/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-10 h-10 text-corvex-corporateBlue" aria-hidden="true" />
                  </div>
                  <h3 className="font-display font-bold text-heading-md text-white mb-3">Enquiry Sent!</h3>
                  <p className="text-body text-corvex-neutral-400 max-w-sm mx-auto mb-6">
                    Thank you for reaching out. Our team will respond within 24 hours to discuss your fleet care needs.
                  </p>
                  <button
                    onClick={() => setSubmitStatus("idle")}
                    className="px-6 py-3 bg-corvex-neutral-800 text-white font-medium text-body rounded-lg hover:bg-corvex-neutral-700 transition-colors"
                  >
                    Send Another Enquiry
                  </button>
                </motion.div>
              ) : (
                <form className="space-y-6" onSubmit={handleSubmit} noValidate>
                {/* Name & Company */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-body-sm font-medium text-white mb-2">Full Name *</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      disabled={isSubmitting}
                      className={cn(
                        "w-full px-4 py-3 bg-corvex-neutral-900 border rounded-xl text-white placeholder-corvex-neutral-500 focus:border-corvex-corporateBlue focus:outline-none focus:ring-2 focus:ring-corvex-corporateBlue/20 transition-colors disabled:opacity-50",
                        errors.name ? "border-red-500" : "border-corvex-neutral-700"
                      )}
                      placeholder="Your name"
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? "name-error" : undefined}
                    />
                    {errors.name && <p id="name-error" className="text-caption text-red-400 mt-1.5 flex items-center gap-1"><AlertCircle className="w-3.5 h-3.5" />{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="company" className="block text-body-sm font-medium text-white mb-2">Company *</label>
                    <input
                      id="company"
                      name="company"
                      type="text"
                      required
                      value={formData.company}
                      onChange={handleChange}
                      disabled={isSubmitting}
                      className={cn(
                        "w-full px-4 py-3 bg-corvex-neutral-900 border rounded-xl text-white placeholder-corvex-neutral-500 focus:border-corvex-corporateBlue focus:outline-none focus:ring-2 focus:ring-corvex-corporateBlue/20 transition-colors disabled:opacity-50",
                        errors.company ? "border-red-500" : "border-corvex-neutral-700"
                      )}
                      placeholder="Company name"
                      aria-invalid={!!errors.company}
                      aria-describedby={errors.company ? "company-error" : undefined}
                    />
                    {errors.company && <p id="company-error" className="text-caption text-red-400 mt-1.5 flex items-center gap-1"><AlertCircle className="w-3.5 h-3.5" />{errors.company}</p>}
                  </div>
                </div>

                {/* Email & Phone */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="email" className="block text-body-sm font-medium text-white mb-2">Email *</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      disabled={isSubmitting}
                      className={cn(
                        "w-full px-4 py-3 bg-corvex-neutral-900 border rounded-xl text-white placeholder-corvex-neutral-500 focus:border-corvex-corporateBlue focus:outline-none focus:ring-2 focus:ring-corvex-corporateBlue/20 transition-colors disabled:opacity-50",
                        errors.email ? "border-red-500" : "border-corvex-neutral-700"
                      )}
                      placeholder="you@company.com"
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? "email-error" : undefined}
                    />
                    {errors.email && <p id="email-error" className="text-caption text-red-400 mt-1.5 flex items-center gap-1"><AlertCircle className="w-3.5 h-3.5" />{errors.email}</p>}
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-body-sm font-medium text-white mb-2">Phone</label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      disabled={isSubmitting}
                      className="w-full px-4 py-3 bg-corvex-neutral-900 border border-corvex-neutral-700 rounded-xl text-white placeholder-corvex-neutral-500 focus:border-corvex-corporateBlue focus:outline-none focus:ring-2 focus:ring-corvex-corporateBlue/20 transition-colors disabled:opacity-50"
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
                      name="fleetSize"
                      required
                      value={formData.fleetSize}
                      onChange={handleChange}
                      disabled={isSubmitting}
                      className={cn(
                        "w-full px-4 py-3 bg-corvex-neutral-900 border rounded-xl text-white focus:border-corvex-corporateBlue focus:outline-none focus:ring-2 focus:ring-corvex-corporateBlue/20 transition-colors disabled:opacity-50",
                        errors.fleetSize ? "border-red-500" : "border-corvex-neutral-700"
                      )}
                      aria-invalid={!!errors.fleetSize}
                      aria-describedby={errors.fleetSize ? "fleetSize-error" : undefined}
                    >
                      <option value="">Select fleet size</option>
                      <option value="1-10">1-10 vehicles</option>
                      <option value="11-25">11-25 vehicles</option>
                      <option value="26-50">26-50 vehicles</option>
                      <option value="51-100">51-100 vehicles</option>
                      <option value="100+">100+ vehicles</option>
                    </select>
                    {errors.fleetSize && <p id="fleetSize-error" className="text-caption text-red-400 mt-1.5 flex items-center gap-1"><AlertCircle className="w-3.5 h-3.5" />{errors.fleetSize}</p>}
                  </div>
                  <div>
                    <label htmlFor="industry" className="block text-body-sm font-medium text-white mb-2">Industry *</label>
                    <select
                      id="industry"
                      name="industry"
                      required
                      value={formData.industry}
                      onChange={handleChange}
                      disabled={isSubmitting}
                      className={cn(
                        "w-full px-4 py-3 bg-corvex-neutral-900 border rounded-xl text-white focus:border-corvex-corporateBlue focus:outline-none focus:ring-2 focus:ring-corvex-corporateBlue/20 transition-colors disabled:opacity-50",
                        errors.industry ? "border-red-500" : "border-corvex-neutral-700"
                      )}
                      aria-invalid={!!errors.industry}
                      aria-describedby={errors.industry ? "industry-error" : undefined}
                    >
                      <option value="">Select industry</option>
                      <option value="mining">Mining</option>
                      <option value="construction">Construction</option>
                      <option value="logistics">Logistics & Transport</option>
                      <option value="corporate">Corporate Fleets</option>
                      <option value="other">Other</option>
                    </select>
                    {errors.industry && <p id="industry-error" className="text-caption text-red-400 mt-1.5 flex items-center gap-1"><AlertCircle className="w-3.5 h-3.5" />{errors.industry}</p>}
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-body-sm font-medium text-white mb-2">Tell Us About Your Fleet</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    className={cn(
                      "w-full px-4 py-3 bg-corvex-neutral-900 border rounded-xl text-white placeholder-corvex-neutral-500 focus:border-corvex-corporateBlue focus:outline-none focus:ring-2 focus:ring-corvex-corporateBlue/20 transition-colors resize-none disabled:opacity-50",
                      errors.message ? "border-red-500" : "border-corvex-neutral-700"
                    )}
                    placeholder="Sites, current challenges, timeline, specific requirements..."
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? "message-error" : undefined}
                  />
                  {errors.message && <p id="message-error" className="text-caption text-red-400 mt-1.5 flex items-center gap-1"><AlertCircle className="w-3.5 h-3.5" />{errors.message}</p>}
                </div>

                {/* Error message */}
                {submitStatus === "error" && (
                  <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 flex items-center gap-3">
                    <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" aria-hidden="true" />
                    <p className="text-body-sm text-red-300">{errorMessage}</p>
                  </div>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-corvex-corporateBlue text-white font-semibold text-body rounded-lg hover:bg-corvex-corporateBlue/90 transition-colors flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Enquiry
                      <Send className="w-5 h-5" aria-hidden="true" />
                    </>
                  )}
                </button>

                <p className="text-caption text-corvex-neutral-500 text-center">
                  By submitting, you agree to be contacted by CORVEX Fleet regarding your enquiry. We never share your data.
                </p>
              </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}