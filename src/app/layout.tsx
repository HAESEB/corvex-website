import type { Metadata, Viewport } from "next"
import { Inter, Syne } from "next/font/google"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  preload: true,
  weight: ["400", "500", "600", "700"],
})

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  preload: true,
  weight: ["400", "500", "600", "700"],
})

export const metadata: Metadata = {
  title: "CORVEX Fleet | Professional Fleet Care for Demanding Operations",
  description: "Namibian fleet care and vehicle condition services. Professional cleaning, detailing, condition monitoring, and structured fleet care programmes for mining, construction, logistics, and corporate fleets.",
  keywords: ["fleet management", "vehicle detailing", "fleet care", "condition monitoring", "Namibia", "mining fleet", "logistics fleet", "corporate fleet", "fleet maintenance"],
  authors: [{ name: "CORVEX Fleet CC" }],
  creator: "CORVEX Fleet CC",
  publisher: "CORVEX Fleet CC",
  robots: "index, follow",
  metadataBase: new URL("https://corvex-fleet.com"),
  openGraph: {
    type: "website",
    locale: "en_NA",
    url: "https://corvex-fleet.com",
    siteName: "CORVEX Fleet",
    title: "CORVEX Fleet | Professional Fleet Care for Demanding Operations",
    description: "Namibian fleet care and vehicle condition services for demanding operations.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "CORVEX Fleet - Professional Fleet Care",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CORVEX Fleet | Professional Fleet Care for Demanding Operations",
    description: "Namibian fleet care and vehicle condition services for demanding operations.",
    images: ["/og-image.jpg"],
  },
}

export const viewport: Viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${syne.variable} antialiased`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="bg-background text-foreground min-h-screen">
        {children}
      </body>
    </html>
  )
}