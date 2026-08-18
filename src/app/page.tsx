import { Navigation } from "@/components/navigation"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Services } from "@/components/services"
import { FCP } from "@/components/fcp"
import { Industries } from "@/components/industries"
import { WhyCorvex } from "@/components/why-corvex"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen">
        <Hero />
        <About />
        <Services />
        <FCP />
        <Industries />
        <WhyCorvex />
        <Contact />
      </main>
      <Footer />
    </>
  )
}