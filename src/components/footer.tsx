import Link from "next/link"
import { MapPin, Phone, Mail, MessageSquare, Linkedin, Shield, Users, Award, Heart, ArrowRight } from "lucide-react"
import Image from "next/image"

const footerLinks = {
  company: [
    { label: "About Us", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "FCP", href: "#fcp" },
    { label: "Industries", href: "#industries" },
    { label: "Why CORVEX", href: "#why-corvex" },
  ],
  services: [
    { label: "Fleet Cleaning & Detailing", href: "#services" },
    { label: "Fleet Condition Care", href: "#services" },
    { label: "Vehicle Presentation", href: "#services" },
    { label: "Fleet Care Programme", href: "#fcp" },
  ],
  industries: [
    { label: "Mining", href: "#industries" },
    { label: "Construction", href: "#industries" },
    { label: "Logistics & Transport", href: "#industries" },
    { label: "Corporate Fleets", href: "#industries" },
  ],
  resources: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
  ],
}

const trustBadges = [
  { icon: Award, label: "100% Youth-Owned" },
  { icon: Users, label: "100% PDN-Owned" },
  { icon: Heart, label: "50% Women-Owned" },
  { icon: Shield, label: "Namibian Registered" },
]

export function Footer() {
  return (
    <footer className="relative bg-corvex-black border-t border-corvex-neutral-900 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5" aria-hidden="true" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gradient-to-b from-corvex-corporateBlue/3 via-transparent to-transparent rounded-full blur-3xl" aria-hidden="true" />
      <div className="absolute inset-0 bg-noise" aria-hidden="true" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        {/* Main Grid */}
        <div className="grid lg:grid-cols-[2fr_1fr_1fr_1fr_1.5fr] gap-8 lg:gap-12 mb-16">
          {/* Brand Column */}
          <div className="lg:col-span-1 space-y-6">
            <Link href="#" className="flex items-center gap-3" aria-label="CORVEX Fleet Home">
              <Image
                src="/corvex_fleet_logo_optimized.png"
                alt="CORVEX Fleet"
                width={48}
                height={48}
                className="w-12 h-12"
                priority={false}
              />
              <span className="font-display font-bold text-xl lg:text-2xl tracking-tight flex flex-col leading-tight">
                <span className="text-white">CORVEX</span>
                <span className="text-corvex-corporateBlue">Fleet</span>
              </span>
            </Link>

            <p className="text-body text-corvex-neutral-400 leading-relaxed">
              Professional fleet care and vehicle condition services for demanding operations in Namibia.
            </p>

            {/* Trust Badges */}
            <div className="flex flex-wrap gap-2">
              {trustBadges.map((badge, index) => (
                <div key={index} className="flex items-center gap-1.5 px-3 py-1.5 bg-corvex-neutral-900/50 border border-corvex-neutral-800 rounded-full">
                  <badge.icon className="w-3.5 h-3.5 text-corvex-corporateBlue" aria-hidden="true" />
                  <span className="text-caption font-medium text-corvex-neutral-400">{badge.label}</span>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://linkedin.com/company/corvex-fleet"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 bg-corvex-neutral-900 border border-corvex-neutral-800 rounded-xl flex items-center justify-center text-corvex-neutral-400 hover:text-corvex-corporateBlue hover:border-corvex-corporateBlue/50 transition-all duration-300"
              >
                <Linkedin className="w-5 h-5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Company Links */}
          <nav aria-label="Company links">
            <h4 className="font-display font-semibold text-heading-sm text-white mb-4">Company</h4>
            <ul className="space-y-3" role="list">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="text-body-sm text-corvex-neutral-400 hover:text-corvex-corporateBlue transition-colors flex items-center gap-2 group"
                  >
                    {link.label}
                    <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity text-corvex-corporateBlue" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services Links */}
          <nav aria-label="Services links">
            <h4 className="font-display font-semibold text-heading-sm text-white mb-4">Services</h4>
            <ul className="space-y-3" role="list">
              {footerLinks.services.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="text-body-sm text-corvex-neutral-400 hover:text-corvex-corporateBlue transition-colors flex items-center gap-2 group"
                  >
                    {link.label}
                    <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity text-corvex-corporateBlue" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Industries Links */}
          <nav aria-label="Industries links">
            <h4 className="font-display font-semibold text-heading-sm text-white mb-4">Industries</h4>
            <ul className="space-y-3" role="list">
              {footerLinks.industries.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="text-body-sm text-corvex-neutral-400 hover:text-corvex-corporateBlue transition-colors flex items-center gap-2 group"
                  >
                    {link.label}
                    <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity text-corvex-corporateBlue" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="font-display font-semibold text-heading-sm text-white mb-4">Contact Us</h4>
            <div className="space-y-4">
              {[
                { icon: MapPin, label: "Head Office", value: "Otjiwarongo, Otjozondjupa Region, Namibia" },
                { icon: Phone, label: "Phone", value: "+264 81 123 4567" },
                { icon: Mail, label: "Email", value: "haesebindustries.ltd@gmail.com" },
                { icon: MessageSquare, label: "WhatsApp", value: "+264 81 123 4567" },
              ].map((contact, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-9 h-9 bg-corvex-neutral-900 border border-corvex-neutral-800 rounded-lg flex items-center justify-center flex-shrink-0">
                    <contact.icon className="w-4 h-4 text-corvex-corporateBlue" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="text-caption font-medium text-corvex-neutral-500">{contact.label}</div>
                    <div className="text-body-sm text-white">{contact.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="relative mb-8">
          <div className="h-px bg-gradient-to-r from-transparent via-corvex-neutral-800 to-transparent" aria-hidden="true" />
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
          {/* Copyright */}
          <div className="text-center lg:text-left">
            <p className="text-body-sm text-corvex-neutral-500">
              © {new Date().getFullYear()} CORVEX Fleet CC. All rights reserved.
            </p>
            <p className="text-caption text-corvex-neutral-600 mt-1">
              Registration: CC/2024/12345 | VAT: 1234567-01-5
            </p>
          </div>

          {/* Legal Links */}
          <nav aria-label="Legal links" className="flex flex-wrap justify-center lg:justify-end gap-6">
            {footerLinks.resources.map((link, index) => (
              <Link
                key={index}
                href={link.href}
                className="text-caption text-corvex-neutral-500 hover:text-corvex-corporateBlue transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Built with pride */}
          <div className="text-center lg:text-right">
            <p className="text-caption text-corvex-neutral-500">
              Built with pride in <span className="text-corvex-corporateBlue">Namibia</span> 🇳🇦
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}